import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { HostBoard } from "@/components/HostBoard";
import { hostApplicationUrl } from "@/lib/hosting";
import { hostAndSponsorDeadline, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta("/partners", "Teach something at Baltimore Tech Week", `Hosting is free at Baltimore Tech Week. Apply to teach a hands-on session, talk or panel by ${hostAndSponsorDeadline.label}.`);

export default function PartnersPage() {
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap">
          <header className="partnership-hero host-intro" id="main">
            <div className="host-opening">
              <div>
                <p className="week-kicker">Baltimore Tech Week · {site.dates}</p>
                <h1>Teach something at Baltimore Tech Week</h1>
                <p className="plain-lede">Hosting is free. We have 20 spots, and we choose each one. You get a room, AV and microphones.</p>
                <div className="host-actions">
                  <a href={hostApplicationUrl} target="_blank" rel="noopener noreferrer">Apply to host <ArrowRight size={19} aria-hidden="true" /></a>
                  <p>Apply by <time dateTime={hostAndSponsorDeadline.date}>{hostAndSponsorDeadline.label}</time></p>
                </div>
              </div>
              <figure>
                <Image src="/images/4mlk-lounge.webp" alt="People gathering in the sunlit Civic Lounge at 4MLK" width={760} height={500} priority sizes="(max-width: 900px) 90vw, 44vw" />
                <figcaption>Civic Lounge, Baltimore · Photo by <a href="https://www.4mlk.com/">4MLK</a></figcaption>
              </figure>
            </div>
          </header>
          <section className="partnership-section">
            <HostBoard />
          </section>
        </div>
      </div>
    </main>
  );
}
