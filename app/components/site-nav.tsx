"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

export function TextRoll({ children }: { children: React.ReactNode }) {
  return <span className="text-roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>;
}

export function Magnetic({ children, className = "", href = "#" }: { children: React.ReactNode; className?: string; href?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 24 }), sy = useSpring(y, { stiffness: 420, damping: 24 });
  const move = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.2); y.set((e.clientY - (r.top + r.height / 2)) * 0.2);
  };
  return <motion.a ref={ref} href={href} className={className} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.a>;
}

export function SiteNav({ toolsPage = false }: { toolsPage?: boolean }) {
  const [menu, setMenu] = useState(false);
  const home = toolsPage ? "/" : "";
  const links = [
    ["Work", home + "#work"],
    ["About", home + "#about"],
    ["Services", home + "#services"],
    ["Tools", "/tools"],
    ["Contact", home + "#contact"],
  ];

  return (
    <header className="nav">
      <Link href={home + "#top"} className="logo" aria-label="CreativeRizz home">R<span>.</span></Link>
      <nav aria-label="Main navigation" className={menu ? "nav-links open" : "nav-links"} id="site-navigation">
        {links.map(([label, href]) => (
          <Link key={href} href={href} aria-current={toolsPage && href === "/tools" ? "page" : undefined} onClick={() => setMenu(false)}><TextRoll>{label}</TextRoll></Link>
        ))}
      </nav>
      <Magnetic className="availability" href={home + "#contact"}>Available</Magnetic>
      <button type="button" className="menu-btn" onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="site-navigation">{menu ? <X size={22} /> : <Menu size={22} />}</button>
    </header>
  );
}
