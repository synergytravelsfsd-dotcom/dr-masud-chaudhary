/**
 * Apple Wallet signing status helpers.
 * Certificates are env-only; never expose values to the client.
 */

export type WalletSigningStatus = {
  configured: boolean;
  missing: string[];
};

const REQUIRED_ENV = [
  "APPLE_PASS_TYPE_IDENTIFIER",
  "APPLE_TEAM_IDENTIFIER",
  "APPLE_PASS_SIGNER_CERT",
  "APPLE_PASS_SIGNER_KEY",
  "APPLE_WWDR_CERT",
] as const;

export function getWalletSigningStatus(): WalletSigningStatus {
  const missing = REQUIRED_ENV.filter((key) => !process.env[key]?.trim());
  return {
    configured: missing.length === 0,
    missing: [...missing],
  };
}
