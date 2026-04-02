import { motion } from "framer-motion";
import { colors, font } from "../constants";
import { Section, SectionTitle, DotPattern, Container } from "./ui";
import { ArrowRightIcon } from "./Icons";

const FUN_FACTS = [
  "I like winter more than summer",
  "I often bike with my friends",
  { jsx: <>I like <b style={{ color: colors.white }}>pizza</b> and <b style={{ color: colors.white }}>pasta</b></> },
  { jsx: <>I was in <b style={{ color: colors.white }}>Egypt</b>, <b style={{ color: colors.white }}>Poland</b> and <b style={{ color: colors.white }}>Turkey</b></> },
  { jsx: <>My favorite movie is <b style={{ color: colors.white }}>The Green Mile</b></> },
  "I am still in school",
  "I don't have any siblings",
];

export default function AboutSection() {
  return (
    <Section id="about-me" className="section-v-pad">
      <Container>
        <SectionTitle title="about-me" />

        <div className="about-grid" style={{ marginBottom: 80 }}>
          {/* Text */}
          <div>
            <p style={{ fontFamily: font, fontSize: 16, color: colors.textMuted, margin: "0 0 24px 0", lineHeight: 1.8 }}>
              Hello, i'm Elias!
            </p>
            <p style={{ fontFamily: font, fontSize: 14, color: colors.textMuted, lineHeight: 1.8, margin: "0 0 16px 0" }}>
              I'm a self-taught front-end developer based in Kyiv, Ukraine. I can develop responsive websites from scratch and raise them into modern user-friendly web experiences.
            </p>
            <p style={{ fontFamily: font, fontSize: 14, color: colors.textMuted, lineHeight: 1.8, margin: "0 0 28px 0" }}>
              Transforming my creativity and knowledge into a websites has been my passion for over a year. I have been helping various clients to establish their presence online. I always strive to learn about the newest technologies and frameworks.
            </p>
            <a href="#" style={{
              display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px",
              fontFamily: font, fontSize: 14, color: colors.white, border: `1px solid ${colors.accent}`,
              textDecoration: "none", transition: "background 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = `${colors.accent}33`)}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              Read more <ArrowRightIcon size={14} color={colors.white} />
            </a>
          </div>

          {/* Image area */}
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DotPattern rows={4} cols={5} size={4} gap={12} color={colors.textMuted} style={{ position: "absolute", top: 0, right: 0 }} />
            <div style={{
              width: "100%", maxWidth: 340, aspectRatio: "4/5", position: "relative", overflow: "hidden",
              background: colors.bgDark,
            }}>
              <img
                src="/images/about.png"
                alt="Elias portrait"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
              />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${colors.accent}, ${colors.accentLight})` }} />
            </div>
            <DotPattern rows={3} cols={4} size={4} gap={12} color={colors.accentLight} style={{ position: "absolute", bottom: 20, right: 0 }} />
          </div>
        </div>

        {/* Fun Facts */}
        <SectionTitle title="my-fun-facts" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, position: "relative" }}>
          {FUN_FACTS.map((fact, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              style={{ padding: "8px 16px", fontFamily: font, fontSize: 14, color: colors.textMuted, border: `1px solid ${colors.border}` }}
            >
              {typeof fact === "string" ? fact : fact.jsx}
            </motion.div>
          ))}
          <div className="dots-decoration-right">
            <DotPattern rows={4} cols={5} size={4} gap={10} color={colors.textMuted} />
          </div>
        </div>
      </Container>
    </Section>
  );
}