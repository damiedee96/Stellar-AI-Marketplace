#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String};

#[contracttype]
#[derive(Clone)]
pub struct ReputationRecord {
    pub subject:        Address,
    pub total_ratings:  u32,
    pub rating_sum:     u32,
    pub completions:    u32,
    pub failures:       u32,
    pub last_updated:   u64,
}

#[contracttype]
pub enum DataKey {
    Reputation(Address),
    Admin,
    Oracle,
}

#[contract]
pub struct ReputationContract;

#[contractimpl]
impl ReputationContract {
    pub fn initialize(env: Env, admin: Address) {
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    /// Submit a rating for a service provider (1–5).
    pub fn submit_rating(env: Env, rater: Address, provider: Address, rating: u32) {
        rater.require_auth();
        assert!(rating >= 1 && rating <= 5, "Rating must be 1-5");

        let key = DataKey::Reputation(provider.clone());
        let mut record = env
            .storage()
            .persistent()
            .get::<_, ReputationRecord>(&key)
            .unwrap_or(ReputationRecord {
                subject:       provider,
                total_ratings: 0,
                rating_sum:    0,
                completions:   0,
                failures:      0,
                last_updated:  0,
            });

        record.total_ratings += 1;
        record.rating_sum    += rating;
        record.last_updated   = env.ledger().timestamp();

        env.storage().persistent().set(&key, &record);
    }

    /// Record a successful service completion.
    pub fn record_completion(env: Env, oracle: Address, provider: Address) {
        oracle.require_auth();
        let stored_oracle: Option<Address> = env.storage().instance().get(&DataKey::Oracle);
        assert!(stored_oracle.map_or(true, |o| o == oracle), "Not authorized oracle");

        let key = DataKey::Reputation(provider.clone());
        let mut record = env
            .storage()
            .persistent()
            .get::<_, ReputationRecord>(&key)
            .unwrap_or(ReputationRecord {
                subject:       provider,
                total_ratings: 0,
                rating_sum:    0,
                completions:   0,
                failures:      0,
                last_updated:  0,
            });

        record.completions  += 1;
        record.last_updated  = env.ledger().timestamp();
        env.storage().persistent().set(&key, &record);
    }

    /// Get reputation record for a provider.
    pub fn get_reputation(env: Env, provider: Address) -> Option<ReputationRecord> {
        env.storage().persistent().get(&DataKey::Reputation(provider))
    }

    /// Calculate average rating as a fixed-point number (× 100).
    pub fn average_rating(env: Env, provider: Address) -> u32 {
        if let Some(record) = env.storage().persistent().get::<_, ReputationRecord>(&DataKey::Reputation(provider)) {
            if record.total_ratings == 0 { return 0; }
            record.rating_sum * 100 / record.total_ratings
        } else {
            0
        }
    }
}
