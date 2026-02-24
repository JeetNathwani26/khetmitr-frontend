import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left lg:px-10">
        <div>
          <h2 className="text-2xl font-bold text-white">KhetMitra</h2>
          <p className="mt-1 text-sm">Connecting people, land, and productivity.</p>
        </div>

        <div className="flex items-center gap-5 text-lg">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="transition hover:text-white"><FaFacebook /></a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="transition hover:text-white"><FaTwitter /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-white"><FaInstagram /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="transition hover:text-white"><FaLinkedin /></a>
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} KhetMitra. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
