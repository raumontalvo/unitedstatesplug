import React from 'react';

const Hero = () => (
  <section className="w-full py-16 px-4 bg-brand-dark text-white text-center border-b-4 border-brand">
    <h1 className="text-5xl md:text-7xl font-urban font-black uppercase mb-4 tracking-tight drop-shadow-lg">Plug Into Viral Culture</h1>
    <p className="text-2xl md:text-3xl mb-8 max-w-2xl mx-auto font-urban text-brand">The wildest, funniest, and most talked-about moments online. Not just a meme page—a movement.</p>

    {/* Meme-style callout */}
    <div className="bg-white text-black font-urban text-2xl md:text-3xl font-black rounded-xl shadow-lg border-4 border-brand max-w-xl mx-auto mb-8 p-4 flex flex-col items-center">
      <span className="mb-2">“When you finally find the plug for viral memes…”</span>
      <img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Meme Logo" className="w-24 h-24 rounded-full border-4 border-brand shadow-md" />
    </div>

    <div className="flex flex-col md:flex-row justify-center gap-4 mt-6">
      <a href="/newsletter" className="bg-black text-brand font-black py-4 px-10 rounded-full text-xl font-urban shadow-lg border-2 border-brand hover:bg-brand hover:text-white transition">Join the Plug List</a>
      <a href="/submit" className="bg-black text-brand font-black py-4 px-10 rounded-full text-xl font-urban shadow-lg border-2 border-brand hover:bg-brand hover:text-white transition">Submit Content</a>
    </div>
  </section>
);

export default Hero;
