import { absoluteUrl } from "@/lib/utils";

export type WalletWhatsAppContact = {
  label: string;
  e164: string;
  display: string;
};

export type WalletProfileConfig = {
  passId: string;
  serialNumber: string;
  path: "/masud-chaudhary";
  identity: {
    fullName: string;
    credentials: string;
    primaryTitle: string;
    primaryOrg: string;
    primaryOrgShort: string;
    lightAffiliation: string;
    supportingLine: string;
  };
  roles: Array<{ title: string; org: string; href?: string }>;
  expertise: string[];
  verifiedLinks: Array<{ label: string; href: string }>;
  contacts: {
    phone: { e164: string; display: string };
    whatsapp: WalletWhatsAppContact[];
    email: string;
    linkedin: string;
  };
  assets: {
    portraitPath: string;
    logoPath: string;
  };
};

export const walletProfile: WalletProfileConfig = {
  passId: "MSC-WALLET-001",
  serialNumber: "msc-wallet-001",
  path: "/masud-chaudhary",
  identity: {
    fullName: "Dr. Masud Sadiq Chaudhary",
    credentials: "DVM | MBA (Marketing) | MSc Precision in Animal Health",
    primaryTitle: "Senior Vice Chairman",
    primaryOrg: "Pakistan Veterinary Pharmaceuticals Association (PVPA)",
    primaryOrgShort: "PVPA",
    lightAffiliation: "CEO, Synergy Pharma",
    supportingLine:
      "Executive identity for veterinary pharmaceuticals, animal health leadership, and international agribusiness partnerships.",
  },
  roles: [
    {
      title: "Senior Vice Chairman",
      org: "Pakistan Veterinary Pharmaceuticals Association (PVPA)",
      href: "/pvpa",
    },
    {
      title: "Chief Organiser",
      org: "IVP-2027",
      href: "/ivp",
    },
    {
      title: "CEO",
      org: "Synergy Pharma",
      href: "/companies#synergy-pharma",
    },
    {
      title: "Managing Partner",
      org: "Elenco Louvável LDA",
      href: "/companies#elenco-louvavel",
    },
    {
      title: "Member, Steering Committee",
      org: "Business Incubation Centre (BIC), University of Agriculture Faisalabad",
    },
  ],
  expertise: [
    "Veterinary Medicine",
    "Commercial Poultry",
    "Veterinary Pharmaceuticals",
    "Regulatory Affairs",
    "International Trade",
    "One Health",
    "AI in Livestock",
    "Food Security",
    "International Partnerships",
  ],
  verifiedLinks: [
    { label: "PVPA", href: "https://www.pvpa.com.pk" },
    { label: "Synergy Pharma", href: "https://www.synergypharma.com.pk" },
  ],
  contacts: {
    phone: {
      e164: "+923007672221",
      display: "+92-300-7672221",
    },
    whatsapp: [
      {
        label: "WhatsApp Pakistan",
        e164: "+923007672221",
        display: "+92-300-7672221",
      },
      {
        label: "WhatsApp Portugal",
        e164: "+351920359893",
        display: "+351-920359893",
      },
    ],
    email: "drmasud128@synergypharma.com.pk",
    linkedin: "https://www.linkedin.com/in/masud-c-0060251a",
  },
  assets: {
    portraitPath: "/wallet/portrait-masud.jpg",
    logoPath: "/wallet/pvpa-logo.jpg",
  },
};

export function walletProfileUrl() {
  return absoluteUrl(walletProfile.path);
}

export function whatsappHref(e164: string) {
  return `https://wa.me/${e164.replace(/\D/g, "")}`;
}
