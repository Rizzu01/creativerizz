import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteNav } from "../components/site-nav";

export const metadata: Metadata = {
  title: "Tools — CreativeRizz",
  description: "Creative tools by CreativeRizz. Convert raster images into editable vectors with Contour Studio.",
};

const tools = [
  { name: "Image to Vector", href: "https://contour-studio-gold.vercel.app" },
];

function VectorIcon() {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="vector-tool-icon">
      <g stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 39h86M27 39c0 24 14 38 33 38s33-14 33-38" opacity=".65" />
        <path d="M60 16 81 72 67 84H53L39 72 60 16Z" fill="var(--bg)" />
        <path d="M60 16v42m-7 26-3 14h20l-3-14" />
        <circle cx="60" cy="62" r="5" fill="var(--bg)" />
        <path d="M21 33h12v12H21zM87 33h12v12H87zM54 71h12v12H54z" fill="var(--bg)" />
        <circle cx="17" cy="39" r="3" fill="currentColor" stroke="none" />
        <circle cx="103" cy="39" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export default function ToolsPage() {
  return (
    <div className="tools-page">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <div className="orb orb-a tools-orb" aria-hidden="true" />
      <SiteNav toolsPage />
      <main className="tools-main">
        <h1>Tools<span>.</span></h1>
        <div className="tools-grid">
          {tools.map((tool) => (
            <a className="tool-card" key={tool.name} href={tool.href}>
              <ArrowUpRight className="tool-card-arrow" size={22} aria-hidden="true" />
              <div className="tool-card-icon"><VectorIcon /></div>
              <h2>{tool.name}</h2>
            </a>
          ))}
        </div>
      </main>
      <footer><span>Built with intention.</span><a href="/#top">Back to home ↗</a></footer>
    </div>
  );
}
