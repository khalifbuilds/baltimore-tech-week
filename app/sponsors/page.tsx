import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { HarborPrint } from "@/components/HarborPrint";
import { PackageExamples } from "@/components/PackageExamples";
import { hostAndSponsorDeadline, pageMeta, site } from "@/lib/site";
import styles from "./sponsors.module.css";

const sponsorUrl = "https://getwicon.com/bmoretechweekevents/get-involved?type=sponsor";

export const metadata = pageMeta(
  "/sponsors",
  "Sponsor Baltimore Tech Week",
  `Sponsor Baltimore Tech Week without hosting a session. Community starts at $250, Silver is $500 and Gold is $1,000. Apply by ${hostAndSponsorDeadline.label}.`,
);

const tiers = [
  {
    name: "Community",
    price: "$250",
    message: "Show your support for local talent.",
    benefits: [
      "Your logo and a link on our website",
      "Your logo in our group sponsor thank-you post",
    ],
  },
  {
    name: "Silver",
    price: "$500",
    message: "Show your support for local talent.",
    benefits: [
      "Your logo and a link on our website",
      "Your logo on event signs",
      "Your logo in our group sponsor thank-you post",
    ],
  },
  {
    name: "Gold",
    price: "$1,000",
    message: "Be seen throughout Tech Week.",
    benefits: [
      "Everything in Silver",
      "Priority logo placement on our website and signs",
      "Your logo on attendee badges",
      "A social post about your company",
      "Your company featured in a Tech Week email",
      "Recognition at the opening celebration",
      "Two Tech Week passes ($100 value)",
    ],
  },
] as const;

export default function SponsorsPage() {
  return (
    <main id="main" className="plain-page partnership-page">
      <div className={`page-top ${styles.page}`}>
        <div className="week-wrap">
          <header className="partnership-hero sponsor-intro">
            <p className="week-kicker">Sponsor Baltimore Tech Week · {site.dates}</p>
            <h1>Be seen at Baltimore Tech Week, no session required</h1>
          </header>
          <section aria-label="Sponsorship packages" className={styles.tiers}>
            {tiers.map(({ name, price, message, benefits }, index) => (
              <article key={name}>
                <div className={styles.band}>
                  <HarborPrint day={index} />
                  <h2 className="sponsor-name">{name} Sponsor</h2>
                  <strong className="sponsor-price">{price}</strong>
                </div>
                <p className={styles.message}><em>{message}</em></p>
                <ul>
                  {benefits.map(benefit => (
                    <li key={benefit}><Check aria-hidden="true" size={20} />{benefit}</li>
                  ))}
                </ul>
                {name !== "Community" ? <div className={styles.examples}>
                  <PackageExamples tier={name} />
                </div> : null}
                {name === "Community" ? <p className={styles.passNote}>Community does not include Tech Week passes.</p> : null}
                {name === "Silver" ? <p className={styles.passNote}>Silver does not include Tech Week passes.</p> : null}
                <a href={sponsorUrl} className="guide-button" target="_blank" rel="noopener noreferrer">
                  Apply for {name} <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </section>
          <footer>
            <p><strong>Apply by <time dateTime={hostAndSponsorDeadline.date}>{hostAndSponsorDeadline.label}</time>.</strong></p>
            <p><em>Want to teach instead? <Link href="/partners">Hosting is free. Apply to host.</Link></em></p>
            <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </footer>
          <section className={styles.food} aria-labelledby="food-heading">
            <div className={styles.foodPhoto}>
              <Image src="/images/coffee-croissants.jpg" alt="Coffee and fresh pastries on a wooden tray" fill sizes="(max-width: 760px) 92vw, (max-width: 1280px) 42vw, 520px" />
            </div>
            <div>
              <p className="week-kicker">Food &amp; Beverage Partners</p>
              <h2 id="food-heading">Help fuel Baltimore Tech Week</h2>
              <p className={styles.foodIntro}>Bring a taste of your restaurant, café, or bakery to Tech Week. We’re looking for local brands to donate drinks, snacks, breakfast or lunch between sessions.</p>
              <a className="guide-button" href="https://tally.so/r/laRA8X" target="_blank" rel="noopener noreferrer">Send a food or beverage proposal <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
