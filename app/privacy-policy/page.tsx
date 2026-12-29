import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { ACTIVE_VENDORS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Four Leaf Comfort Solutions" },
  alternates: { canonical: "/privacy-policy" },
  description: "What information Four Leaf Comfort Solutions collects, how we use it, and your choices.",
};

const has = (vendor: string) => ACTIVE_VENDORS.includes(vendor);

// Each tool is described only when it is switched on in lib/site-config.js.
const tools = [
  has("ga4") && "Google Analytics, to see how visitors use our website.",
  has("google_ads") && "Google Ads, to measure which ads lead to quote requests.",
  has("google_call_forwarding") &&
    "Google forwarding numbers, to measure calls that come from our ads. Google may record the time, length and phone number of these calls.",
  has("meta_pixel") && "Meta Pixel (Facebook and Instagram), to measure our ads and show them to relevant audiences.",
  has("remarketing") && "Remarketing, which lets Google or Meta show our ads to people who have visited our website.",
].filter(Boolean) as string[];

const usesGoogleAds = has("google_ads") || has("remarketing");
const usesMeta = has("meta_pixel");

const link = "text-green-mid underline underline-offset-2 hover:text-green-dark";

export default function PrivacyPolicy() {
  return (
    <>
      <header className="bg-green-dark py-6">
        <div className="max-w-3xl mx-auto px-6">
          <a href="/" className="text-white font-semibold">Four Leaf Comfort Solutions</a>
        </div>
      </header>
      <main className="bg-cream">
        <article className="max-w-3xl mx-auto px-6 py-16 text-charcoal leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_li]:mb-2">
          <h1 className="font-serif text-4xl mb-2">Privacy Policy</h1>
          <p className="text-sm text-charcoal-light">Last updated: December 14, 2026</p>
          <p>
            Four Leaf Comfort Solutions (&ldquo;Four Leaf,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is a locally
            owned residential insulation company serving Summit, Stark, Medina and Portage counties in Ohio. This
            policy explains what information we collect through fourleafcomfortsolution.com and phone calls, and how
            we use it.
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li>
              <strong>Information you give us.</strong> When you request a quote, we collect your name, phone number,
              email address if you provide it, and anything you tell us about your home.
            </li>
            <li>
              <strong>Phone calls.</strong> If you call us, we may receive your phone number and the time and length of
              the call.
            </li>
            <li>
              <strong>How you found us.</strong> If you arrive from an ad or another website, we note the source, such
              as campaign tags or ad click IDs in the web address, the page you arrived on and the site that referred
              you. Your browser keeps this note for that visit, and it is added to your quote request if you send one.
            </li>
            {tools.length > 0 && (
              <li>
                <strong>Website activity.</strong> The tools listed below use cookies and similar technologies to
                collect pages viewed, how you arrived at the site, approximate location, device and browser type, and
                whether you completed a quote request or tapped our phone number.
              </li>
            )}
          </ul>

          <h2>Services we use</h2>
          <ul>
            <li>Formspree, to deliver quote requests to us.</li>
            <li>Vercel, to host this website. Its servers process technical details such as your IP address.</li>
            <li>Google Fonts, which supplies the site&rsquo;s lettering and receives your IP address when a page loads.</li>
            <li>Google Workspace (Gmail, Drive and Sheets), to receive and manage requests.</li>
            {tools.length > 0 && <li>Google Tag Manager, to manage the measurement tools on this site.</li>}
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          <p>These companies handle information under their own privacy policies.</p>

          <h2>How we use information</h2>
          <p>
            We use it to answer your request, schedule and provide estimates and services, improve our website and
            advertising, prevent spam and fraud, and meet legal obligations. We do not sell your personal information
            for money. We do not send marketing text messages without your separate consent.
          </p>

          <h2>Sharing</h2>
          <p>
            We share information with the services listed above, with contractors who help perform work you request,
            when the law requires it, or as part of a business transfer.
          </p>

          <h2>Your choices</h2>
          <ul>
            <li>You can block or delete cookies and site data in your browser settings.</li>
            {tools.length > 0 && (
              <li>
                If your browser sends a Global Privacy Control signal, our site&rsquo;s script does not load the
                measurement tools listed above.
              </li>
            )}
            {has("ga4") && (
              <li>
                Google Analytics opt-out: <a className={link} href="https://tools.google.com/dlpage/gaoptout">tools.google.com/dlpage/gaoptout</a>
              </li>
            )}
            {usesGoogleAds && (
              <li>
                Google ad settings: <a className={link} href="https://adssettings.google.com">adssettings.google.com</a>
              </li>
            )}
            {usesMeta && (
              <li>
                Meta ad preferences: <a className={link} href="https://www.facebook.com/adpreferences">facebook.com/adpreferences</a>
              </li>
            )}
            {(usesGoogleAds || usesMeta) && (
              <li>
                Industry opt-outs: <a className={link} href="https://optout.aboutads.info">optout.aboutads.info</a> and{" "}
                <a className={link} href="https://youradchoices.com">youradchoices.com</a>
              </li>
            )}
            <li>To see, correct or delete information you gave us, contact us below.</li>
          </ul>

          <h2>Keeping information</h2>
          <p>
            We keep quote requests and customer records as long as needed to serve you and to meet business and tax
            requirements. We use reasonable safeguards, but no internet transmission is completely secure.
          </p>

          <h2>Children</h2>
          <p>Our site is for adults and is not directed to children under 13.</p>

          <h2>Changes and contact</h2>
          <p>We will post any changes here with a new date.</p>
          <p data-loc="privacy_policy">
            Four Leaf Comfort Solutions (mailing address, not open to visitors), 3490 Ridgewood Rd, Suite G, Fairlawn, OH 44333
            <br />
            <a className={link} href="tel:3307528971">(330) 752-8971</a>
            <br />
            <a className={link} href="mailto:marketing@fourleafcomfortsolution.com">marketing@fourleafcomfortsolution.com</a>
          </p>
        </article>
      </main>
      <Footer home="/" />
    </>
  );
}
