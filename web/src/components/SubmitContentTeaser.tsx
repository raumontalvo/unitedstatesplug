import React from 'react';

const SubmitContentTeaser = () => (
  <section className="w-full py-16 px-4 bg-brand-dark text-white text-center border-b-4 border-brand">
    <div className="inline-block bg-white px-8 py-6 rounded-2xl shadow-xl border-4 border-brand font-urban">
      <h2 className="text-3xl md:text-4xl font-black mb-2 uppercase tracking-tight text-brand-dark">Got something wild?</h2>
      <p className="text-lg md:text-xl mb-4 max-w-xl mx-auto font-urban text-brand-dark">Submit your memes, clips, or stories and get featured on UnitedStatesPlug.</p>
      <a href="/submit" className="bg-black text-brand font-black py-3 px-8 rounded-full text-lg font-urban border-2 border-brand hover:bg-brand hover:text-white transition">Submit Content</a>
    </div>
  </section>
);

export default SubmitContentTeaser;
