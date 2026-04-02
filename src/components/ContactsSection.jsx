import { useState } from "react";
import { motion } from "framer-motion";
import { colors } from "../constants";
import { Section, SectionTitle } from "./ui";
import { DiscordIcon, MailIcon, CreditCardIcon, BitcoinIcon } from "./Icons";

const inputBase = {
  fontFamily: "'Fira Code', monospace",
  fontSize: 14,
  color: colors.white,
  background: "transparent",
  border: `1px solid ${colors.border}`,
  outline: "none",
  padding: "10px 14px",
  width: "100%",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
};

function handleFocus(e) { e.target.style.borderColor = colors.accentLight; }
function handleBlur(e) { e.target.style.borderColor = colors.border; }

export default function ContactsSection() {
  const [form, setForm] = useState({ name: "", email: "", title: "", message: "" });
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <Section id="contacts" className="section-padding">
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <SectionTitle title="contacts" />

        <div className="contacts-grid">
          {/* Left */}
          <div>
            <p style={{ fontFamily: "'Fira Code', monospace", fontSize: 14, color: colors.textMuted, lineHeight: 1.8, margin: "0 0 32px 0" }}>
              I'm interested in freelance opportunities. However, if you have other request or question, don't hesitate to contact me
            </p>
            <div style={{ display: "inline-block", padding: 20, border: `1px solid ${colors.border}` }}>
              <h4 style={{ fontFamily: "'Fira Code', monospace", fontSize: 15, color: colors.white, fontWeight: 600, margin: "0 0 16px 0" }}>
                Message me here
              </h4>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <DiscordIcon size={16} color={colors.textMuted} />
                <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: colors.textMuted }}>!Elias#3519</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MailIcon size={16} color={colors.textMuted} />
                <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: colors.textMuted }}>elias@elias.me</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <div className="form-row" style={{ marginBottom: 16 }}>
              <input placeholder="Name" value={form.name} onChange={set("name")} style={inputBase} onFocus={handleFocus} onBlur={handleBlur} />
              <input placeholder="Email" value={form.email} onChange={set("email")} style={inputBase} onFocus={handleFocus} onBlur={handleBlur} />
            </div>
            <input placeholder="Title" value={form.title} onChange={set("title")} style={{ ...inputBase, marginBottom: 16 }} onFocus={handleFocus} onBlur={handleBlur} />
            <textarea placeholder="Message" rows={6} value={form.message} onChange={set("message")} style={{ ...inputBase, resize: "vertical", marginBottom: 16 }} onFocus={handleFocus} onBlur={handleBlur} />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: "10px 20px",
                fontFamily: "'Fira Code', monospace",
                fontSize: 14,
                color: colors.white,
                background: "transparent",
                border: `1px solid ${colors.accent}`,
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = `${colors.accent}33`)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              Send
            </motion.button>
          </div>
        </div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginTop: 48, display: "inline-block", padding: 20, border: `1px solid ${colors.border}`, background: colors.bgCard }}
        >
          <h4 style={{ fontFamily: "'Fira Code', monospace", fontSize: 15, color: colors.white, fontWeight: 600, margin: "0 0 16px 0" }}>
            Support me here
          </h4>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <CreditCardIcon size={16} color={colors.textMuted} />
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: colors.textMuted }}>4149500120690030</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BitcoinIcon size={16} color={colors.textMuted} />
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: colors.textMuted, wordBreak: "break-all" }}>3E8ociqZa9mZUSwGdSmAEMAoAxBK3FNDcd</span>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}