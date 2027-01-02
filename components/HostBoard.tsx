import Link from "next/link";
import { hostAndSponsorDeadline } from "@/lib/site";
import { hostApplicationUrl, rooms } from "@/lib/hosting";
import { HarborPrint } from "./HarborPrint";
import { ArrowUpRight } from "lucide-react";

export function HostBoard() {
  return (
    <div className="host-flow" id="packages">
      <h2>Choose a room</h2>
      <ul className="host-offers">
        {rooms.map((item, index) => (
          <li key={item.name} id={item.id}>
            <div className="offer-price">
              <HarborPrint day={index} />
              <strong>{item.name}</strong>
              <span>{item.seats} seats · {item.format}</span>
            </div>
            <div className="offer-description">
              <ul className="offer-benefits">
                {item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
              </ul>
            </div>
            <a className="partnership-cta" href={hostApplicationUrl} target="_blank" rel="noopener noreferrer">
              Apply to host <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <section className="host-looking-for" aria-labelledby="looking-for-heading">
        <h3 id="looking-for-heading">What we’re looking for</h3>
        <ul>
          <li>Sessions about career growth, AI, cybersecurity or GovTech</li>
          <li>People leave with something they can use</li>
          <li>Experience teaching, speaking or leading sessions is a plus</li>
        </ul>
      </section>
      <section className="host-looking-for host-not-looking-for" aria-labelledby="not-looking-for-heading">
        <h3 id="not-looking-for-heading">What we’re not looking for</h3>
        <ul>
          <li>Sessions that are mainly a sales pitch</li>
        </ul>
      </section>
      <p>Apply by <time dateTime={hostAndSponsorDeadline.date}>{hostAndSponsorDeadline.label}</time>. If you’re accepted, a $50 deposit holds your spot. We refund it within 7 days after Tech Week once you’ve run your session.</p>
      <p><em>Want visibility instead? <Link href="/sponsors" className="underline">Sponsorships start at $250.</Link></em></p>
    </div>
  );
}
