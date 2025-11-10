import React from 'react'

const About = () => {
  const personalInfo = [
    { label: 'Birthday', value: '11 May 2004' },
    { label: 'Age', value: '21' },
    { label: 'Website', value: 'www.lokaisamuel.com' },
    { label: 'Email', value: 'lokaiieripon@outlook.com' },
    { label: 'Degree', value: 'CS' },
    { label: 'Phone', value: '+254 799470487' },
    { label: 'City', value: 'Nairobi' },
    { label: 'Freelance', value: 'Available' },
  ]

  const skills = [
    { name: 'HTML', percentage: 95 },
    { name: 'CSS', percentage: 95 },
    { name: 'JavaScript', percentage: 75 },
    { name: 'React', percentage: 66 },
    { name: 'Python', percentage: 78 }, 
    { name: 'Django', percentage: 69 },
  ]

  const educationData = [
    {
      period: '2013 - 2015',
      title: 'Master In Computer Science',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem reiciendis voluptatem atque non adipisci enim veniam architecto neque quasi, sit explicabo necessitatibus repudiandae aut ea.'
    },
    {
      period: '2013 - 2015',
      title: 'Master In Computer Science',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem reiciendis voluptatem atque non adipisci enim veniam architecto neque quasi, sit explicabo necessitatibus repudiandae aut ea.'
    },
    {
      period: '2013 - 2015',
      title: 'Master In Computer Science',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem reiciendis voluptatem atque non adipisci enim veniam architecto neque quasi, sit explicabo necessitatibus repudiandae aut ea.'
    }
  ]

  const experienceData = [
    {
      period: '2013 - 2015',
      title: 'Master In Computer Science',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem reiciendis voluptatem atque non adipisci enim veniam architecto neque quasi, sit explicabo necessitatibus repudiandae aut ea.'
    },
    {
      period: '2013 - 2015',
      title: 'Master In Computer Science',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem reiciendis voluptatem atque non adipisci enim veniam architecto neque quasi, sit explicabo necessitatibus repudiandae aut ea.'
    },
    {
      period: '2013 - 2015',
      title: 'Master In Computer Science',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem reiciendis voluptatem atque non adipisci enim veniam architecto neque quasi, sit explicabo necessitatibus repudiandae aut ea.'
    }
  ]

  return (
    <div className="flex-1 p-12 overflow-y-auto">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-white mb-2">About Me</h1>
        <div className="w-16 h-1.5 bg-primary"></div>
        <div className="w-10 h-1.5 bg-primary" style={{ marginTop: '0.25rem' }}></div>
      </div>

      {/* Introduction */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6">
          I'm Lokai Samuel and <span className="text-primary">Web Developer</span>
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed max-w-4xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae aspernatur mollitia officia rem doloremque! 
          Esse veniam vel repellat ipsa molestiae consequatur vitae! Quis vitae fuga, eos aperiam a officiis nobis? Esse veniam 
          vel repellat ipsa molestiae consequatur vitae! Quis vitae fuga, eos ape Esse veniam vel repellat ipsa molestiae 
          consequatur vitae! Quis vitae fuga, eos ape
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 mb-12">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            {personalInfo.map((info, index) => (
              <div key={index} className="flex">
                <span className="text-white font-semibold min-w-[120px]">{info.label} :</span>
                <span className="text-gray-300">{info.value}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <button className="btn-primary text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200">
              Download CV
            </button>
            <button className="btn-primary text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200">
              Hire Me
            </button>
          </div>
        </div>

        {/* Skills */}
        <div>
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-semibold">{skill.name}</span>
                  <span className="text-gray-300">{skill.percentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Education & Experience */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Education */}
        <div>
          <h3 className="text-3xl font-bold text-white mb-8">Education</h3>
          <div className="space-y-8">
            {educationData.map((item, index) => (
              <div key={index} className="relative">
                <div className="flex items-start">
                  <div className="flex flex-col items-center mr-6">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                    {index !== educationData.length - 1 && (
                      <div className="w-0.5 h-32 bg-primary mt-2"></div>
                    )}
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-6 flex-1">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      {item.period}
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-3">{item.title}</h4>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <h3 className="text-3xl font-bold text-white mb-8">Experience</h3>
          <div className="space-y-8">
            {experienceData.map((item, index) => (
              <div key={index} className="relative">
                <div className="flex items-start">
                  <div className="flex flex-col items-center mr-6">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                    {index !== experienceData.length - 1 && (
                      <div className="w-0.5 h-32 bg-primary mt-2"></div>
                    )}
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-6 flex-1">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      {item.period}
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-3">{item.title}</h4>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About