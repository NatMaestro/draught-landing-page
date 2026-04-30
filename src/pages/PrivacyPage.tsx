export function PrivacyPage() {
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-16">
        <h1 className="font-display text-4xl text-ink">Privacy policy</h1>
        <p className="mt-2 text-sm text-ink/50">Last updated: April 30, 2026</p>

        <div className="mt-10 space-y-8 text-ink/80">
          <section>
            <h2 className="text-lg font-semibold text-ink">Overview</h2>
            <p className="mt-3 text-sm leading-relaxed">
              This policy explains how Draught (“we”, “us”) handles information
              when you use our marketing site and when you follow links to the
              playable game. We collect only what we need to run the service,
              protect it, and — where you opt in — show ads on blog pages.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">What we collect</h2>
            <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed">
              <li>
                Technical data such as IP address, device type, and browser
                version (typical server logs and analytics, if enabled).
              </li>
              <li>
                Account or gameplay data when you use the game product — governed
                by that product’s notices and settings.
              </li>
              <li>
                Cookie / local storage data where required for preferences,
                sessions, or advertising partners (see AdSense below).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">
              Advertising (Google AdSense)
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              Blog pages may display ads served by Google AdSense. Google may use
              cookies or similar technologies to serve personalized or
              non-personalized ads depending on your region and consent choices.
              You can learn how Google uses data at{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                className="text-coral underline hover:text-coral/80"
                target="_blank"
                rel="noreferrer"
              >
                Google’s Advertising Policies
              </a>
              . Where required, we surface consent tools before enabling
              personalized ads.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">
              Legal bases & retention
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              We process data to perform our contract with you (provide the
              game), for legitimate interests (security, measurement,
              improvements), or with consent (certain cookies/ads). We retain
              logs and account records only as long as needed for those purposes
              or as law requires.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">Your choices</h2>
            <p className="mt-3 text-sm leading-relaxed">
              Depending on region, you may request access, correction, export, or
              deletion of personal data. Contact us using the details we publish
              on the live site footer when available.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">Children</h2>
            <p className="mt-3 text-sm leading-relaxed">
              Draught isn’t aimed at children under the age requiring parental
              consent in your jurisdiction. If you believe we collected data from
              a child improperly, contact us for prompt removal where applicable.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">Updates</h2>
            <p className="mt-3 text-sm leading-relaxed">
              We may update this policy occasionally. Changes will show a new
              “Last updated” date above.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
