#![no_std]

use soroban_sdk::{
    contract, contractimpl, contracttype,
    Address, Env, String, token,
};

#[contracttype]
#[derive(Clone)]
pub enum PaymentStatus {
    Pending,
    Confirmed,
    Refunded,
}

#[contracttype]
#[derive(Clone)]
pub struct PaymentRecord {
    pub id:          String,
    pub payer:       Address,
    pub provider:    Address,
    pub service_id:  String,
    pub amount:      i128,
    pub token:       Address,
    pub status:      PaymentStatus,
    pub created_at:  u64,
}

#[contracttype]
pub enum DataKey {
    Payment(String),
    Admin,
    FeeRate,      // basis points, e.g. 250 = 2.5%
    FeeCollector,
}

#[contract]
pub struct PaymentContract;

#[contractimpl]
impl PaymentContract {
    pub fn initialize(env: Env, admin: Address, fee_collector: Address, fee_rate: u32) {
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::FeeCollector, &fee_collector);
        env.storage().instance().set(&DataKey::FeeRate, &fee_rate);
    }

    /// Process a payment for an AI service.
    /// Splits the payment between the provider and the marketplace fee.
    pub fn pay(
        env:        Env,
        payer:      Address,
        provider:   Address,
        service_id: String,
        token_addr: Address,
        amount:     i128,
        payment_id: String,
    ) {
        payer.require_auth();

        let token_client = token::Client::new(&env, &token_addr);

        // Calculate marketplace fee
        let fee_rate: u32 = env
            .storage()
            .instance()
            .get(&DataKey::FeeRate)
            .unwrap_or(250); // default 2.5%
        let fee = amount * fee_rate as i128 / 10_000;
        let provider_amount = amount - fee;

        let fee_collector: Address = env
            .storage()
            .instance()
            .get(&DataKey::FeeCollector)
            .unwrap();

        // Transfer to provider
        token_client.transfer(&payer, &provider, &provider_amount);
        // Transfer fee to marketplace
        if fee > 0 {
            token_client.transfer(&payer, &fee_collector, &fee);
        }

        // Record payment
        let record = PaymentRecord {
            id:         payment_id.clone(),
            payer,
            provider,
            service_id,
            amount,
            token:      token_addr,
            status:     PaymentStatus::Confirmed,
            created_at: env.ledger().timestamp(),
        };
        env.storage()
            .persistent()
            .set(&DataKey::Payment(payment_id), &record);
    }

    /// Get a payment record.
    pub fn get_payment(env: Env, payment_id: String) -> Option<PaymentRecord> {
        env.storage().persistent().get(&DataKey::Payment(payment_id))
    }
}
