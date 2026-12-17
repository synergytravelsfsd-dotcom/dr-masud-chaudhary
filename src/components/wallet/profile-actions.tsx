"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Share2,
  Smartphone,
  Wallet,
} from "lucide-react";
import {
  walletProfile,
  walletProfileUrl,
  whatsappHref,
} from "@/content/wallet-profile";
import { cn } from "@/lib/utils";

type ProfileActionsProps = {
  walletAvailable: boolean;
  className?: string;
};

const actionClass =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-sm border px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors sm:min-h-11 sm:px-4 sm:py-2.5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wallet-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wallet-navy)]";

const primaryClass =
  "border-[var(--wallet-gold)] bg-[var(--wallet-gold)] text-[var(--wallet-navy)] hover:bg-[var(--wallet-gold-soft)]";

const secondaryClass =
  "border-[var(--wallet-hairline)] bg-transparent text-[var(--wallet-ink)] hover:border-[var(--wallet-gold)] hover:text-[var(--wallet-gold-soft)]";

const ghostClass =
  "border-transparent bg-[var(--wallet-navy-mid)]/60 text-[var(--wallet-ink-muted)] hover:text-[var(--wallet-ink)]";

export function ProfileActions({ walletAvailable, className }: ProfileActionsProps) {
  const [shareState, setShareState] = useState<"idle" | "copied" | "shared">("idle");
  const [walletOpen, setWalletOpen] = useState(false);
  const profileUrl = walletProfileUrl();
  const { contacts, verifiedLinks } = walletProfile;

  useEffect(() => {
    if (shareState === "idle") return;
    const timer = window.setTimeout(() => setShareState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [shareState]);

  async function handleShare() {
    const payload = {
      title: walletProfile.identity.fullName,
      text: `${walletProfile.identity.primaryTitle}, ${walletProfile.identity.primaryOrgShort}`,
      url: profileUrl,
    };

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share(payload);
        setShareState("shared");
        return;
      }
    } catch {
      // User cancelled or share failed — fall through to clipboard.
    }

    try {
      await navigator.clipboard.writeText(profileUrl);
      setShareState("copied");
    } catch {
      setShareState("idle");
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap gap-2.5">
        <a
          href="/api/wallet/masud-chaudhary/vcard"
          className={cn(actionClass, primaryClass)}
          download
        >
          <Smartphone className="h-4 w-4" aria-hidden />
          Save Contact
        </a>

        {contacts.whatsapp.map((wa) => (
          <a
            key={wa.e164}
            href={whatsappHref(wa.e164)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(actionClass, secondaryClass)}
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            {wa.label.replace("WhatsApp ", "WhatsApp · ")}
          </a>
        ))}

        <a
          href={`mailto:${contacts.email}`}
          className={cn(actionClass, secondaryClass)}
        >
          <Mail className="h-4 w-4" aria-hidden />
          Email
        </a>

        <a
          href={contacts.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(actionClass, secondaryClass)}
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          LinkedIn
        </a>

        {verifiedLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(actionClass, ghostClass)}
          >
            {link.label}
          </a>
        ))}

        <button type="button" onClick={handleShare} className={cn(actionClass, ghostClass)}>
          {shareState === "copied" || shareState === "shared" ? (
            <Check className="h-4 w-4" aria-hidden />
          ) : (
            <Share2 className="h-4 w-4" aria-hidden />
          )}
          {shareState === "copied" ? "Link copied" : shareState === "shared" ? "Shared" : "Share"}
        </button>

        {walletAvailable ? (
          <a
            href="/api/wallet/masud-chaudhary"
            className={cn(actionClass, secondaryClass)}
          >
            <Wallet className="h-4 w-4" aria-hidden />
            Add to Apple Wallet
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setWalletOpen((open) => !open)}
            className={cn(actionClass, secondaryClass)}
            aria-expanded={walletOpen}
          >
            <Wallet className="h-4 w-4" aria-hidden />
            Apple Wallet
          </button>
        )}
      </div>

      {!walletAvailable && walletOpen ? (
        <div
          className="rounded-sm border border-[var(--wallet-hairline)] bg-[var(--wallet-navy-mid)]/50 p-4 text-sm leading-relaxed text-[var(--wallet-ink-muted)]"
          role="region"
          aria-label="Apple Wallet instructions"
        >
          <p className="font-medium text-[var(--wallet-gold-soft)]">
            Apple Wallet pass — coming after signing credentials
          </p>
          <p className="mt-2">
            A signed <span className="text-[var(--wallet-ink)]">.pkpass</span> requires an Apple
            Developer Pass Type ID. Until then, save the contact card or open this profile on an
            iPhone once Wallet delivery is enabled.
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-[var(--wallet-ink)]">
            <Copy className="h-3.5 w-3.5 text-[var(--wallet-gold)]" aria-hidden />
            <span className="break-all">{profileUrl}</span>
          </p>
        </div>
      ) : null}
    </div>
  );
}
