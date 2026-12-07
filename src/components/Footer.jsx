import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-white/45 py-5 px-5 sm:px-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono">
        <span>{PROFILE.name}</span>
        <span>All rights reserved · © {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
