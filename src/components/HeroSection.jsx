export default function HeroSection() {
  return (
    <section className="min-h-screen px-6 flex items-center justify-center ">
      <div className="max-w-6xl mx-auto text-center">
       
        

       
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            TECHFEST
          </span>{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            2026
          </span>
        </h1>

       
        <p className="mt-6 text-xl md:text-2xl text-white/80">
          Where ideas turn into impact
        </p>

        
        <p className="mt-4 max-w-3xl mx-auto text-white/70 leading-relaxed">
          A two-day celebration of technology, creativity, and innovation.
          Join developers, designers, founders, and tech enthusiasts for
          hands-on learning, collaboration, and inspiration.
        </p>

        
        <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center">
          <button className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 font-semibold hover:scale-105 transition">
            Register Now →
          </button>

          <button className="px-10 py-4 rounded-full border border-white/40 text-white hover:bg-white/10 transition">
            Explore Events
          </button>
        </div>

        
        <div className="mt-14 flex flex-col sm:flex-row gap-6 justify-center text-white/70 text-sm">
          <span>📅 June 21-23 , 2026</span>
          <span>📍 Tech Innovation Center</span>
          <span>👥 2000+ Participants</span>
        </div>
      </div>
    </section>
  );
}

