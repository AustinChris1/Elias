import { colors } from "../constants";
import { Logo } from "./ui";
import { GithubIcon, TelegramIcon, DiscordIcon } from "./Icons";

export default function Footer() {
  return (
    <footer style={{ padding: "32px 0", marginTop: 32, borderTop: `1px solid ${colors.border}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div className="footer-grid" style={{ marginBottom: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
              <Logo size={18} />
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 15, color: colors.white, fontWeight: 600 }}>Elias</span>
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: colors.textMuted, marginLeft: 8 }}>elias@elias-dev.ml</span>
            </div>
            <p style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: colors.textMuted, margin: 0 }}>
              Web designer and front-end developer
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontFamily: "'Fira Code', monospace", fontSize: 15, color: colors.white, fontWeight: 600, margin: "0 0 12px 0" }}>
              Media
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "flex-end" }}>
              <a href="#" style={{ color: colors.textMuted }}><GithubIcon size={20} color={colors.textMuted} /></a>
              <a href="#" style={{ color: colors.textMuted }}><TelegramIcon size={20} color={colors.textMuted} /></a>
              <a href="#" style={{ color: colors.textMuted }}><DiscordIcon size={20} color={colors.textMuted} /></a>
            </div>
          </div>
        </div>
        <p style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: colors.textMuted, textAlign: "center", margin: 0 }}>
          © Copyright 2026. Made by Elias
        </p>
      </div>
    </footer>
  );
}