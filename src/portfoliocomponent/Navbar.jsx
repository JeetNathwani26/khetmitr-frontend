import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/photo/logo.png";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Impact", href: "#impact" },
  { name: "Gallery", href: "#gallery" },
  { name: "Policies", href: "#policy" },
  { name: "How it works", href: "#work" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
     
     
     
      className="fixed top-0 z-50 w-full border-b border-emerald-100/70 bg-white/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-10">
        <a href="#home" className="flex items-center gap-3">
          <img src={logo} alt="KhetMitra Logo" className="h-11 w-auto" />
          <span className="hidden text-xl font-bold text-emerald-800 sm:block">KhetMitra</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="transition hover:text-emerald-700">
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="rounded-full border border-emerald-600 px-5 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50">
            Sign In
          </Link>
          <Link to="/Register" className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700">
            Get Started
          </Link>
        </div>

        <button onClick={() => setIsOpen((value) => !value)} className="text-slate-800 md:hidden" aria-label="Toggle menu">
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="space-y-3 border-t border-emerald-100 bg-white px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="block text-slate-700" onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
          <div className="grid gap-2 pt-2">
            <Link to="/login" className="rounded-md border border-emerald-600 px-4 py-2 text-center font-semibold text-emerald-700" onClick={() => setIsOpen(false)}>
              Sign In
            </Link>
            <Link to="/Register" className="rounded-md bg-emerald-600 px-4 py-2 text-center font-semibold text-white" onClick={() => setIsOpen(false)}>
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
