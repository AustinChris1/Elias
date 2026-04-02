import { useState, useEffect } from "react";
import { colors } from "./constants";
import Header from "./components/Header";
import SocialSidebar from "./components/SocialSidebar";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import ContactsSection from "./components/ContactsSection";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); }); },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  return (
    <div style={{ background: colors.bg, minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Fira Code', monospace; background: ${colors.bg}; color: ${colors.text}; overflow-x: hidden; }
        ::selection { background: ${colors.accent}66; color: ${colors.white}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${colors.bgDark}; }
        ::-webkit-scrollbar-thumb { background: ${colors.accent}; border-radius: 3px; }
        input::placeholder, textarea::placeholder { color: ${colors.textMuted}; font-family: 'Fira Code', monospace; }
        a { color: inherit; }

        /* ─── SECTION SPACING ─── */
        .section-v-pad { padding: 80px 0; }

        /* ─── HERO ─── */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
        }
        .hero-quote {
          margin-top: 80px;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }

        /* ─── PROJECTS ─── */
        .projects-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        /* ─── SKILLS ─── */
        .skills-layout {
          display: flex;
          gap: 40px;
          align-items: flex-start;
        }
        .skills-decoration {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-top: 8px;
          flex-shrink: 0;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
          flex: 1;
          min-width: 0;
        }

        /* ─── ABOUT ─── */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }
        .dots-decoration-right {
          position: absolute;
          right: -16px;
          top: 0;
        }

        /* ─── CONTACTS ─── */
        .contacts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
        }
        .form-row {
          display: flex;
          gap: 16px;
        }

        /* ─── FOOTER ─── */
        .footer-layout {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }
        .footer-media {
          text-align: right;
        }

        /* ─── DESKTOP DEFAULT ─── */
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }
        .social-sidebar { display: flex !important; }
        .view-all-link { display: inline-flex !important; }

        /* ─── TABLET (≤ 1024px) ─── */
        @media (max-width: 1024px) {
          .skills-grid { grid-template-columns: repeat(3, 1fr); }
          .projects-grid-3 { grid-template-columns: repeat(2, 1fr); }
        }

        /* ─── MOBILE (≤ 768px) ─── */
        @media (max-width: 768px) {
          .section-v-pad { padding: 48px 0; }

          /* Nav */
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .social-sidebar { display: none !important; }

          /* Hero */
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .hero-quote {
            margin-top: 48px;
            max-width: 100%;
          }

          /* Projects */
          .projects-grid-3 { grid-template-columns: 1fr; }
          .view-all-link { display: none !important; }

          /* Skills */
          .skills-layout { flex-direction: column; }
          .skills-decoration { display: none; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }

          /* About */
          .about-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          /* Contacts */
          .contacts-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .form-row { flex-direction: column; }

          /* Footer */
          .footer-layout {
            flex-direction: column;
            gap: 24px;
          }
          .footer-media { text-align: left; }

          /* Decorations */
          .dots-decoration-right { display: none; }
        }

        /* ─── SMALL MOBILE (≤ 480px) ─── */
        @media (max-width: 480px) {
          .skills-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <Header activeSection={activeSection} />
      <SocialSidebar />
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <ContactsSection />
      <Footer />
    </div>
  );
}