import { strict as assert } from "node:assert";
import { test } from "node:test";
import { isPrivateAddress, loadDevelopmentAdminConfig, matchesDevelopmentAdmin } from "./developmentAdmin.js";

const token = "test-token-for-local-development-only";
const env = { NODE_ENV: "development", DEV_ADMIN_MODE: "true", DEV_ADMIN_TOKEN: token, DEV_ADMIN_BIND_HOST: "192.168.1.10" };

test("development admin mode is opt-in and rejected outside development", () => {
    assert.equal(loadDevelopmentAdminConfig({}), null);
    assert.throws(() => loadDevelopmentAdminConfig({ ...env, NODE_ENV: "production" }));
    assert.throws(() => loadDevelopmentAdminConfig({ ...env, DEV_ADMIN_TOKEN: "short" }));
    assert.throws(() => loadDevelopmentAdminConfig({ ...env, DEV_ADMIN_BIND_HOST: "0.0.0.0" }));
});

test("development admin access requires the token and a private network address", () => {
    const config = loadDevelopmentAdminConfig(env);
    assert.equal(matchesDevelopmentAdmin(config, token, "::ffff:192.168.1.20"), true);
    assert.equal(matchesDevelopmentAdmin(config, token, "::1"), true);
    assert.equal(matchesDevelopmentAdmin(config, "wrong", "::1"), false);
    assert.equal(matchesDevelopmentAdmin(config, token, "8.8.8.8"), false);
    assert.equal(matchesDevelopmentAdmin(null, token, "::1"), false);
    assert.equal(isPrivateAddress("172.32.0.1"), false);
});
