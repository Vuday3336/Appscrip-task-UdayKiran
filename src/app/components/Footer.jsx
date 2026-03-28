"use client";
import { useState } from "react";

export default function Footer() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => {
    setOpen(open === i ? null : i);
  };

  return (
    <footer className="footer">
      {/* TOP */}
      <div className="footer-top">
        {/* LEFT */}
        <div className="footer-left">
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from mettà muse.</p>

          <div className="subscribe">
            <input placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <h4>CONTACT US</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h4 className="mt">CURRENCY</h4>
          <div className="currency">
            <span>🇺🇸</span> USD
          </div>

          <p className="currency-note">
            Transactions will be completed in Euros and a currency reference is available on hover.
          </p>
        </div>
      </div>

      <div className="divider"></div>

      {/* DESKTOP */}
      <div className="footer-bottom desktop-only">
        <div className="footer-col">
          <h4>metta muse</h4>
          <p>About Us</p>
          <p>Stories</p>
          <p>Artisans</p>
          <p>Boutiques</p>
          <p>Contact Us</p>
          <p>EU Compliances Docs</p>
        </div>

        <div className="footer-col">
          <h4>QUICK LINKS</h4>
          <p>Orders & Shipping</p>
          <p>Join/Login as a Seller</p>
          <p>Payment & Pricing</p>
          <p>Return & Refunds</p>
          <p>FAQs</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
        </div>

        <div className="footer-col">
          <h4>FOLLOW US</h4>
          <div className="socials">
            <span>📷</span>
            <span>in</span>
          </div>

          <h4 className="mt">metta muse ACCEPTS</h4>
          <div className="payment-icons">
            <span>GPay</span>
            <span>Mastercard</span>
            <span>PayPal</span>
            <span>Amex</span>
            <span>ApplePay</span>
          </div>
        </div>
      </div>

      {/* MOBILE */}
      <div className="mobile-footer">
        {[
          {
            title: "metta muse",
            items: ["About Us", "Stories", "Artisans", "Boutiques"],
          },
          {
            title: "QUICK LINKS",
            items: ["Orders & Shipping", "Login", "FAQs"],
          },
          {
            title: "FOLLOW US",
            items: ["Instagram", "LinkedIn"],
          },
        ].map((section, i) => (
          <div key={i} className="accordion">
            <div className="accordion-header" onClick={() => toggle(i)}>
              {section.title}
              <span>{open === i ? "▲" : "▼"}</span>
            </div>

            {open === i && (
              <div className="accordion-content">
                {section.items.map((item, idx) => (
                  <p key={idx}>{item}</p>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mobile-payments">
          <p>metta muse ACCEPTS</p>
          <div className="payment-icons">
            <span>GPay</span>
            <span>Mastercard</span>
            <span>PayPal</span>
            <span>Amex</span>
            <span>ApplePay</span>
          </div>
        </div>
      </div>

      <p className="copyright">
        Copyright © 2023 mettamuse. All rights reserved.
      </p>
    </footer>
  );
}