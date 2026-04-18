import React from 'react';

const NewsletterTeaser = () => (
  <section className="w-full py-16 px-4 bg-brand-dark text-white text-center border-b-4 border-brand">
    <div className="inline-block bg-black px-8 py-6 rounded-2xl shadow-xl border-4 border-brand font-urban">
      <h2 className="text-3xl md:text-4xl font-black mb-2 uppercase tracking-tight text-brand">Don’t miss the weekly drop</h2>
      <p className="text-lg md:text-xl mb-4 max-w-xl mx-auto font-urban text-white">Get the best of the internet in your inbox. Sign up for the Plug List and never miss a viral moment.</p>
      <a href="/newsletter" className="bg-brand text-white font-black py-3 px-8 rounded-full text-lg font-urban border-2 border-white hover:bg-black hover:text-brand transition">Sign Up for the Plug List</a>
    </div>
  </section>
);

export default NewsletterTeaser;
