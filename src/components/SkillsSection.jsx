import { motion } from "framer-motion";
import { colors, font } from "../constants";
import { Section, SectionTitle, DotPattern, Container } from "./ui";

const SKILLS = [
  { title: "Languages", items: ["TypeScript", "Lua", "Python", "JavaScript"] },
  { title: "Other", items: ["HTML", "CSS", "EJS", "SCSS", "REST", "Jinja"] },
  { title: "Tools", items: ["VSCode", "Neovim", "Linux", "Figma", "XFCE", "Arch", "Git", "Font Awesome", "KDE", "fish"] },
  { title: "Databases", items: ["SQLite", "PostgreSQL", "Mongo"] },
  { title: "Frameworks", items: ["React", "Vue", "Disnake", "Discord.js", "Flask", "Express.js"] },
];

export default function SkillsSection() {
  return (
    <Section id="skills" className="section-v-pad">
      <style>{`
        .skills-outer {
          display: flex;
          align-items: flex-start;
          gap: 24px;
          position: relative;
        }

        .skills-deco-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding-top: 4px;
          flex-shrink: 0;
        }

        .skills-deco-right {
          padding-top: 4px;
          flex-shrink: 0;
        }

        .skills-table {
          flex: 1;
          min-width: 0;
          border: 1px solid ${colors.border};
          display: flex;
          flex-direction: column;
        }

        .skills-row {
          display: flex;
          width: 100%;
        }

        .skills-row-header {
          border-bottom: 1px solid ${colors.border};
        }

        .skills-cell {
          flex: 1;
          min-width: 0;
          padding: 10px 16px;
        }

        .skills-cell:not(:last-child) {
          border-right: 1px solid ${colors.border};
        }

        /* Tablet: stack into 2-3 cols using a grid trick */
        @media (max-width: 900px) {
          .skills-deco-col,
          .skills-deco-right {
            display: none;
          }

          .skills-table {
            border: none;
            display: grid;
            grid-template-columns: 1fr;
          }

          .skills-row {
            display: contents;
          }

          .skills-cell-wrapper {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            border: 1px solid ${colors.border};
            gap: 0;
          }

          .skills-cell {
            border: none;
            border-right: 1px solid ${colors.border};
            border-bottom: 1px solid ${colors.border};
          }

          .skills-cell:last-child {
            border-right: none;
          }
        }

        @media (max-width: 540px) {
          .skills-cell-wrapper {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 360px) {
          .skills-cell-wrapper {
            grid-template-columns: 1fr;
          }
          .skills-cell {
            border-right: none;
          }
        }
      `}</style>

      <Container>
        <SectionTitle title="skills" />

        <div className="skills-outer">
          {/* Left decorative column */}
          <div className="skills-deco-col">
            <DotPattern rows={4} cols={5} size={4} gap={12} color={colors.textMuted} />
            <DotPattern rows={4} cols={5} size={4} gap={12} color={colors.textMuted} />
            <svg width="64" height="64" viewBox="0 0 64 64" style={{ display: "block" }}>
              <rect x="2" y="18" width="26" height="26" fill="none" stroke={colors.border} strokeWidth="2" />
              <rect x="16" y="4" width="26" height="26" fill="none" stroke={colors.accentLight} strokeWidth="2" opacity="0.5" />
            </svg>
            <DotPattern rows={4} cols={5} size={4} gap={12} color={colors.accentLight} />
          </div>

          {/* Skills table — desktop */}
          <motion.div
            className="skills-table skills-desktop-table"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Header row */}
            <div className="skills-row skills-row-header">
              {SKILLS.map((skill, i) => (
                <div key={i} className="skills-cell">
                  <span style={{ fontFamily: font, fontSize: 14, color: colors.white, fontWeight: 600 }}>
                    {skill.title}
                  </span>
                </div>
              ))}
            </div>
            {/* Body row */}
            <div className="skills-row skills-row-body">
              {SKILLS.map((skill, i) => (
                <div key={i} className="skills-cell">
                  {skill.items.map((item, j) => (
                    <span key={j} style={{
                      fontFamily: font,
                      fontSize: 14,
                      color: colors.textMuted,
                      display: "block",
                      lineHeight: 1.9,
                    }}>
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right dot decoration */}
          <div className="skills-deco-right">
            <DotPattern rows={5} cols={5} size={4} gap={10} color={colors.textMuted} />
          </div>
        </div>

        {/* Mobile/Tablet: card grid layout */}
        <motion.div
          className="skills-mobile-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: "none" }}
        >
          <style>{`
            @media (max-width: 900px) {
              .skills-desktop-table { display: none !important; }
              .skills-mobile-grid {
                display: grid !important;
                grid-template-columns: repeat(3, 1fr);
                border-top: 1px solid ${colors.border};
                border-left: 1px solid ${colors.border};
              }
            }
            @media (max-width: 540px) {
              .skills-mobile-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            @media (max-width: 360px) {
              .skills-mobile-grid {
                grid-template-columns: 1fr;
              }
            }
            .skills-mobile-card {
              border-right: 1px solid ${colors.border};
              border-bottom: 1px solid ${colors.border};
            }
            .skills-mobile-card-header {
              padding: 10px 16px;
              border-bottom: 1px solid ${colors.border};
            }
            .skills-mobile-card-body {
              padding: 10px 16px;
            }
          `}</style>

          {SKILLS.map((skill, i) => (
            <div key={i} className="skills-mobile-card">
              <div className="skills-mobile-card-header">
                <span style={{ fontFamily: font, fontSize: 14, color: colors.white, fontWeight: 600 }}>
                  {skill.title}
                </span>
              </div>
              <div className="skills-mobile-card-body">
                {skill.items.map((item, j) => (
                  <span key={j} style={{
                    fontFamily: font,
                    fontSize: 13,
                    color: colors.textMuted,
                    display: "block",
                    lineHeight: 1.9,
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}