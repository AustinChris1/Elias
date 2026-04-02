import { motion } from "framer-motion";
import { colors } from "../constants";
import { Section, SectionTitle } from "./ui";
import { ArrowRightIcon } from "./Icons";
import ProjectCard from "./ProjectCard";

const COMPLETE_APPS = [
  {
    title: "ChertNodes",
    description: "Minecraft servers hosting",
    techs: "HTML SCSS Python Flask",
    image: { src: "/images/chertnodes.png" },
    links: [
      { label: "Live", icon: "code", primary: true },
      { label: "Cached", icon: "arrow" },
    ],
  },
  {
    title: "Kahoot Answers Viewer",
    description: "Get answers to your kahoot quiz",
    techs: "CSS Express Node.js",
    image: { src: "/images/kahoot.png" },
    links: [{ label: "Live", icon: "code", primary: true }],
  },
  {
    title: "ProtectX",
    description: "Discord anti-crash bot",
    techs: "React Express Discord.js Node.js",
    image: { src: "/images/protectx.png" },
    links: [{ label: "Cached", icon: "arrow" }],
  },
  {
    title: "Kotik Bot",
    description: "Multi-functional discord bot",
    techs: "HTML CSS JS",
    image: { src: "/images/bot.png" },
    links: [{ label: "Live", icon: "code", primary: true }],
  },
  {
    title: "Portfolio",
    description: "You're using it rn",
    techs: "Vue TS Less",
    image: { src: "/images/portfolio.png" },
    links: [{ label: "Github", icon: "code" }],
  },
];

const SMALL_PROJECTS = [
  {
    title: "Bot boilerplate",
    description: "Start creating scalable discord.js bot with typescript in seconds",
    techs: "Discord.js TS JS",
    links: [{ label: "Github", icon: "code" }],
  },
  {
    title: "My blog",
    description: "Front-end of my future blog website written in vue",
    techs: "VUE CSS JS",
    links: [{ label: "Github", icon: "code" }],
  },
  {
    title: "Chess pro",
    description: "Figma landing page about service for viewing chess tournaments",
    techs: "Figma",
    links: [{ label: "Figma", icon: "code" }],
  },
  {
    title: "Crash protect website",
    description: "Figma template for website about anti-raid, anti-crash discord bot",
    techs: "Figma",
    links: [{ label: "Figma", icon: "code" }],
  },
  {
    title: "CSS experiments",
    description: "Collection of my different little projects in css",
    techs: "HTML CSS",
    links: [{ label: "Live", icon: "code" }],
  },
  {
    title: "Web Dev nvim config",
    description: "Config for neovim perfect for web developer",
    techs: "Lua NeoVim",
    links: [{ label: "Github", icon: "code" }],
  },
  {
    title: "Ooku",
    description: "Simple link shortener with auth",
    techs: "Python Quart HTML",
    links: [{ label: "Live", icon: "code", primary: true }],
  },
  {
    title: "School website",
    description: "Figma template website for my school",
    techs: "Figma",
    links: [{ label: "Figma", icon: "code" }],
  },
];

export default function ProjectsSection() {
  return (
    <Section id="works" className="section-padding">
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <SectionTitle title="projects" subtitle="List of my projects" />
          <a
            href="#"
            className="view-all-link"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              whiteSpace: "nowrap",
              fontFamily: "'Fira Code', monospace",
              fontSize: 14,
              color: colors.white,
              textDecoration: "none",
            }}
          >
            View all <ArrowRightIcon size={14} color={colors.white} />
          </a>
        </div>

        <h3 style={{ fontFamily: "'Fira Code', monospace", fontSize: 20, color: colors.white, margin: "0 0 24px 0" }}>
          <span style={{ color: colors.accentLight }}>#</span>complete-apps
        </h3>
        <div className="projects-grid-3" style={{ marginBottom: 48 }}>
          {COMPLETE_APPS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ProjectCard {...p} variant="large" />
            </motion.div>
          ))}
        </div>

        <h3 style={{ fontFamily: "'Fira Code', monospace", fontSize: 20, color: colors.white, margin: "0 0 24px 0" }}>
          <span style={{ color: colors.accentLight }}>#</span>small-projects
        </h3>
        <div className="projects-grid-3">
          {SMALL_PROJECTS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <ProjectCard {...p} variant="small" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}