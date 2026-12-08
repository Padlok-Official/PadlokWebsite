import Image from "next/image";
import Link from "next/link";
import { SOCIAL } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <Image src="/icons/icon-48.png" alt="" width={30} height={30} />
              <span>Padlok</span>
            </div>
            <p>
              Escrow for buying and selling in Ghana. Payment is held until
              delivery is confirmed.
            </p>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li>
                <Link href="/#how-it-works">How it works</Link>
              </li>
              <li>
                <Link href="/how-escrow-works">How escrow works</Link>
              </li>
              <li>
                <Link href="/#features">Features</Link>
              </li>
              <li>
                <Link href="/#security">Security</Link>
              </li>
              <li>
                <Link href="/#download">Download</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <Link href="/#faq">FAQ</Link>
              </li>
              <li>
                <Link href="/fees">Fees</Link>
              </li>
              <li>
                <Link href="/contact">Contact &amp; Support</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li>
                <Link href="/policy-and-privacy">Privacy policy</Link>
              </li>
              <li>
                <Link href="/user-privacy-choices">Your privacy choices</Link>
              </li>
              <li>
                <Link href="/terms">Terms of service</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} PADLOCK TECHNOLOGIES LTD. All rights reserved.
          </span>
          <div className="footer-socials">
            <a href={SOCIAL.twitter} target="_blank" rel="noopener noreferrer">
              Twitter / X
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
