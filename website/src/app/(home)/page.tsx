import type { Metadata } from "next";
import { Fragment } from "react";
import { BuiltWith } from "@/components/landing/built-with";
import { parts, part, version } from "@/components/landing/data";
import { PosterFooter } from "@/components/landing/footer";
import { InstallBlock } from "@/components/landing/install-block";
import { LooksControls } from "@/components/landing/looks-controls";
import { OwnTheCode } from "@/components/landing/own-the-code";
import { PartsTicker } from "@/components/landing/parts-ticker";
import { PhoneStage, type Leader } from "@/components/landing/phone-stage";
import { INIT_COMMAND } from "@/lib/site";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import "@/components/landing/landing.css";

const title = "ApexRN: brutalist parts for React Native";
const description = "A CLI copies brutalist React Native components into your Expo app. You own every line.";

export const metadata: Metadata = {
  ...pageMetadata("/", title, description),
  title: { absolute: title },
  verification: { google: "VNktbmGwGuM728quTWEzBPa_JaO5acNOGtnhOu2PiVc" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ApexRN",
  url: `${SITE_URL}/`,
  description,
};

// top is the part's centre as a percentage of the phone height, so each line meets the bezel level with its part.
const ON_SCREEN: Omit<Leader, "number" | "name">[] = [
  { slug: "drawer", side: "left", top: 4 },
  { slug: "segmented-control", side: "left", top: 47 },
  { slug: "switch", side: "left", top: 76 },
  { slug: "progress", side: "right", top: 34 },
  { slug: "checkbox", side: "right", top: 57 },
  { slug: "bottom-nav", side: "right", top: 96 },
];

const HEADLINE = ["Brutalist", "parts", "for", "React", "Native."];

export default function Home() {
  const leaders: Leader[] = ON_SCREEN.map((l) => ({ ...l, number: part(l.slug).number, name: part(l.slug).name }));
  return (
    <main id="nd-page" className="lp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }}
      />
      <section className="lp-hero" aria-labelledby="lp-h1">
        <h1 id="lp-h1" className="lp-h1">
          {HEADLINE.map((word, i) => (
            <Fragment key={word}>
              {i > 0 ? " " : null}
              <span className="lp-word" style={{ ["--i" as string]: i }}>
                {word}
              </span>
            </Fragment>
          ))}
        </h1>
        <div className="lp-hero-row">
          <div className="lp-cell">
            <InstallBlock command={INIT_COMMAND} />
          </div>
          <p className="lp-cell lp-hero-copy">Copy components into your app with one command. You own every line.</p>
          <p className="lp-cell lp-hero-meta">
            v{version} · {parts.length} parts · MIT
          </p>
        </div>
      </section>

      <section className="lp-section" aria-labelledby="lp-live">
        <h2 id="lp-live" className="lp-h2">
          A live screen made of parts
        </h2>
        <PhoneStage leaders={leaders} />
      </section>

      <section className="lp-section" aria-labelledby="lp-looks">
        <h2 id="lp-looks" className="lp-h2">
          Two looks, one token file
        </h2>
        <div className="lp-looks">
          <p className="lp-text">
            Both looks are token sets in <code translate="no">lib/apexrn/colors.ts</code>. Edit the file and every part follows. These switches drive the phone above and the rest of this site.
          </p>
          <LooksControls />
        </div>
      </section>

      <section className="lp-section" aria-label={`All ${parts.length} parts`}>
        <PartsTicker parts={parts} />
      </section>

      <section className="lp-section" aria-labelledby="lp-own">
        <h2 id="lp-own" className="lp-h2">
          You own every line
        </h2>
        <p className="lp-text lp-lede">One command writes the drawer into your project as plain source you can edit.</p>
        <OwnTheCode />
      </section>

      <section className="lp-section" aria-labelledby="lp-built">
        <h2 id="lp-built" className="lp-h2">
          Built with ApexRN
        </h2>
        <p className="lp-text lp-lede">Three reference screens made from these parts.</p>
        <BuiltWith />
      </section>

      <PosterFooter />
    </main>
  );
}
