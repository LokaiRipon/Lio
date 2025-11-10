import React from 'react'

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'PSD Website Template Design',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
      gradient: 'from-purple-600 to-blue-600'
    },
    {
      id: 2,
      title: 'WordPress Development',
      category: 'WordPress Development',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
      gradient: 'from-green-500 to-teal-600',
      tag: 'WORDPRESS DEVELOPMENT'
    },
    {
      id: 3,
      title: 'Momo Pixel Branding',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      id: 4,
      title: 'Restaurant Website',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
      gradient: 'from-red-500 to-pink-600'
    },
    {
      id: 5,
      title: 'Entertainment Platform',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop',
      gradient: 'from-purple-600 to-pink-600'
    },
    {
      id: 6,
      title: 'WordPress Development',
      category: 'WordPress Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      gradient: 'from-blue-500 to-cyan-600',
      tag: 'WORDPRESS DEVELOPMENT'
    }
  ]

  return (
    <div className="flex-1 p-12 overflow-y-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white mb-2">Portfolio</h1>
        <div className="w-16 h-1.5 bg-primary"></div>
        <div className="w-10 h-1.5 bg-primary" style={{ marginTop: '0.25rem', marginBottom: '1.5rem' }}></div>
        <h2 className="text-2xl text-white font-medium">My Last Projects :</h2>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="group relative overflow-hidden rounded-2xl bg-gray-800 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            {/* Project Image */}
            <div className="relative h-64 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}></div>
              
              {/* Category Tag */}
              {project.tag && (
                <div className="absolute top-4 right-4">
                  <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {project.tag}
                  </span>
                </div>
              )}

              {/* Project Info Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-center text-white">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm opacity-90">{project.category}</p>
                  
                  {/* View Project Button */}
                  <div className="mt-4">
                    <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-2 rounded-full hover:bg-white/30 transition-colors duration-200">
                      View Project
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm">{project.category}</p>
            </div>
          </div>
        ))}
      </div>

      {/* View All Projects Button */}
      <div className="flex justify-center mt-12">
        <button className="btn-primary text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200">
          View All Projects
        </button>
      </div>
    </div>
  )
}

export default Portfolio