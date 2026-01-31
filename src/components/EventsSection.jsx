import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Zap, Code2, Rocket, Users } from "lucide-react";

const events = [
  {
    title: "AI & ML Workshop",
    desc: "Hands-on experience with cutting-edge machine learning frameworks",
    icon: Zap,
    color: "from-pink-500 to-purple-500",
  },
  {
    title: "Hackathon 2026",
    desc: "24-hour coding marathon to build innovative solutions",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Startup Pitch",
    desc: "Present your startup ideas to industry leaders and investors",
    icon: Rocket,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Tech Talks",
    desc: "Insights from industry experts on emerging technologies",
    icon: Users,
    color: "from-green-500 to-emerald-500",
  },
];

export default function EventsSection() {
  return (
    <section className="py-28 px-6 ">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-4xl md:text-5xl font-bold text-center text-pink-400">
          Featured Events
        </h2>
        <div className="w-24 h-1 bg-pink-500 mx-auto mt-4 mb-6 rounded-full" />

        <p className="text-center text-white/70 max-w-2xl mx-auto mb-16">
          Explore our diverse range of events designed to challenge,
          inspire, and connect
        </p>

        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {events.map((event, i) => {
            const Icon = event.icon;
            return (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${event.color} flex items-center justify-center mb-6`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {event.title}
                </h3>

                <p className="text-white/70 text-sm leading-relaxed">
                  {event.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
