"use client";

import { trackCampaign } from "@/lib/campaign";

import Script from "next/script";
import { useEffect, useState } from "react";
import { Laptop } from "lucide-react";

const KEY = "btw-privacy";

type Consent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  doNotSell: boolean;
};

function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Consent>;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.marketing !== "boolean") return null;
    return {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      doNotSell: parsed.doNotSell !== false,
    };
  } catch {
    return null;
  }
}

function writeConsent(consent: Consent) {
  localStorage.setItem(KEY, JSON.stringify(consent));
}

const acceptAll: Consent = { necessary: true, analytics: true, marketing: true, doNotSell: true };
const essentialOnly: Consent = { necessary: true, analytics: false, marketing: false, doNotSell: true };

const metaPixelCode = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1720092276458855');
fbq('track', 'PageView');
`;

export function CookieNotice() {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Consent>(essentialOnly);

  useEffect(() => {
    const init = requestAnimationFrame(() => {
      const saved = readConsent();
      setConsent(saved);
      if (saved) setDraft(saved);
      setReady(true);
    });
    const reopen = () => {
      setDraft(readConsent() ?? essentialOnly);
      setOpen(true);
    };
    window.addEventListener("btw-cookies", reopen);
    return () => { cancelAnimationFrame(init); window.removeEventListener("btw-cookies", reopen); };
  }, []);

  useEffect(() => {
    if (ready) return trackCampaign(!!consent?.analytics);
  }, [ready, consent]);

  function save(next: Consent) {
    if (!next.analytics) trackCampaign(false);
    writeConsent(next);
    if ((consent?.analytics && !next.analytics) || (consent?.marketing && !next.marketing)) window.location.reload();
    setConsent(next);
    setDraft(next);
    setOpen(false);
  }

  if (!ready) return null;
  if (consent && !open) return (
    <>
      {consent.analytics ? (
        <Script
          src="https://datafa.st/js/script.js"
          data-website-id="dfid_NkMzxK2RVF41zqOJmuxkQ"
          data-domain="www.bmoretechweek.com"
          strategy="afterInteractive"
        />
      ) : null}
      {consent.marketing ? (
        <>
          <Script id="meta-pixel" strategy="afterInteractive">
            {metaPixelCode}
          </Script>
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src="https://www.facebook.com/tr?id=1720092276458855&ev=PageView&noscript=1"
              alt=""
            />
          </noscript>
        </>
      ) : null}
    </>
  );

  return (
    <div className={open ? "cookie-layer is-open" : "cookie-layer"}>
      {open ? <button type="button" className="cookie-backdrop" aria-label="Close preferences" onClick={() => setOpen(false)} /> : null}
      <aside className="cookie-notice" role="dialog" aria-labelledby="cookie-title" aria-modal={open || undefined}>
        {open ? <Laptop size={22} strokeWidth={1.75} aria-hidden="true" /> : null}
        <div>
          <h2 id="cookie-title">{open ? "Cookie preferences" : "Cookies"}</h2>
          {open ? (
            <p>Essential cookies remember this choice. Analytics and marketing stay off until you turn them on.</p>
          ) : (
            <p>Allow optional analytics and marketing cookies?</p>
          )}
        </div>
        {open ? (
          <fieldset className="cookie-prefs">
            <label>
              <input type="checkbox" checked disabled />
              Essential
              <span>Required to remember your choice.</span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={draft.analytics}
                onChange={(event) => setDraft((value) => ({ ...value, analytics: event.target.checked }))}
              />
              Analytics
              <span>Helps us see which pages are used.</span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={draft.marketing}
                onChange={(event) => setDraft((value) => ({ ...value, marketing: event.target.checked }))}
              />
              Marketing
              <span>Used only if we add campaign measurement.</span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={draft.doNotSell}
                onChange={(event) => setDraft((value) => ({ ...value, doNotSell: event.target.checked }))}
              />
              Do not sell or share
              <span>CCPA opt-out. This stays on unless you turn it off.</span>
            </label>
          </fieldset>
        ) : null}
        <div className="cookie-actions">
          {open ? (
            <>
              <button type="button" className="week-btn week-btn-ghost" onClick={() => save(draft)}>
                Save
              </button>
              <button type="button" className="week-btn" onClick={() => save(acceptAll)}>
                Accept
              </button>
            </>
          ) : (
            <>
              <button type="button" className="week-btn week-btn-ghost" onClick={() => save(essentialOnly)}>Decline</button>
              <button type="button" className="cookie-prefs-link" onClick={() => setOpen(true)}>
                Preferences
              </button>
              <button type="button" className="week-btn" onClick={() => save(acceptAll)}>
                Accept
              </button>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
