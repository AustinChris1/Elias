import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { colors, font } from "../constants";

export function DotPattern({ rows = 5, cols = 5, size = 4, gap = 10, color = colors.textMuted, className = "", style = {} }) {
  return (
    <svg width={cols * gap} height={rows * gap} className={className} style={{ opacity: 0.3, flexShrink: 0, ...style }}>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={c * gap + size / 2} cy={r * gap + size / 2} r={size / 2} fill={color} />
        ))
      )}
    </svg>
  );
}

export function Logo({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
      <rect x="2" y="14" width="16" height="16" fill={colors.white} />
      <rect x="6" y="18" width="8" height="8" fill={colors.bgDark} />
      <rect x="12" y="2" width="14" height="14" fill="none" stroke={colors.accentLight} strokeWidth="2" />
      <rect x="18" y="8" width="6" height="6" fill={colors.accentLight} opacity="0.5" />
    </svg>
  );
}

export function Section({ children, id, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref} id={id} className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

export function SectionTitle({ title, line = true }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
      <h2 style={{ fontFamily: font, color: colors.white, fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 600, whiteSpace: "nowrap", margin: 0 }}>
        <span style={{ color: colors.accentLight }}>#</span>{title}
      </h2>
      {line && <div style={{ flex: 1, height: 1, background: colors.accent, opacity: 0.5 }} />}
    </div>
  );
}

export function Container({ children, style = {} }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", ...style }}>
      {children}
    </div>
  );
}