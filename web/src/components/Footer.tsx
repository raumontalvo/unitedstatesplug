import React from 'react';

const Footer = () => (
  <footer className="w-full py-8 px-4 bg-brand-dark text-white flex flex-col items-center mt-12 border-t-4 border-brand">
    <img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Plug Logo" className="w-12 h-12 rounded-full border-2 border-brand mb-2" />
    <div className="mb-2 font-urban text-lg font-black">&copy; {new Date().getFullYear()} UnitedStatesPlug</div>
    <div className="space-x-6">
      <a href="https://www.instagram.com/unitedstatesplug" target="_blank" rel="noopener noreferrer" className="bg-black text-brand font-black px-4 py-2 rounded-md border-2 border-brand hover:bg-brand hover:text-white font-urban text-xl">Instagram</a>
      {/* Add more socials as needed */}
    </div>
  </footer>
);

export default Footer;
