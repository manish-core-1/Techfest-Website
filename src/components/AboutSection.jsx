export default function AboutSection() {
  return (
    <section className="py-28 px-6  ">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-4xl md:text-5xl font-bold text-center text-cyan-400">
          About TechFest 2026
        </h2>
        <div className="w-24 h-1 bg-pink-500 mx-auto mt-4 mb-16 rounded-full" />

        
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-6 text-lg leading-relaxed text-white/80">
            <p>
              TechFest 2026 is the premier technology event bringing together
              innovators, developers, entrepreneurs, and tech enthusiasts from
              around the globe.
            </p>

            <p>
              Experience the future of technology through interactive
              workshops, inspiring keynotes, and hands-on hackathons.
            </p>

            <p>
              Whether you're a seasoned professional or just starting your tech
              journey, TechFest offers something for everyone.
            </p>
          </div>

          
          <div className="grid grid-cols-2 gap-6">
            <InfoCard title="Hackathons" desc="24-hour coding challenges" />
            <InfoCard title="Workshops" desc="Hands-on learning sessions" />
            <InfoCard title="Pitches" desc="Startup competitions" />
            <InfoCard title="Networking" desc="Connect with experts" />
          </div>
        </div>

        
        <div className="grid sm:grid-cols-2 gap-6 mt-20 max-w-3xl">
          <StatCard value="₹5L+" label="Prize Pool" />
          <StatCard value="50+" label="Speakers" />
        </div>
      </div>
    </section>
  );
}



function InfoCard({ title, desc }) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-white/70 text-sm">{desc}</p>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
      <h4 className="text-3xl font-bold text-yellow-400">{value}</h4>
      <p className="text-white/70">{label}</p>
    </div>
  );
}



