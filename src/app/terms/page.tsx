
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions | AIToolsHatch",
  description:
    "Read the AIToolsHatch Terms and Conditions covering website usage, AI tool listings, external links, affiliate relationships and disclaimers.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f8f5ff] to-white">
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <Link
          href="/"
          className="text-sm font-semibold text-violet-700 hover:text-violet-900"
        >
          ← Back to AIToolsHatch
        </Link>

        <div className="mt-8 rounded-3xl border border-violet-100 bg-white p-6 shadow-sm sm:p-10">
          <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-bold text-violet-800">
            LEGAL INFORMATION
          </span>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#171329] sm:text-4xl">
            Terms and Conditions
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Last updated: December 11, 2026
          </p>

          <p className="mt-7 leading-7 text-gray-600">
            Welcome to AIToolsHatch. By accessing or using
            https://aitoolshatch.online, you agree to these Terms and
            Conditions. If you do not agree with these terms, please
            discontinue using the website.
          </p>

          <div className="mt-10 space-y-9 text-sm leading-7 text-gray-600">
            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                1. About AIToolsHatch
              </h2>
              <p className="mt-3">
                AIToolsHatch is an online directory that helps visitors
                discover AI tools, software, websites and services across
                different categories.
              </p>
              <p className="mt-3">
                We provide information and links to third-party tools.
                We do not own, operate or control most of the products
                listed in our directory.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                2. Acceptable Use
              </h2>
              <p className="mt-3">
                By using this website, you agree not to:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Use the website for unlawful purposes.</li>
                <li>Attempt to disrupt or damage website functionality.</li>
                <li>Attempt unauthorized access to our systems.</li>
                <li>Copy, scrape or reproduce website content in a way that violates applicable laws or third-party rights.</li>
                <li>Misuse the website or interfere with other visitors.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                3. AI Tool Listings and Information
              </h2>
              <p className="mt-3">
                We aim to provide useful descriptions, categories,
                website links and pricing classifications for listed
                AI tools.
              </p>
              <p className="mt-3">
                However, features, subscription plans, free trials,
                pricing, availability and product details may change
                without notice. We do not guarantee that every listing
                is complete, current or error-free.
              </p>
              <p className="mt-3">
                Please verify important information directly with
                the official provider before making a purchase or
                subscribing to a service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                4. Third-Party Websites and Services
              </h2>
              <p className="mt-3">
                Our website contains links to external AI tools,
                applications and third-party websites.
              </p>
              <p className="mt-3">
                These external services operate independently and
                are governed by their own terms, policies and
                conditions. We are not responsible for their content,
                services, security, availability, pricing or business
                practices.
              </p>
              <p className="mt-3">
                Accessing or purchasing third-party services is
                entirely at your own discretion.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                5. Affiliate Disclosure
              </h2>
              <p className="mt-3">
                Some links on AIToolsHatch may be affiliate links.
                We may earn a commission when visitors purchase
                products or subscribe to services through eligible
                links.
              </p>
              <p className="mt-3">
                Affiliate relationships do not guarantee that a
                product is suitable for your needs. You should
                independently evaluate each service before purchasing.
              </p>
              <p className="mt-3">
                Affiliate commissions do not necessarily increase
                the price you pay.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                6. Intellectual Property
              </h2>
              <p className="mt-3">
                Unless otherwise stated, the original website design,
                branding, written descriptions and other original
                materials published by AIToolsHatch belong to their
                respective owners and are protected by applicable
                intellectual property laws.
              </p>
              <p className="mt-3">
                Third-party names, trademarks, logos and product
                images belong to their respective owners. Their
                appearance in our directory does not imply ownership,
                sponsorship or endorsement.
              </p>
              <p className="mt-3">
                You may not reproduce or redistribute our original
                website content for commercial purposes without
                appropriate permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                7. No Professional Advice
              </h2>
              <p className="mt-3">
                Information on AIToolsHatch is provided for general
                informational and discovery purposes only.
              </p>
              <p className="mt-3">
                Our listings and descriptions do not constitute
                professional, financial, legal, medical or other
                specialized advice. You are responsible for evaluating
                whether a particular AI tool is appropriate for your
                requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                8. Advertising
              </h2>
              <p className="mt-3">
                AIToolsHatch may display advertisements from third-party
                advertising providers. The presence of an advertisement
                does not necessarily mean that we endorse the advertised
                product or service.
              </p>
              <p className="mt-3">
                Interactions with advertisers and purchases made through
                advertisements are between you and the relevant provider.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                9. Limitation of Liability
              </h2>
              <p className="mt-3">
                To the extent permitted by applicable law, AIToolsHatch
                and its operators shall not be liable for indirect,
                incidental, special or consequential damages arising
                from your use of the website or reliance on information
                published here.
              </p>
              <p className="mt-3">
                We do not guarantee uninterrupted website availability
                or the accuracy, reliability and suitability of
                third-party services.
              </p>
              <p className="mt-3">
                Nothing in these terms excludes liability that cannot
                legally be excluded under applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                10. Website Availability
              </h2>
              <p className="mt-3">
                We may modify, suspend, update or discontinue any part
                of AIToolsHatch at any time, including directory
                listings and website features.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                11. Privacy
              </h2>
              <p className="mt-3">
                Your use of AIToolsHatch is also subject to our Privacy
                Policy, which explains how information may be handled.
              </p>
              <Link
                href="/privacy-policy"
                className="mt-2 inline-flex font-bold text-violet-700 hover:text-violet-900"
              >
                Read our Privacy Policy →
              </Link>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                12. Changes to These Terms
              </h2>
              <p className="mt-3">
                We reserve the right to update these Terms and Conditions
                when necessary. Updated terms will be published on
                this page with a revised date.
              </p>
                Continued use of the website after changes are
                published constitutes acceptance to the extent
                permitted by applicable law.
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#171329]">
                13. Governing Law
              </h2>
              <p className="mt-3">
                These terms are subject to the applicable laws of India,
                without prejudice to any mandatory consumer protection
                rights or other legal rights that may apply to visitors
                in their respective jurisdictions.
              </p>
            </section>

            <section className="rounded-2xl bg-violet-50 p-5">
              <h2 className="text-xl font-bold text-[#171329]">
                14. Contact Us
              </h2>
              <p className="mt-3">
                If you have questions about these Terms and Conditions,
                please contact us:
              </p>
              <p className="mt-3 font-semibold text-violet-800">
                Email: kgfarun2002@gmail.com
              </p>
              <a
                href="kgfarun2002@gmail.com"
                className="mt-3 inline-flex font-bold text-violet-700 hover:text-violet-900"
              >
                Contact AIToolsHatch →
              </a>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
