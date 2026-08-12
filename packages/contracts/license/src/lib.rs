#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String};

#[contracttype]
#[derive(Clone)]
pub struct License {
    pub id:           String,
    pub service_id:   String,
    pub holder:       Address,
    pub provider:     Address,
    pub max_requests: Option<u32>,
    pub used:         u32,
    pub expires_at:   Option<u64>,
    pub revoked:      bool,
    pub created_at:   u64,
}

#[contracttype]
pub enum DataKey {
    License(String),
    Admin,
}

#[contract]
pub struct LicenseContract;

#[contractimpl]
impl LicenseContract {
    pub fn initialize(env: Env, admin: Address) {
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    /// Issue a new license after payment is confirmed.
    pub fn issue_license(
        env:          Env,
        provider:     Address,
        license_id:   String,
        service_id:   String,
        holder:       Address,
        max_requests: Option<u32>,
        expires_at:   Option<u64>,
    ) {
        provider.require_auth();

        let license = License {
            id:           license_id.clone(),
            service_id,
            holder,
            provider,
            max_requests,
            used:         0,
            expires_at,
            revoked:      false,
            created_at:   env.ledger().timestamp(),
        };

        env.storage()
            .persistent()
            .set(&DataKey::License(license_id), &license);
    }

    /// Check if a license is valid for use.
    pub fn is_valid(env: Env, license_id: String) -> bool {
        let key = DataKey::License(license_id);
        if let Some(license) = env.storage().persistent().get::<_, License>(&key) {
            if license.revoked { return false; }
            if let Some(expires) = license.expires_at {
                if env.ledger().timestamp() > expires { return false; }
            }
            if let Some(max) = license.max_requests {
                if license.used >= max { return false; }
            }
            true
        } else {
            false
        }
    }

    /// Consume one request from the license quota.
    pub fn consume(env: Env, oracle: Address, license_id: String) {
        oracle.require_auth();
        let key = DataKey::License(license_id.clone());
        if let Some(mut license) = env.storage().persistent().get::<_, License>(&key) {
            assert!(!license.revoked, "License is revoked");
            license.used += 1;
            env.storage().persistent().set(&key, &license);
        }
    }

    /// Revoke a license (provider only).
    pub fn revoke(env: Env, provider: Address, license_id: String) {
        provider.require_auth();
        let key = DataKey::License(license_id.clone());
        if let Some(mut license) = env.storage().persistent().get::<_, License>(&key) {
            assert!(license.provider == provider, "Not the license issuer");
            license.revoked = true;
            env.storage().persistent().set(&key, &license);
        }
    }

    pub fn get_license(env: Env, license_id: String) -> Option<License> {
        env.storage().persistent().get(&DataKey::License(license_id))
    }
}
