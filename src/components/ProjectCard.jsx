import { motion } from "framer-motion";
import { colors } from "../constants";
import { CodeIcon, ChevronRightIcon } from "./Icons";

export default function ProjectCard({ title, description, techs, image, links, variant = "large" }) {
  const isLarge = variant === "large";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      style={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        border: `1px solid ${colors.border}`,
        background: colors.bgDark,
        height: "100%",
      }}
    >
      {isLarge && (
        <div style={{
          width: "100%",
          height: 160,
          overflow: "hidden",
          background: image?.bg || colors.bgCard,
          flexShrink: 0,
        }}>
          {image?.src ? (
            <img
              src={image.src}
              alt={title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
                display: "block",
              }}
            />
          ) : (
            <div style={{
              width: "100%", height: "100%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 20, color: colors.white, fontWeight: 700 }}>
                {image?.text || title}
              </span>
            </div>
          )}
        </div>
      )}

      <div style={{
        padding: "8px 12px",
        borderBottom: isLarge ? `1px solid ${colors.border}` : "none",
        borderTop: !isLarge ? `1px solid ${colors.border}` : "none",
      }}>
        <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 12, color: colors.textMuted }}>
          {techs}
        </span>
      </div>

      <div style={{ padding: 12, flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{ fontFamily: "'Fira Code', monospace", fontSize: 18, color: colors.white, fontWeight: 600, margin: "0 0 8px 0" }}>
          {title}
        </h3>
        <p style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: colors.textMuted, margin: "0 0 12px 0", flex: 1 }}>
          {description}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {links?.map((link, i) => (
            <a
              key={i}
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                color: colors.white,
                border: `1px solid ${link.primary ? colors.accent : colors.textMuted}`,
                background: link.primary ? `${colors.accent}22` : "transparent",
                textDecoration: "none",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = `${colors.accent}44`)}
              onMouseLeave={(e) => (e.currentTarget.style.background = link.primary ? `${colors.accent}22` : "transparent")}
            >

              {link.label}
              {link.icon === "code" ? <CodeIcon size={12} color={colors.white} /> : <ChevronRightIcon size={12} color={colors.white} />}
            </a>
          ))}
        </div>
      </div>

    </motion.div>
  );
}