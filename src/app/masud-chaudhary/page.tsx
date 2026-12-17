import type { Metadata } from "next";
import { WalletProfilePage } from "@/components/wallet/profile-page";
import { walletProfile, walletProfileUrl } from "@/content/wallet-profile";
import { getWalletSigningStatus } from "@/lib/wallet/signing";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Professional Profile",
  description:
    "Executive professional profile of Dr. Masud Sadiq Chaudhary — Senior Vice Chairman, Pakistan Veterinary Pharmaceuticals Association (PVPA). Save contact, WhatsApp, and verified platform links.",
  path: walletProfile.path,
  image: walletProfile.assets.portraitPath,
});

function profilePersonJsonLd() {
  const { identity, contacts, verifiedLinks, expertise, roles } = walletProfile;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: identity.fullName,
    url: walletProfileUrl(),
    jobTitle: `${identity.primaryTitle}, ${identity.primaryOrg}`,
    description: identity.supportingLine,
    email: contacts.email,
    telephone: contacts.phone.e164,
    image: absoluteUrl(walletProfile.assets.portraitPath),
    sameAs: [contacts.linkedin, ...verifiedLinks.map((link) => link.href)],
    knowsAbout: expertise,
    worksFor: roles.map((role) => ({
      "@type": "Organization",
      name: role.org,
    })),
  };
}

export default function MasudChaudharyProfilePage() {
  const walletAvailable = getWalletSigningStatus().configured;
  const jsonLd = profilePersonJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WalletProfilePage walletAvailable={walletAvailable} />
    </>
  );
}
