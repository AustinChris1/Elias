import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { colors } from "../constants";
import { Logo } from "./ui";
import { GithubIcon, DribbbleIcon, FigmaIcon, ChevronDownIcon, MenuIcon, XIcon } from "./Icons";

const NAV_ITEMS = [
  { label: "home", href: "#home" },
  { label: "works", href: "#works" },
  { label: "about-me", href: "#about-me" },
  { label: "contacts", href: "#contacts" },
];

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "all 0.3s",
          background: scrolled ? `${colors.bgDark}ee` : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? `1px solid ${colors.border}` : "1px solid transparent",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 24px",
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a href="#home" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <Logo size={20} />
            <span style={{ fontFamily: "'Fira Code', monospace", color: colors.white, fontWeight: 700, fontSize: 16 }}>
              Elias
            </span>
          </a>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 24 }} className="desktop-nav">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                style={{
                  fontFamily: "'Fira Code', monospace",
                  fontSize: 14,
                  color: activeSection === item.label ? colors.white : colors.textMuted,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = colors.white)}
                onMouseLeave={(e) => (e.currentTarget.style.color = activeSection === item.label ? colors.white : colors.textMuted)}
              >
                <span style={{ color: colors.accentLight }}>#</span>{item.label}
              </a>
            ))}
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 14, color: colors.textMuted, display: "flex", alignItems: "center", gap: 2, cursor: "pointer" }}>
              EN <ChevronDownIcon size={14} color={colors.textMuted} />
            </span>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(true)}
            style={{ color: colors.white, background: "none", border: "none", cursor: "pointer", padding: 4, display: "none" }}
          >
            <MenuIcon size={24} color={colors.white} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 100,
              display: "flex",
              flexDirection: "column",
              padding: 24,
              background: colors.bgDark,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 48 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Logo size={20} />
                <span style={{ fontFamily: "'Fira Code', monospace", color: colors.white, fontWeight: 700, fontSize: 16 }}>Elias</span>
              </div>
              <button onClick={() => setMenuOpen(false)} style={{ color: colors.white, background: "none", border: "none", cursor: "pointer" }}>
                <XIcon size={24} color={colors.white} />
              </button>
            </div>

            <nav style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: 28,
                    color: colors.white,
                    textDecoration: "none",
                  }}
                >
                  <span style={{ color: colors.accentLight }}>#</span>{item.label}
                </motion.a>
              ))}
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 20, color: colors.textMuted, display: "flex", alignItems: "center", gap: 4 }}>
                EN <ChevronDownIcon size={16} color={colors.textMuted} />
              </span>
            </nav>

            <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
              <GithubIcon size={28} color={colors.textMuted} />
              <DribbbleIcon size={28} color={colors.textMuted} />
              <FigmaIcon size={28} color={colors.textMuted} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}