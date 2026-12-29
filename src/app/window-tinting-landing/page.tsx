import type { Metadata } from "next";
import "./window-tinting.css";

const WA_BASE = "https://wa.me/971567269666";
const WA_TEXT_TINT_MATCH =
  "Hi%20Smart%20Auto%2C%20I%27d%20like%20my%20free%20Tint%20Match.%20My%20car%20is%3A%20";
const WA_TEXT_CONTACT =
  "Hey%20Smart%20Auto%2C%20I%20would%20like%20to%20get%20to%20know%20more%20details%20about%20window%20tinting.%20My%20car%20is%20";
const WA_TINT_MATCH = `${WA_BASE}?text=${WA_TEXT_TINT_MATCH}`;
const WA_CONTACT = `${WA_BASE}?text=${WA_TEXT_CONTACT}`;

const TITLE = "Car Window Tinting Dubai & Sharjah | Smart Auto UAE";
const DESCRIPTION =
  "Premium, RTA-compliant car window tinting in Dubai and Sharjah. Authorised 3M and Totalgard installer, 15+ years of experience, 660+ Google reviews. Done the same day.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/window-tinting-landing" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "/window-tinting-landing",
    siteName: "Smart Auto UAE",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Smart Auto UAE - Premium Car Protection Dubai & Sharjah" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

function WaIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size}>
      <use href="#wt-wa-icon" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="wt-ar"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CtaButton({ href }: { href: string }) {
  return (
    <a className="wt-cta" href={href}>
      <span className="wt-ic">
        <WaIcon size={26} />
      </span>
      <span className="wt-tx">
        <small>WhatsApp my car model,</small>Get My Free Tint Match
      </span>
      <ArrowIcon />
    </a>
  );
}

function Review({
  stars = 5,
  quote,
  author,
  branch,
}: {
  stars?: number;
  quote: string;
  author: string;
  branch: string;
}) {
  return (
    <figure className="wt-rv">
      <div className="wt-st">
        {"★".repeat(stars)}
        {stars < 5 && <s>{"★".repeat(5 - stars)}</s>}
      </div>
      <blockquote>&quot;{quote}&quot;</blockquote>
      <figcaption>
        <b>{author}</b> · {branch} · Google review
      </figcaption>
    </figure>
  );
}

export default function WindowTintingPage() {
  return (
    <div className="wt-lp" data-window-tinting-lp>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="wt-wa-icon" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-2-1.200 7.400 7.400 0 0 1-1.400-1.700c-.1-.2 0-.4.1-.5l.4-.4.2-.4a.5.5 0 0 0 0-.4c0-.1-.6-1.400-.8-1.900s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.900 2.900 0 0 0-.900 2.100 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c.6.3 1.100.4 1.500.5a3.600 3.600 0 0 0 1.600.1 2.700 2.700 0 0 0 1.800-1.200 2.200 2.200 0 0 0 .1-1.200c0-.1-.2-.2-.5-.3Z"
          />
        </symbol>
      </svg>

      <header>
        <div className="wt-wrap wt-wide">
          <a href="/" aria-label="Smart Auto UAE home" className="wt-logo-link">
            <img src="/window-tinting-landing/logo.png" alt="Smart Auto UAE" width={132} height={101} />
          </a>
          <a className="wt-hbtn" href={WA_TINT_MATCH}>
            <WaIcon size={16} />
            Free Tint Match
          </a>
        </div>
      </header>

      <main>
        <div className="wt-proofbar">
          <div className="wt-in">
            <ul className="wt-stats">
              <li>
                <b>15+</b>
                <span>years of experience</span>
              </li>
              <li>
                <b>50,000+</b>
                <span>cars</span>
              </li>
              <li>
                <b>660+</b>
                <span>Google reviews, rated 4.7 to 4.9</span>
              </li>
            </ul>
            <p className="wt-auth">
              <span>Authorised installer for</span> <b>3M</b> · <b>Totalgard</b> · <b>Global USA</b>
            </p>
          </div>
        </div>

        <div className="wt-hero">
          <div className="wt-wrap wt-wide">
            <div>
              <h1>
                For Dubai and Sharjah drivers getting their{" "}
                <span className="wt-gold">car windows tinted</span>{" "}
                <small>(especially if the last shop burned you)</small>
              </h1>
              <CtaButton href={WA_TINT_MATCH} />
              <Review
                quote="I remember tinting my very first car here, and now I'm back tinting my dream car."
                author="Mohammad"
                branch="Mirdif"
              />
              <div className="wt-badges" id="wt-reviews">
                <div className="wt-badge">
                  <b>
                    MotorCity <i>4.7 ★</i>
                  </b>
                  292 Google reviews
                </div>
                <div className="wt-badge">
                  <b>
                    Al Quoz <i>4.7 ★</i>
                  </b>
                  138 Google reviews
                </div>
                <div className="wt-badge">
                  <b>
                    Mirdif <i>4.8 ★</i>
                  </b>
                  178 Google reviews
                </div>
                <div className="wt-badge">
                  <b>
                    Sharjah <i>4.9 ★</i>
                  </b>
                  52 Google reviews
                </div>
              </div>
            </div>
            <div className="wt-heroimg">
              <picture>
                <source
                  media="(max-width:899px)"
                  srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA="
                />
                <img
                  src="/window-tinting-landing/hero-shop.webp"
                  alt="McLaren inside a Smart Auto UAE branch, under the tinting, PPF and ceramic sign"
                  width={900}
                  height={1125}
                  fetchPriority="high"
                />
              </picture>
            </div>
          </div>
        </div>

        <section>
          <div className="wt-wrap wt-wide">
            <div className="wt-wrap" style={{ padding: 0, marginLeft: 0 }}>
              <h2>
                <span className="wt-gold">&quot;It was already like that.&quot;</span> And four other excuses Dubai
                drivers hear after paying
              </h2>
            </div>
            <div className="wt-two">
              <div className="wt-excuse">
                <h3>&quot;It&apos;s from before.&quot;</h3>
                <p>
                  You hand over a brand new car. It comes back with a cut window rubber, or the heating lines on
                  the rear glass sliced through. You point. They say it was like that.
                </p>
              </div>
              <div className="wt-excuse">
                <h3>&quot;You&apos;ll see fine at night.&quot;</h3>
                <p>Then evening comes and all you see is your own reflection. Changing lanes is a nightmare.</p>
              </div>
              <div className="wt-excuse">
                <h3>&quot;It&apos;ll go when it dries.&quot;</h3>
                <p>Bubbles. Dust under the film. A month later they&apos;re still there. So is the excuse.</p>
              </div>
              <div className="wt-excuse">
                <h3>&quot;100% original.&quot;</h3>
                <p>You asked for 3M. There&apos;s no logo on the film. Ask to watch and suddenly customers aren&apos;t allowed in the garage.</p>
              </div>
              <div className="wt-excuse">
                <h3>&quot;The dealer said it&apos;s legal.&quot;</h3>
                <p>Until the AED 1,500 fine lands. On tint you didn&apos;t even pick.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="wt-method">
          <div className="wt-wrap">
            <h2>
              <span className="wt-gold">The Proof-on-Glass Method:</span> test the film on your own window first
            </h2>
            <p>A shop fitting fake film, or film too dark for the law, could never hand you a meter. We&apos;d rather have you test us.</p>
            <p className="wt-punch">So test us. Three checks, on your own car, before the job is done.</p>

            <div className="wt-check">
              <span className="wt-n">1</span>
              <h3>The meter.</h3>
              <p>Ask for it. A light meter goes on the film and you read what it actually is.</p>
              <Review
                quote="They can show you the actual properties of the film with a VLT meter"
                author="Catalin A."
                branch="MotorCity"
              />
            </div>
            <div className="wt-check">
              <span className="wt-n">2</span>
              <h3>The heat demo.</h3>
              <p>Ask to feel the difference between films before you choose.</p>
              <Review
                quote="They are very honest and show the heat, infrared & UV reduction percentage on films using a digital meter"
                author="Anish G."
                branch="MotorCity"
              />
            </div>
            <div className="wt-check">
              <span className="wt-n">3</span>
              <h3>The test piece.</h3>
              <p>
                Ask for a piece on your glass. Sit in your own seat. Look through it. Happy? We carry on. Not
                happy? We talk shades again before the car is done.
              </p>
              <Review
                quote="gave honest advice and did a test piece to confirm before proceeding"
                author="Samantha J."
                branch="Al Quoz"
              />
            </div>
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <h2>
              Who does the work: an <span className="wt-gold">authorised 3M installer</span> with{" "}
              <span className="wt-gold">660+ Google reviews</span>
            </h2>
            <ul className="wt-tick">
              <li>UAE authorised installer for 3M, Totalgard and Global USA</li>
              <li>15+ years of experience</li>
              <li>Over 50,000 cars</li>
              <li>660+ Google reviews across four branches, rated 4.7 to 4.9</li>
            </ul>
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <h2>
              What you drive away with:{" "}
              <span className="wt-gold">
                clear at night, cooler by day, <span style={{ whiteSpace: "nowrap" }}>RTA-compliant</span> film
              </span>
            </h2>
            <div className="wt-benefit">
              <h3>You can see at night.</h3>
              <Review
                quote="Excellent work in tinting , it's clear from inside, i can drive my car now with more safety"
                author="JESTO J."
                branch="Mirdif"
              />
            </div>
            <div className="wt-benefit">
              <h3>The cabin cools down and the AC finally wins.</h3>
              <Review quote="My car feels so cool now and ac is chilling." author="Wilfred C." branch="MotorCity" />
            </div>
            <div className="wt-benefit">
              <h3>No lost day.</h3>
              <Review quote="Came back after an hour and they just finished." author="Jamie E." branch="MotorCity" />
            </div>
            <div className="wt-benefit">
              <h3>A clean finish, in one customer&apos;s words.</h3>
              <Review
                quote="every edge is perfectly aligned, with no bubbles, creases, or visible seams"
                author="Siju V."
                branch="Al Quoz"
              />
            </div>
            <div className="wt-benefit">
              <h3>It still looks right years later.</h3>
              <Review
                stars={4}
                quote="i put a window tint on my car since 2016, until now it looks new"
                author="Mohamed E."
                branch="Mirdif"
              />
            </div>
            <div className="wt-benefit">
              <h3>RTA-compliant film.</h3>
              <p style={{ marginTop: 8 }}>
                The UAE limit is 50% on the side and rear windows, and we&apos;ll tell you exactly where your film
                sits. Want darker? If you have permission for it, we can fit it. Your call.
              </p>
              <Review
                quote="He was able to give me options to suit and demo of heat rejection in real time, and within legal permissible options"
                author="Reji K."
                branch="MotorCity"
              />
            </div>
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <h2>
              <span className="wt-gold">When something isn&apos;t right,</span> here&apos;s what customers say
              happens next
            </h2>
            <p>After 50,000+ cars tinted, the odd job needs a second look. What counts is what happens when you come back.</p>
            <Review
              quote="the tint on one of the windows started peeling. I came back to them, and they replaced it with a new one under warranty without any problems."
              author="Azat M."
              branch="MotorCity"
            />
            <Review quote="replaced it twice until I got a good result" author="Charlie M." branch="MotorCity" />
            <Review
              quote="George had someone dedicated come to my house which is 30 mins drive away from the shop, pick up the car, have the full tint removed and replaced it with brand new tint in 2 hours."
              author="salem m."
              branch="Mirdif"
            />
          </div>
        </section>

        <section id="wt-tint-match">
          <div className="wt-wrap">
            <h2>
              Start with a <span className="wt-gold">free Tint Match:</span> the right premium film and shade for
              your car
            </h2>
            <p>
              You don&apos;t have to drive anywhere to find out what this costs. Send us your car model on WhatsApp
              and a real person sends back your Tint Match:
            </p>
            <div className="wt-card wt-hl">
              <ul className="wt-tick" style={{ margin: 0 }}>
                <li>The film we&apos;d put on your car, and why</li>
                <li>The shade that suits you, and where it sits against the 50% limit</li>
                <li style={{ paddingBottom: 0 }}>
                  <strong>Highest-quality, premium film only:</strong> 3M, Totalgard or Global USA
                </li>
              </ul>
            </div>
            <div className="wt-center">
              <CtaButton href={WA_TINT_MATCH} />
              <p className="wt-proofline">★ 660+ Google reviews · rated 4.7 to 4.9 · 50,000+ cars · 15+ years of experience</p>
            </div>
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <h2>
              <span className="wt-gold">Included free:</span> pickup and drop-off, and an inspection before any
              work
            </h2>
            <div className="wt-card">
              <p>
                <strong>Free pickup and drop-off.</strong> We collect the car and bring it back.
              </p>
              <figure className="wt-rv" style={{ marginBottom: 0 }}>
                <div className="wt-st">★★★★★</div>
                <blockquote>&quot;offer me pick-up &amp; drop-off service for my car as my schedule was tight&quot;</blockquote>
                <figcaption>
                  <b>Amina S.</b> · Al Quoz · Google review
                </figcaption>
              </figure>
            </div>
            <div className="wt-card">
              <p>
                <strong>Three branches at malls, with plenty to do while you wait.</strong> MotorCity is in the
                First Avenue Mall parking, Mirdif is in Uptown Mirdif Mall and Sharjah is in Central Mall. Al Quoz
                is in the industrial area, so the free pickup is handy there.
              </p>
              <figure className="wt-rv" style={{ marginBottom: 0 }}>
                <div className="wt-st">★★★★★</div>
                <blockquote>&quot;Went for a dinner and i got car back after tinting in just 60 mnts.&quot;</blockquote>
                <figcaption>
                  <b>SHAJI P.</b> · Sharjah · Google review
                </figcaption>
              </figure>
            </div>
            <div className="wt-card">
              <p style={{ margin: 0 }}>
                <strong>Free inspection. No hidden charges.</strong> We look over the car before any work starts.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <h2>
              The wrong tint <span className="wt-gold">costs you three times:</span> fit it, strip it, redo it
            </h2>
            <p className="wt-big">The cheapest tint in Dubai is the one you only buy once.</p>
            <p>
              Get it wrong and the real bill is the first job, the removal, the second job, and AED 1,500 on top if
              it was darker than the legal limit.
            </p>
            <Review
              quote="my tint is very clear from inside. I am enjoying my driving at the moment compare to the previous one which was very dark."
              author="Syamraj R."
              branch="MotorCity"
            />
          </div>
        </section>

        <section id="wt-prices">
          <div className="wt-wrap">
            <h2>
              The prices: 3M&nbsp;FX <span className="wt-gold">from AED&nbsp;570</span>, Totalgard Nano Ceramic{" "}
              <span className="wt-gold">from AED&nbsp;299</span>
            </h2>
            <div className="wt-prices">
              <div className="wt-price">
                <span className="wt-tag">3M</span>
                <h3>3M FX Series</h3>
                <div className="wt-amt wt-gold">
                  <small>From</small> AED 570
                </div>
                <p>Up to 5-year written warranty</p>
              </div>
              <div className="wt-price">
                <span className="wt-tag">Totalgard</span>
                <h3>Totalgard Nano Ceramic</h3>
                <div className="wt-amt wt-gold">
                  <small>From</small> AED 299
                </div>
                <p>Up to 15-year written warranty</p>
              </div>
            </div>
            <table>
              <caption>Full car: both sides plus rear</caption>
              <thead>
                <tr>
                  <th>Your car</th>
                  <th style={{ textAlign: "right" }}>Starting from</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Coupe</td>
                  <td>AED 300</td>
                </tr>
                <tr>
                  <td>Saloon</td>
                  <td>AED 350</td>
                </tr>
                <tr>
                  <td>4x4 / SUV</td>
                  <td>AED 400</td>
                </tr>
                <tr>
                  <td>Station wagon</td>
                  <td>AED 450</td>
                </tr>
              </tbody>
            </table>
            <Review
              quote="No need to negotiate prices, the prices are already very reasonable and well worth the quality"
              author="Bassil K."
              branch="Al Quoz"
            />
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <h2>
              Why today: the sun is back tomorrow, and <span className="wt-gold">the fine is AED&nbsp;1,500</span>
            </h2>
            <ul className="wt-tick">
              <li>Every day without proper film is another day in a car that&apos;s &quot;like oven&quot;.</li>
              <li>Tint over the limit without permission? The fine is AED 1,500, whoever installed it.</li>
              <li>If you can&apos;t see properly at night, tonight is another night of it.</li>
              <li>It&apos;s a same-day job. No reason to put it off to the weekend.</li>
            </ul>
          </div>
        </section>

        <section id="wt-promises">
          <div className="wt-wrap">
            <h2>
              <span className="wt-gold">Four promises:</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>RTA-compliant</span> film, written warranty, same-day finish,
              free pickup
            </h2>
            <div className="wt-promise">
              <span className="wt-n wt-gold">1</span>
              <p>
                <strong>RTA-compliant film, guaranteed.</strong> The UAE limit is 50%, and we&apos;ll always tell
                you where you stand.
              </p>
            </div>
            <div className="wt-promise">
              <span className="wt-n wt-gold">2</span>
              <p>
                <strong>A written warranty.</strong> Up to 5 years on 3M FX. Up to 15 years on Totalgard Nano
                Ceramic.
              </p>
            </div>
            <div className="wt-promise">
              <span className="wt-n wt-gold">3</span>
              <p>
                <strong>Same-day finish.</strong> Your car is not staying overnight.
              </p>
            </div>
            <div className="wt-promise">
              <span className="wt-n wt-gold">4</span>
              <p>
                <strong>Free pickup and drop-off.</strong> Can&apos;t get to us? We come and get it.
              </p>
            </div>
            <Review quote="The front windows were tinted in half an hour." author="Viktor B." branch="Al Quoz" />
          </div>
        </section>

        <section id="wt-branches">
          <div className="wt-wrap">
            <h2>
              Here&apos;s exactly what happens <span className="wt-gold">when you tap the button</span>
            </h2>
            <ol className="wt-how">
              <li>
                WhatsApp opens on our number: <strong>+971 56 726 9666</strong>.
              </li>
              <li>Tell us your car model and nearest branch. Old tint on the car? Mention it.</li>
              <li>We reply with your Tint Match: film, shade and price.</li>
              <li>Like it? Pick a time. Drive in, or we collect the car for free.</li>
              <li>At the branch, ask for the meter, the heat demo and the test piece.</li>
              <li>Same day, the car is back with your written warranty.</li>
            </ol>
            <p className="wt-punch">Don&apos;t like it? You owe us nothing.</p>
            <div className="wt-center">
              <CtaButton href={WA_TINT_MATCH} />
              <p className="wt-proofline">★ 660+ Google reviews · rated 4.7 to 4.9 · 50,000+ cars · 15+ years of experience</p>
            </div>
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <h2>
              <span className="wt-gold">Straight answers</span> to the 9 things that stop people booking
            </h2>

            <details open>
              <summary>Will you damage my car and then say it was already like that?</summary>
              <div className="wt-a">
                <p>
                  Judge us on our 660+ public Google reviews, the low ones too. And at any tint shop, ours
                  included: photograph your glass, rubbers and door trims before you hand over the keys.
                </p>
                <Review
                  quote="Handles the car with care and communicates everything clearly."
                  author="Shibin I."
                  branch="Mirdif"
                />
              </div>
            </details>

            <details>
              <summary>Will I be able to see at night?</summary>
              <div className="wt-a">
                <p>
                  Don&apos;t take our word for it. Ask for a test piece on your glass and look through it from the
                  driver&apos;s seat first.
                </p>
                <Review
                  quote="It's very clear from inside , I am enjoying my driving now"
                  author="Yugson M."
                  branch="Sharjah"
                />
              </div>
            </details>

            <details>
              <summary>What about bubbles and dust under the film?</summary>
              <div className="wt-a">
                <p>A little haze is normal while the film settles. A bubble, crease or speck that stays is not. Come back and show us.</p>
                <Review
                  quote="No bubbles, no peeling, and the edges are perfectly aligned."
                  author="nasir"
                  branch="MotorCity"
                />
              </div>
            </details>

            <details>
              <summary>Is the film genuine?</summary>
              <div className="wt-a">
                <p>Yes. We&apos;re an authorised UAE installer for 3M, Totalgard and Global USA. Ask to see your film on the meter.</p>
                <Review
                  quote="The 3M product installed has been excellent and genuine."
                  author="Aadel A."
                  branch="MotorCity"
                />
              </div>
            </details>

            <details>
              <summary>Will I get fined?</summary>
              <div className="wt-a">
                <p>
                  The UAE limit is 50% on the side and rear windows. Our film is RTA-compliant, and you can check
                  the reading on a meter. Going darker is your choice, but you need permission for it. If you have
                  it, we can fit it.
                </p>
                <Review quote="I chose 50% for my car" author="Emira" branch="Mirdif" />
              </div>
            </details>

            <details>
              <summary>Will it really be cooler, or is that just marketing?</summary>
              <div className="wt-a">
                <p>No film turns August into January. But you can feel the difference first: ask for the heat demo before you choose.</p>
                <Review
                  quote="helped us keep out some of this crazy dubai heat during the summer"
                  author="Sarah J."
                  branch="MotorCity"
                />
              </div>
            </details>

            <details>
              <summary>Will the warranty actually be honoured?</summary>
              <div className="wt-a">
                <p>It&apos;s in writing: up to 5 years on 3M FX, up to 15 on Totalgard Nano Ceramic.</p>
                <Review stars={4} quote="Trouble free claims and good prices." author="Vineeth A." branch="Mirdif" />
              </div>
            </details>

            <details>
              <summary>How long will I be stuck waiting?</summary>
              <div className="wt-a">
                <p>
                  It&apos;s finished the same day. MotorCity, Mirdif and Sharjah are at malls, so you can walk off
                  and come back. For Al Quoz, use the free pickup and drop-off.
                </p>
                <Review
                  quote="one can stroll around in the upper level shopping mall while the car is being worked on"
                  author="Sandra T."
                  branch="Sharjah"
                />
              </div>
            </details>

            <details>
              <summary>I know nothing about tint. Will I get talked into the expensive one?</summary>
              <div className="wt-a">
                <p>Your Tint Match tells you which film suits your car, and why. Ask as many questions as you like.</p>
                <Review
                  quote="clearly explained the different tint films and heat-rejection levels"
                  author="Shereef N."
                  branch="Sharjah"
                />
              </div>
            </details>
          </div>
        </section>

        <section>
          <div className="wt-wrap">
            <div className="wt-ps">
              <p>
                <strong className="wt-gold">P.S. The short version.</strong> Premium, RTA-compliant car tinting in
                Dubai and Sharjah from an authorised 3M, Totalgard and Global USA installer. 15+ years of
                experience, 50,000+ cars, 660+ Google reviews. From AED 299, done the same day, with a written
                warranty and free pickup.
              </p>
            </div>
            <div className="wt-ps">
              <p>
                <strong className="wt-gold">P.P.S. Doing nothing has a price too.</strong> The same oven every
                afternoon. The same squint at your mirrors every night. Send us your car model on WhatsApp and find
                out what your car needs.
              </p>
            </div>
            <div className="wt-center">
              <CtaButton href={WA_TINT_MATCH} />
              <p className="wt-proofline">★ 660+ Google reviews · rated 4.7 to 4.9 · 50,000+ cars · 15+ years of experience</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wt-wrap">
          <img src="/window-tinting-landing/logo.png" alt="Smart Auto UAE" width={132} height={101} />
          <p>MotorCity (First Avenue Mall) · Al Quoz · Mirdif (Uptown Mirdif Mall) · Sharjah (Central Mall)</p>
          <p>
            All branches open 11am to 9pm · <span style={{ whiteSpace: "nowrap" }}>WhatsApp +971 56 726 9666</span>
          </p>
          <p>© Smart Auto UAE</p>
        </div>
      </footer>

      <div className="wt-bar">
        <a href={WA_CONTACT}>
          <span className="wt-ic">
            <WaIcon size={22} />
          </span>
          <span className="wt-tx">Contact Us</span>
          <ArrowIcon />
        </a>
      </div>
    </div>
  );
}
