import { timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";

type DevelopmentAdminConfig = { token: string; host: string };

export function isPrivateAddress(address: string): boolean {
    const ip = address.startsWith("::ffff:") ? address.slice(7) : address;
    if (ip === "::1") return true;
    if (isIP(ip) !== 4) return false;
    const [a, b] = ip.split(".").map(Number);
    return a === 127 || a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
}

export function loadDevelopmentAdminConfig(env: NodeJS.ProcessEnv): DevelopmentAdminConfig | null {
    if (env.DEV_ADMIN_MODE !== "true") return null;
    if (env.NODE_ENV !== "development") {
        throw new Error("DEV_ADMIN_MODE requires NODE_ENV=development.");
    }
    const token = env.DEV_ADMIN_TOKEN;
    const host = env.DEV_ADMIN_BIND_HOST;
    if (!token || token.length < 32 || !host || !isPrivateAddress(host)) {
        throw new Error("DEV_ADMIN_MODE requires a token of at least 32 characters and a private DEV_ADMIN_BIND_HOST.");
    }
    return { token, host };
}

export function matchesDevelopmentAdmin(
    config: DevelopmentAdminConfig | null,
    token: string | undefined,
    remoteAddress: string | undefined,
): boolean {
    if (!config || !token || !remoteAddress || !isPrivateAddress(remoteAddress)) return false;
    const expected = Buffer.from(config.token);
    const supplied = Buffer.from(token);
    return expected.length === supplied.length && timingSafeEqual(expected, supplied);
}

export const developmentAdminConfig = loadDevelopmentAdminConfig(process.env);
