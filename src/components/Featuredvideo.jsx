import React from 'react'

const Featuredvideo = () => {
   const videos = [
    {
      id: 1,
      title: "How a DC Motor Works – Explained with Animation",
      thumbnail: "hero3.jpg",
      link: "https://www.youtube.com/embed/LAtPHANEfQo",
    },
    {
      id: 2,
      title: "Transformers Basics: Working Principle and Types",
      thumbnail: "/src/assets/vid1.jpg",
      link: "https://www.youtube.com/embed/4lhxJ7HjU3U",
    },
    {
      id: 3,
      title: "The Future of Energy Storage: Supercapacitors Explained",
      thumbnail: "/assets/video3.jpg",
      link: "https://www.youtube.com/embed/dvNis5TGK8s",
    },


     {
      id: 4,
      title: "ETAP Software: Load Flow analysis explained",
      thumbnail: "/assets/video4.jpg",
      link: "https://www.youtube.com/embed/dvNis5TGK8s",
    },
  ];


    
  return (
    <section className="relative py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* ⚡ Animated Circuit Lines Background */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="absolute w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="videoCircuit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <path
            d="M0,500 Q250,350 500,500 T1000,500"
            stroke="url(#videoCircuit)"
            strokeWidth="2"
            fill="none"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="1000"
              dur="10s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-emerald-400 text-center mb-10">
          🎥 Featured Video
        </h2>

        {/* 🔆 Main Video with Glow */}
        <div className="relative mb-12">
          <div className="absolute -inset-4 bg-emerald-500/20 blur-3xl rounded-3xl"></div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-white/10 backdrop-blur-md relative">
            <iframe
              className="w-full h-[450px] rounded-2xl"
              src="https://www.youtube.com/embed/LAtPHANEfQo"
              title="Featured Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* 🎞 Mini Video Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group bg-white/10 rounded-2xl overflow-hidden border border-white/10
                         hover:border-emerald-400/40 hover:shadow-emerald-500/20
                         backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                  <span className="text-white text-3xl">▶</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-emerald-300 mb-2">
                  {video.title}
                </h3>
                <a
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 text-sm hover:text-emerald-300 transition"
                >
                  Watch now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Featuredvideo
