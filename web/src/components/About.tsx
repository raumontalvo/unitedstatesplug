import React from 'react';

const About = () => (
	<section className="w-full py-16 px-4 bg-brand-dark text-white text-center flex flex-col items-center border-b-4 border-brand">
		<img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="UnitedStatesPlug Profile" className="w-24 h-24 rounded-full border-4 border-brand mx-auto mb-4 shadow-xl" />
		<h2 className="text-3xl md:text-4xl font-bold mb-2 text-brand drop-shadow">@unitedstatesplug</h2>
		<p className="text-lg md:text-xl max-w-2xl mx-auto mb-2 font-urban">Viral internet culture brand sharing the funniest, wildest, most relatable, and most talked-about moments online.</p>
		<p className="text-md max-w-xl mx-auto text-brand font-urban">Follow us on <a href="https://www.instagram.com/unitedstatesplug" target="_blank" rel="noopener noreferrer" className="text-brand font-bold underline">Instagram</a> for daily drops, memes, and viral clips. Submit your content and get featured!</p>
	</section>
);

export default About;
