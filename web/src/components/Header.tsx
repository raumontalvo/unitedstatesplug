import React from 'react';


const Header = () => (
  <header className="w-full py-4 px-4 flex justify-between items-center bg-brand-dark text-white border-b-4 border-brand">
    <div className="flex items-center gap-3">
      <img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Plug Logo" className="w-10 h-10 rounded-full border-2 border-brand" />
      <span className="text-3xl font-urban font-black tracking-tight uppercase">UnitedStatesPlug</span>
    </div>
    <nav className="space-x-2 text-lg font-urban">
      <a href="/" className="px-4 py-2 rounded-md bg-black text-brand font-black border-2 border-brand hover:bg-brand hover:text-white transition">Home</a>
      <a href="/newsletter" className="px-4 py-2 rounded-md bg-black text-brand font-black border-2 border-brand hover:bg-brand hover:text-white transition">Newsletter</a>
      <a href="/plug-picks" className="px-4 py-2 rounded-md bg-black text-brand font-black border-2 border-brand hover:bg-brand hover:text-white transition">Plug Picks</a>
      <a href="/submit" className="px-4 py-2 rounded-md bg-black text-brand font-black border-2 border-brand hover:bg-brand hover:text-white transition">Submit</a>
      <a href="/work-with-us" className="px-4 py-2 rounded-md bg-black text-brand font-black border-2 border-brand hover:bg-brand hover:text-white transition">Work With Us</a>
    </nav>
  </header>
);

export default Header;
