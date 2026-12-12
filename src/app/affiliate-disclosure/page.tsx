
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "Read the AIToolsHatch affiliate disclosure to understand how affiliate links, referrals and commissions may support our AI tools directory.",
  alternates: {
    canonical: "/affiliate-disclosure",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <div className="mb-10">
          <span className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            Transparency & Trust
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Affiliate Disclosure
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Last updated: December 12, 2026
          </p>
        </div>

        <div className="space-y-9 text-base leading-8 text-gray-600">
          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              1. Introduction
            </h2>
            <p>
              Welcome to AIToolsHatch (https://aitoolshatch.online).
              We aim to help visitors discover and explore artificial
              intelligence tools, software and online services across
              different categories.
            </p>
            <p className="mt-3">
              This Affiliate Disclosure explains how AIToolsHatch may
              earn commissions through certain links on our website.
              We believe in transparency and want visitors to understand
              how our website may generate revenue.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              2. What Are Affiliate Links?
            </h2>
            <p>
              Some links on AIToolsHatch may be affiliate links.
              This means that if you click an eligible link and
              subsequently purchase a product, subscribe to a service
              or complete another qualifying action, we may receive
              a commission from the service provider.
            </p>
            <p className="mt-3">
              The commission is generally paid by the provider and
              does not increase the price you pay.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              3. Not Every Link Is an Affiliate Link
            </h2>
            <p>
              AIToolsHatch lists AI tools from different companies
              and providers. Not every listing or external link on
              our website is an affiliate link.
            </p>
            <p className="mt-3">
              We may use standard links to help visitors access
              the official websites of AI tools. Where a link is
              an affiliate link, we aim to provide a clear disclosure
              near the relevant link or recommendation.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              4. How Affiliate Commissions Support Us
            </h2>
            <p>
              Commissions earned through eligible affiliate links
              may help support the operation, maintenance and
              development of AIToolsHatch.
            </p>
            <p className="mt-3">
              This may include website hosting, maintenance,
              research, content improvements and the addition
              of new AI tool listings.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              5. Our Commitment to Transparency
            </h2>
            <p>
              We aim to provide useful and accurate information
              about the AI tools listed on our website.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                Affiliate relationships do not guarantee that
                a tool will be listed or recommended.
              </li>
              <li>
                We do not claim that every listed tool is the
                best option for every visitor.
              </li>
              <li>
                Tool features, availability and pricing are
                determined by their respective providers.
              </li>
              <li>
                Visitors should review the official provider's
                website before making a purchase or subscription.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              6. Third-Party Websites and Services
            </h2>
            <p>
              When you click a link on AIToolsHatch, you may be
              redirected to an external website. Those websites
              operate independently and have their own terms,
              privacy policies, pricing and business practices.
            </p>
            <p className="mt-3">
              AIToolsHatch is not responsible for the content,
              products, services or policies of third-party websites.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              7. Advertising
            </h2>
            <p>
              AIToolsHatch may display advertisements from
              third-party advertising providers. These advertisements
              may generate revenue when visitors view or interact
              with them.
            </p>
            <p className="mt-3">
              Advertising revenue is separate from affiliate
              commissions. Advertisements may be subject to
              the policies of the respective advertising providers.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              8. No Additional Cost to You
            </h2>
            <p>
              In most affiliate arrangements, using an affiliate
              link does not add any extra cost to your purchase.
              The price and terms are determined by the third-party
              provider.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              9. Changes to This Disclosure
            </h2>
            <p>
              We may update this Affiliate Disclosure from time
              to time to reflect changes in our website, affiliate
              relationships or applicable requirements.
            </p>
              <p className="mt-3">
              Any updates will be published on this page with
              a revised last-updated date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              10. Contact Us
            </h2>
            <p>
              If you have questions about this Affiliate Disclosure,
              please contact us:
            </p>
            <p className="mt-3">
              Website:{" "}
              <a
                href="https://aitoolshatch.online"
                className="font-semibold text-purple-700 hover:underline"
              >
                aitoolshatch.online
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:kgfarun2002@gmail.com"
                className="font-semibold text-purple-700 hover:underline"
              >
                kgfarun2002@gmail.com
              </a>
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-7">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-md transition hover:opacity-90"
          >
            ← Back to AIToolsHatch
          </Link>
        </div>
      </section>
    </main>
  );
}
