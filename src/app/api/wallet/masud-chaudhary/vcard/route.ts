import { NextResponse } from "next/server";
import { buildWalletVCard, walletVCardFilename } from "@/lib/wallet/vcard";

export async function GET() {
  const body = buildWalletVCard();

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${walletVCardFilename}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
