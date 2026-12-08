import type { Metadata } from "next";
import { pageSocialMetadata } from "@/lib/metadata";

const TITLE = "Terms & Conditions";
const DESCRIPTION =
  "The terms and conditions governing use of Padlok's escrow service, including fees, disputes, prohibited items, and account termination.";
const PATH = "/terms";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...pageSocialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

export default function TermsPage() {
  return (
    <article className="legal-page">
      <h1>Terms &amp; Conditions</h1>
      <p className="updated">
        Last updated: 6 December 2026
        <br />
        Effective: 1 September 2025
      </p>

      <p>
        These Terms &amp; Conditions govern your use of Padlok, a
        peer-to-peer escrow app for buying and selling in Ghana, provided by
        PADLOCK TECHNOLOGIES LTD. By creating an account or using Padlok, you
        agree to these terms.
      </p>

      <h2 id="escrow">Escrow</h2>
      <p>
        A buyer&rsquo;s payment is held in escrow until the item is delivered
        and the buyer confirms receipt. Funds are then released to the seller
        after confirmation and applicable security checks. If there is a
        problem with the item, the buyer should raise a dispute in the app
        before confirming receipt, and the funds stay frozen while it is
        reviewed. Once funds are released, the buyer cannot recall them.
      </p>

      <h2>Fees</h2>
      <p>
        A platform fee applies to escrow transactions. Deposit and
        withdrawal fees depend on the payment method and are shown before
        you confirm any transaction.
      </p>

      <h2>Disputes</h2>
      <p>
        Either party may raise a dispute in the app before funds are
        released if an item is not delivered as described. Resolution
        timelines depend on the buyer and seller&rsquo;s verification tier,
        and Padlok may request evidence from either party before releasing
        or refunding escrowed funds.
      </p>

      <h2>Prohibited Items</h2>
      <p>
        Illegal goods, firearms, and counterfeit items are prohibited on
        Padlok. Listing or attempting to transact in prohibited items may
        result in immediate suspension of your account.
      </p>

      <h2>Account Termination</h2>
      <p>
        Padlok may suspend or terminate accounts involved in fraud,
        chargebacks, or other abuse of the platform. Where possible,
        undisputed escrowed funds belonging to the affected user will be
        returned.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may update these terms as Padlok evolves. Continued use of the
        app after an update constitutes acceptance of the revised terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href="mailto:info@padlokit.com">info@padlokit.com</a>.
      </p>
    </article>
  );
}
