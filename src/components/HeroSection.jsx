import { motion } from "framer-motion";
import { colors, font } from "../constants";
import { Section, DotPattern, Container } from "./ui";
import { CodeIcon } from "./Icons";

export default function HeroSection() {
  return (
    <Section id="home">
      <Container style={{ paddingTop: 120, paddingBottom: 40 }}>
        {/* Two-column hero */}
        <div className="hero-grid">
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
              style={{ fontFamily: font, color: colors.white, fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 600, lineHeight: 1.35, marginBottom: 24 }}
            >
              Elias is a <span style={{ color: colors.accentLight }}>web designer</span> and{" "}
              <span style={{ color: colors.accentLight }}>front-end developer</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              style={{ fontFamily: font, color: colors.textMuted, fontSize: 16, marginBottom: 28, lineHeight: 1.6 }}
            >
              He crafts responsive websites where technologies meet creativity
            </motion.p>
            <motion.a href="#contacts"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
              style={{
                display: "inline-block", padding: "10px 16px", fontFamily: font, fontSize: 14, color: colors.white,
                border: `1px solid ${colors.accent}`, textDecoration: "none", background: "transparent",
                transition: "background 0.2s", alignSelf: "flex-start",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = `${colors.accent}33`)}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              Contact me !!
            </motion.a>
          </div>

          {/* Right — image area with decorations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
            style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "flex-end" }}
          >
            <div style={{ position: "relative", width: "100%", maxWidth: 400 }}>
              {/* Geometric logo shapes */}
              <div style={{ position: "absolute", top: 0, left: 0, zIndex: 2 }}>
                <svg width="84" height="84" viewBox="0 0 84 84">
                  <rect x="2" y="30" width="36" height="36" fill="none" stroke={colors.accentLight} strokeWidth="2" />
                  <rect x="20" y="12" width="36" height="36" fill="none" stroke={colors.accentLight} strokeWidth="2" opacity="0.5" />
                  <rect x="32" y="24" width="14" height="14" fill={colors.accentLight} opacity="0.3" />
                </svg>
              </div>

              {/* Dot grid decoration */}
              <div style={{ position: "absolute", top: 20, right: 0, zIndex: 2 }}>
                <DotPattern rows={5} cols={5} size={4} gap={10} color={colors.textMuted} />
              </div>

              {/* Person image */}
              <div style={{
                width: "100%", aspectRatio: "3/4", display: "flex", alignItems: "flex-end", justifyContent: "center",
                position: "relative", overflow: "hidden",
              }}>
                <img
                  src="/images/hero.png"
                  alt="Elias"
                  style={{
                    width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center",
                  }}
                />
              </div>

              {/* Currently working on badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "12px 16px", display: "flex", alignItems: "center", gap: 12,
                  background: colors.bgCard, border: `1px solid ${colors.border}`,
                }}
              >
                <div style={{ width: 16, height: 16, background: colors.accent, flexShrink: 0 }} />
                <span style={{ fontFamily: font, fontSize: 14, color: colors.textMuted }}>
                  Currently working on <b style={{ color: colors.white, fontWeight: 600 }}>Portfolio</b>
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Quote block — centered */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          style={{ marginTop: 80, maxWidth: 500, marginLeft: "auto", marginRight: "auto" }}
          className="hero-quote"
        >
          <div style={{ position: "relative", padding: "16px 24px", border: `1px solid ${colors.border}`, background: colors.bgCard }}>
            <span style={{ position: "absolute", top: -14, left: 12, fontSize: 28, fontFamily: font, color: colors.textMuted, lineHeight: 1 }}>&ldquo;</span>
            <p style={{ fontFamily: font, fontSize: 16, color: colors.text, textAlign: "center", margin: 0 }}>
              With great power comes great electricity bill
            </p>
            <span style={{ position: "absolute", bottom: -14, right: 12, fontSize: 28, fontFamily: font, color: colors.textMuted, lineHeight: 1 }}>&rdquo;</span>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
            <span style={{ padding: "8px 16px", fontFamily: font, fontSize: 14, color: colors.white, background: colors.bgCard, border: `1px solid ${colors.border}` }}>
              - Dr. Who
            </span>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}