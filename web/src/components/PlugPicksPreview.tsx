import React from 'react';

const PlugPicksPreview = () => (
	<section className="w-full py-10 px-2 bg-brand-dark text-white flex flex-col items-center border-b-4 border-brand">
			 <h2 className="text-4xl md:text-5xl font-urban font-black mb-8 uppercase tracking-tight text-left w-full max-w-6xl mx-auto pl-2">
				 <img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Logo" className="inline-block w-10 h-10 rounded-full align-middle mr-2 border-2 border-brand" />
				 Plug Picks
			 </h2>
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto">
			{/* Example featured content cards */}
			<a href="#" className="group relative block rounded-2xl overflow-hidden border-4 border-brand bg-brand-dark shadow-xl hover:scale-105 transition">
				<img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Funniest Clip" className="w-full h-56 object-cover opacity-90" />
				<div className="absolute top-2 left-2 bg-brand text-white text-xs font-black px-3 py-1 rounded-full font-urban">TRENDING</div>
				<div className="absolute bottom-0 left-0 right-0 bg-brand/90 p-4 text-lg font-black font-urban text-white">“Bro really did that 😂”</div>
			</a>
			<a href="#" className="group relative block rounded-2xl overflow-hidden border-4 border-brand bg-brand-dark shadow-xl hover:scale-105 transition">
				<img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Viral Meme" className="w-full h-56 object-cover opacity-90" />
				<div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-black px-3 py-1 rounded-full font-urban">FEATURED</div>
				<div className="absolute bottom-0 left-0 right-0 bg-brand/90 p-4 text-lg font-black font-urban text-white">“When you realize it’s Monday…”</div>
			</a>
			<a href="#" className="group relative block rounded-2xl overflow-hidden border-4 border-brand bg-brand-dark shadow-xl hover:scale-105 transition">
				<img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Trending Story" className="w-full h-56 object-cover opacity-90" />
				<div className="absolute top-2 left-2 bg-brand text-white text-xs font-black px-3 py-1 rounded-full font-urban">TRENDING</div>
							 <div className="absolute bottom-0 left-0 right-0 bg-brand/90 p-4 text-lg font-black font-urban text-white">
								 “This went viral for a reason”
								 <img src="/image/Screenshot 2026-04-18 at 12.48.00 AM.png" alt="Logo" className="inline-block w-6 h-6 rounded-full align-middle ml-2 border-2 border-brand" />
							 </div>
			</a>
		</div>
		<a href="/plug-picks" className="inline-block mt-10 text-brand font-black font-urban text-lg hover:underline">See All Plug Picks →</a>
	</section>
);

export default PlugPicksPreview;
