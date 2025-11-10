const MainContent = () => {
  return (
    console.log('MainContent rendered'),
    <div className="flex-1 relative overflow-hidden">
      {/* Main Content Area */}
      <div className="flex h-screen items-center">
        {/* Left Content */}
        <div className="flex-1 px-12">
          {/* Top-Left Corner Accent */}
          <div className="absolute top-20 left-1/2">
            <div className="w-20 h-20 border-r-8 border-b-8 border-primary rotate-180"></div>
          </div>


          <div className="max-w-3xl">
            <h1 className="text-3xl lg:text-1xl ${isDark ? 'text-white' : 'text-gray-900'} font-bold mb-6 leading-tight">
              Hello, my name is{' '}
              <span className="my-own text-primary italic">Lokai Samuel</span>
            </h1>

            <h2 className="${isDark ? 'text-white' : 'text-gray-900'} font-bold mb-6 leading-tight text-4xl lg:text-1xl">
              I'm a <span className="text-primary">Web Designer</span>!
            </h2>
            
            <p className="${isDark ? 'text-gray-300' : 'text-gray-900'} text-lg leading-relaxed mb-10 max-w-xl">
              I'm a web Designer with extensive experience for over 10 years.
              My expertise is to create and website design, graphic design, and many more...
            </p>
            
            <button className="btn-primary text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200">
              More About Me
            </button>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="relative w-1/2 h-full flex items-center justify-center">
          {/* Profile Image Container */}
          <div className="relative">
            <div className="w-96 h-96 bg-gray-800 rounded-3xl overflow-hidden shadow-4xl">
              {/* Profile image - replace this with actual image */}
              <img 
                src="src/assets/profile1.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Corner Accent - Bottom Right */}

            <div className="absolute -bottom-14 -right-16">
              <div className="w-20 h-20 border-r-8 border-b-8 border-primary"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MainContent