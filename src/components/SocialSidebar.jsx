import { colors } from "../constants";
import { GithubIcon, DribbbleIcon, FigmaIcon } from "./Icons";

export default function SocialSidebar() {
  return (
    <div
      className="social-sidebar"
      style={{
        position: "fixed",
        left: 16,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div style={{ width: 1, height: 32, background: colors.textMuted }} />
      <a href="#" style={{ color: colors.textMuted, transition: "opacity 0.2s" }}>
        <GithubIcon size={20} color={colors.textMuted} />
      </a>
      <a href="#" style={{ color: colors.textMuted, transition: "opacity 0.2s" }}>
        <DribbbleIcon size={20} color={colors.textMuted} />
      </a>
      <a href="#" style={{ color: colors.textMuted, transition: "opacity 0.2s" }}>
        <FigmaIcon size={20} color={colors.textMuted} />
      </a>
    </div>
  );
}