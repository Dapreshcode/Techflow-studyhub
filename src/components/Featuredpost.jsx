import React from 'react'



const Featuredpost = () => {
 const posts = [
    {
      id: 1,
      title: "Understanding Transformers: Core Concepts and Losses",
      category: "Electrical Machines",
      image: "hero4.jpg",
      excerpt: "Dive into how transformers work, their core materials, and how to minimize power losses.",
    },
    {
      id: 2,
      title: "How Renewable Energy is Changing Power Systems",
      category: "Energy & Power",
      image: "/hero3.jpg",
      excerpt: "Explore how solar, wind, and hydro systems integrate with modern grids and improve efficiency.",
    },
    {
      id: 3,
      title: "Microcontrollers & IoT: Smart Control in Modern Systems",
      category: "Automation",
      image: "hero2.jpg",
      excerpt: "Discover how embedded systems are shaping the next generation of engineering innovations.",
    },
  ];


  return (
        <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-800 border border-b-lime-600">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 text-emerald-400">
          Featured Articles
        </h2>
        <p className="text-gray-300 mb-12">
          Learn, explore, and get inspired by the latest topics in electrical and energy engineering.
        </p>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white/10 rounded-2xl overflow-hidden backdrop-blur-md border border-white/10 
                         hover:border-emerald-400/50 transition-all duration-300 
                         hover:shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-1"
            >
              <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6 text-left">
                <span className="text-emerald-400 text-sm font-semibold uppercase">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold mt-2 mb-3">{post.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{post.excerpt}</p>
                <button className="text-emerald-400 font-medium hover:text-emerald-300 transition-all">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
      

  )
}

export default Featuredpost
