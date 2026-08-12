#![no_std]

use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short,
    Address, Env, String, Vec, Map,
};

// ─────────────────────────────────────────────────────────────────────────────
// Data types
// ─────────────────────────────────────────────────────────────────────────────

#[contracttype]
#[derive(Clone)]
pub enum PricingModel {
    PerUse,
    Subscription,
    Prepaid,
}

#[contracttype]
#[derive(Clone)]
pub struct ServicePricing {
    pub model:    PricingModel,
    /// Amount in stroops (1 XLM = 10_000_000 stroops)
    pub amount:   i128,
    pub currency: String,
}

#[contracttype]
#[derive(Clone)]
pub struct ServiceRecord {
    pub id:          String,
    pub name:        String,
    pub description: String,
    pub category:    String,
    pub endpoint:    String,
    pub provider:    Address,
    pub pricing:     ServicePricing,
    pub active:      bool,
    pub created_at:  u64,
}

#[contracttype]
pub enum DataKey {
    Admin,
    Service(String),
    ProviderServices(Address),
    ServiceCount,
}

// ─────────────────────────────────────────────────────────────────────────────
// Contract
// ─────────────────────────────────────────────────────────────────────────────

#[contract]
pub struct RegistryContract;

#[contractimpl]
impl RegistryContract {
    /// Initialize the contract with an admin address.
    pub fn initialize(env: Env, admin: Address) {
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::ServiceCount, &0u32);
    }

    /// Register a new AI service on the marketplace.
    pub fn register_service(
        env:         Env,
        provider:    Address,
        id:          String,
        name:        String,
        description: String,
        category:    String,
        endpoint:    String,
        pricing:     ServicePricing,
    ) -> String {
        provider.require_auth();

        let key = DataKey::Service(id.clone());
        let record = ServiceRecord {
            id:          id.clone(),
            name,
            description,
            category,
            endpoint,
            provider:    provider.clone(),
            pricing,
            active:      true,
            created_at:  env.ledger().timestamp(),
        };

        env.storage().persistent().set(&key, &record);

        // Track provider's services
        let provider_key = DataKey::ProviderServices(provider);
        let mut services: Vec<String> = env
            .storage()
            .persistent()
            .get(&provider_key)
            .unwrap_or(Vec::new(&env));
        services.push_back(id.clone());
        env.storage().persistent().set(&provider_key, &services);

        // Increment service count
        let count: u32 = env
            .storage()
            .instance()
            .get(&DataKey::ServiceCount)
            .unwrap_or(0);
        env.storage().instance().set(&DataKey::ServiceCount, &(count + 1));

        id
    }

    /// Get a service record by ID.
    pub fn get_service(env: Env, id: String) -> Option<ServiceRecord> {
        env.storage().persistent().get(&DataKey::Service(id))
    }

    /// Deactivate a service (provider only).
    pub fn deactivate_service(env: Env, provider: Address, id: String) {
        provider.require_auth();
        let key = DataKey::Service(id);
        if let Some(mut record) = env.storage().persistent().get::<_, ServiceRecord>(&key) {
            assert!(record.provider == provider, "Not the service owner");
            record.active = false;
            env.storage().persistent().set(&key, &record);
        }
    }

    /// Get all service IDs published by a provider.
    pub fn get_provider_services(env: Env, provider: Address) -> Vec<String> {
        env.storage()
            .persistent()
            .get(&DataKey::ProviderServices(provider))
            .unwrap_or(Vec::new(&env))
    }

    /// Get total service count.
    pub fn service_count(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::ServiceCount).unwrap_or(0)
    }
}
