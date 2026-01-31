const schedule = [
  {
    day: "Day 1",
    time: "09:00 AM",
    title: "Registration & Welcome Coffee",
  },
  {
    day: "Day 1",
    time: "10:00 AM",
    title: "Opening Ceremony & Keynote",
  },
  {
    day: "Day 1",
    time: "12:00 PM",
    title: "Workshop Sessions Begin",
  },
  {
    day: "Day 1",
    time: "03:00 PM",
    title: "Hackathon Kickoff",
  },
];

export default function ScheduleSection() {
  return (
    <section className="py-32 px-6 ">
      <div className="max-w-6xl mx-auto relative">
       
        <h2 className="text-4xl md:text-5xl font-bold text-center text-cyan-400">
          Event Schedule
        </h2>
        <div className="w-24 h-1 bg-pink-500 mx-auto mt-4 mb-6 rounded-full" />
        <p className="text-center text-white/70 mb-20">
          Two days packed with innovation and inspiration
        </p>

        
        <div className="absolute left-1/2 top-32 bottom-0 w-[2px] bg-white/20 -translate-x-1/2 hidden md:block" />

        
        <div className="space-y-24">
          {schedule.map((item, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row items-center ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >
             
              <div
                className={`w-full md:w-[42%] bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 ${
                  index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <p className="text-sm text-pink-400 mb-1">{item.day}</p>
                <h3 className="text-2xl font-bold mb-2">
                  {item.time}
                </h3>
                <p className="text-white/80">{item.title}</p>
              </div>

             
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-pink-500 bg-[#2a0a3d]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

