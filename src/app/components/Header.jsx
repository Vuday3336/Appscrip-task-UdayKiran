"use client";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  return (
    <>
      {/* TOP STRIP */}
      <div className="top-strip">
        <p>Lorem ipsum dolor</p>
      </div>

      <header className="header">
        {/* MOBILE HEADER */}
        <div className="mobile-header">
          <div className="left">
            ☰
          </div>

          <div className="center-logo">LOGO</div>

          <div className="right">
            <span>🔍</span>
            <span onClick={() => router.push("/wishlist")}>♡</span>
            <span>🛍</span>
          </div>
        </div>

        {/* DESKTOP HEADER */}
        <div className="header-top desktop-only">
          <div className="left-icon">✦</div>
          <div className="center-logo">LOGO</div>
          <div className="right-icons">
            <span>🔍</span>
            <span onClick={() => router.push("/wishlist")}>♡</span>
            <span>🛍</span>
            <span>👤</span>
            <span>ENG ⌄</span>
          </div>
        </div>

        <div className="nav desktop-only">
          <p>SHOP</p>
          <p>SKILLS</p>
          <p>STORIES</p>
          <p>ABOUT</p>
          <p>CONTACT US</p>
        </div>
      </header>
    </>
  );
}