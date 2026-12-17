import { NextResponse } from "next/server";
import { getWalletSigningStatus } from "@/lib/wallet/signing";
import { walletProfileUrl } from "@/content/wallet-profile";

/**
 * Returns a signed Apple Wallet .pkpass when certificates are configured.
 * Until Apple Developer credentials exist, responds with 503 and guidance.
 */
export async function GET() {
  const status = getWalletSigningStatus();

  if (!status.configured) {
    return NextResponse.json(
      {
        ok: false,
        code: "WALLET_SIGNING_UNAVAILABLE",
        message:
          "Apple Wallet pass signing is not configured yet. Open the professional profile on an iPhone once Pass Type ID certificates are installed, or save the contact card instead.",
        profileUrl: walletProfileUrl(),
        missing: status.missing,
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  // Signing pipeline lands after Apple Developer Program + Pass Type ID certs.
  return NextResponse.json(
    {
      ok: false,
      code: "WALLET_PASS_NOT_BUILT",
      message:
        "Signing credentials are present, but pass assembly is not enabled in this deployment yet.",
      profileUrl: walletProfileUrl(),
    },
    { status: 503, headers: { "Cache-Control": "no-store" } }
  );
}
