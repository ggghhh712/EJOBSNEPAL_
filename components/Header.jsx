"use client";
import { useState } from "react";
import { APPLY, NAV } from "../data/content";


export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <a href="/"><img src="/images/logo.png" alt="E-Jobs Nepal" className="logo" /></a>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? "open" : ""}>
        {NAV.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        <a className="btn" href={APPLY}>Apply now</a>
      </nav>
    </header>
  );
}
