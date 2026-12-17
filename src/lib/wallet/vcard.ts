import { walletProfile, walletProfileUrl } from "@/content/wallet-profile";

/** Escape text for vCard 4.0 property values. */
function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Build a vCard 4.0 for the wallet profile.
 * Omits empty TEL/EMAIL fields; never invents contacts.
 */
export function buildWalletVCard(): string {
  const { identity, contacts, verifiedLinks, roles } = walletProfile;
  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:4.0",
    `FN:${escapeVCard(identity.fullName)}`,
    `N:Chaudhary;Masud;Sadiq;Dr.;`,
    `TITLE:${escapeVCard(`${identity.primaryTitle}, ${identity.primaryOrgShort}`)}`,
    `ORG:${escapeVCard(identity.primaryOrg)}`,
    `NOTE:${escapeVCard(
      [
        identity.credentials,
        identity.lightAffiliation,
        ...roles.map((role) => `${role.title} — ${role.org}`),
      ].join(" · ")
    )}`,
  ];

  const phones = new Set<string>();
  if (contacts.phone?.e164) {
    phones.add(contacts.phone.e164);
    lines.push(`TEL;TYPE=cell,voice;VALUE=uri:tel:${contacts.phone.e164}`);
  }

  for (const wa of contacts.whatsapp ?? []) {
    if (!wa.e164 || phones.has(wa.e164)) continue;
    phones.add(wa.e164);
    lines.push(`TEL;TYPE=cell,text;VALUE=uri:tel:${wa.e164}`);
  }

  if (contacts.email) {
    lines.push(`EMAIL;TYPE=work:${escapeVCard(contacts.email)}`);
  }

  lines.push(`URL;TYPE=profile:${walletProfileUrl()}`);

  if (contacts.linkedin) {
    lines.push(`URL;TYPE=linkedin:${contacts.linkedin}`);
  }

  for (const link of verifiedLinks) {
    lines.push(`URL;TYPE=${escapeVCard(link.label)}:${link.href}`);
  }

  lines.push("END:VCARD");
  return `${lines.join("\r\n")}\r\n`;
}

export const walletVCardFilename = "masud-chaudhary.vcf";
