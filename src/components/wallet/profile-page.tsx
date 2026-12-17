"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { walletProfile } from "@/content/wallet-profile";
import { ProfileActions } from "@/components/wallet/profile-actions";

type ProfilePageProps = {
  walletAvailable: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function WalletProfilePage({ walletAvailable }: ProfilePageProps) {
  const reduceMotion = useReducedMotion();
  const { identity, roles, expertise, assets, contacts } = walletProfile;

  const fade = (delay = 0) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease, delay },
        };

  return (
    <div
      data-wallet-theme="option-a"
      className="wallet-profile min-h-dvh bg-[var(--wallet-navy)] text-[var(--wallet-ink)]"
    >
      <a
        href="#connect"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[var(--wallet-gold)] focus:px-3 focus:py-2 focus:text-[var(--wallet-navy)]"
      >
        Skip to connect
      </a>

      {/* Hero — full-bleed portrait plane + brand identity */}
      <header className="relative isolate min-h-[100dvh] overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute inset-0"
          {...(reduceMotion
            ? { initial: false, animate: { opacity: 1 } }
            : {
                initial: { opacity: 0, scale: 1.06 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 1.25, ease },
              })}
        >
          <Image
            src={assets.portraitPath}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_12%] sm:object-[center_18%]"
          />
          <div className="absolute inset-0 bg-[var(--wallet-navy)]/55 sm:bg-[var(--wallet-navy)]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--wallet-navy)] via-[var(--wallet-navy)]/78 to-[var(--wallet-navy)]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--wallet-navy)] via-[var(--wallet-navy)]/20 to-[var(--wallet-navy)]/40" />
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 88px,
                  rgba(196, 163, 90, 0.05) 88px,
                  rgba(196, 163, 90, 0.05) 89px
                ),
                radial-gradient(ellipse 55% 40% at 78% 30%, rgba(196, 163, 90, 0.14), transparent 60%)
              `,
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <motion.div {...fade(0)} className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1.5 shadow-[0_0_0_1px_var(--wallet-hairline)]">
                <Image
                  src={assets.logoPath}
                  alt="Pakistan Veterinary Pharmaceuticals Association"
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain"
                  priority
                />
              </div>
              <div className="h-px w-12 bg-[var(--wallet-hairline)]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--wallet-gold)]">
                Executive profile
              </p>
            </motion.div>

            <motion.h1
              {...fade(0.08)}
              className="mt-6 font-display text-[clamp(2.35rem,5.8vw,4.5rem)] leading-[1.05] tracking-tight text-[var(--wallet-ink)] sm:mt-8"
            >
              {identity.fullName}
            </motion.h1>

            <motion.p
              {...fade(0.14)}
              className="mt-3 text-sm tracking-wide text-[var(--wallet-ink-muted)] sm:mt-4 sm:text-base"
            >
              {identity.credentials}
            </motion.p>

            <motion.div {...fade(0.2)} className="mt-6 sm:mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--wallet-gold)]">
                {identity.primaryTitle}
              </p>
              <p className="mt-2 text-lg leading-snug text-[var(--wallet-ink)] sm:text-xl">
                {identity.primaryOrg}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--wallet-ink-muted)] sm:mt-4">
                {identity.supportingLine}
              </p>
            </motion.div>

            <motion.div {...fade(0.28)} className="mt-8 sm:mt-10">
              <ProfileActions walletAvailable={walletAvailable} />
            </motion.div>
          </div>
        </div>
      </header>

      <section
        aria-labelledby="leadership-heading"
        className="border-t border-[var(--wallet-hairline)] bg-[var(--wallet-navy-mid)]/40"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--wallet-gold)]">
            Leadership
          </p>
          <h2
            id="leadership-heading"
            className="mt-3 max-w-2xl font-display text-3xl tracking-tight text-[var(--wallet-ink)] sm:text-4xl"
          >
            Institutional roles across association, industry, and incubation.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--wallet-ink-muted)] sm:text-base">
            PVPA leads the public identity. Corporate and programme affiliations follow in clear
            order.
          </p>

          <ul className="mt-12 divide-y divide-[var(--wallet-hairline)] border-y border-[var(--wallet-hairline)]">
            {roles.map((role) => {
              const content = (
                <>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--wallet-gold)]">
                    {role.title}
                  </span>
                  <span className="mt-2 block text-lg text-[var(--wallet-ink)] sm:text-xl">
                    {role.org}
                  </span>
                </>
              );

              return (
                <li key={`${role.title}-${role.org}`} className="py-6">
                  {role.href ? (
                    <Link
                      href={role.href}
                      className="group block transition-colors hover:text-[var(--wallet-gold-soft)]"
                    >
                      {content}
                      <span className="mt-2 inline-block text-xs tracking-wide text-[var(--wallet-ink-muted)] group-hover:text-[var(--wallet-gold)]">
                        View on site →
                      </span>
                    </Link>
                  ) : (
                    <div>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="expertise-heading"
        className="border-t border-[var(--wallet-hairline)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--wallet-gold)]">
            Expertise
          </p>
          <h2
            id="expertise-heading"
            className="mt-3 font-display text-3xl tracking-tight sm:text-4xl"
          >
            Focus areas
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--wallet-ink-muted)]">
            A curated set of domains spanning clinical, commercial, and policy practice.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-3">
            {expertise.map((item) => (
              <li
                key={item}
                className="border border-[var(--wallet-hairline)] px-3.5 py-2 text-sm text-[var(--wallet-ink-muted)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="connect"
        aria-labelledby="connect-heading"
        className="border-t border-[var(--wallet-hairline)] bg-[var(--wallet-navy-mid)]/55"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--wallet-gold)]">
            Connect
          </p>
          <h2
            id="connect-heading"
            className="mt-3 font-display text-3xl tracking-tight sm:text-4xl"
          >
            Save the contact. Reach out directly.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--wallet-ink-muted)]">
            Verified channels only. Phone {contacts.phone.display} · {contacts.email}
          </p>

          <div className="mt-10">
            <ProfileActions walletAvailable={walletAvailable} />
          </div>

          <p className="mt-14 text-xs tracking-wide text-[var(--wallet-ink-muted)]">
            <Link href="/" className="text-[var(--wallet-gold-soft)] hover:text-[var(--wallet-gold)]">
              Return to digital headquarters
            </Link>
            <span className="mx-2 text-[var(--wallet-hairline)]">·</span>
            Pass ID {walletProfile.passId}
          </p>
        </div>
      </section>

      {/* Visually hidden but available to AT / SEO — portrait described once */}
      <span className="sr-only">
        Portrait of {identity.fullName}, {identity.primaryTitle} of {identity.primaryOrgShort}.
      </span>
    </div>
  );
}
