import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const contactInfo = [
    {
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'Call Us On',
      value: '+92 349086545'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Office',
      value: '44 Street, Islamabad'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email',
      value: 'info@gmail.com'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
        </svg>
      ),
      title: 'Website',
      value: 'Mo-designer.coma'
    }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

  return (
    <div className="flex-1 p-12 overflow-y-auto">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-white mb-2">Contact Me</h1>
        <div className="w-16 h-1.5 bg-primary"></div>
        <div className="w-10 h-1.5 bg-primary" style={{ marginTop: '0.25rem'}}></div>
      </div>

      {/* Questions Section */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-primary mb-4">Have You Any Questions ?</h2>
        <p className="text-white text-lg font-medium">I'M AT YOUR SERVICE</p>
      </div>

      {/* Contact Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {contactInfo.map((info, index) => (
          <div key={index} className="text-center group">
            <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              {info.icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">{info.title}</h3>
            <p className="text-gray-300">{info.value}</p>
          </div>
        ))}
      </div>

      {/* Email Form Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-primary mb-4">SEND ME AN EMAIL</h2>
        <p className="text-white text-lg font-medium">I'M VERY RESPONSIVE TO MESSAGES</p>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors duration-200"
              required
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors duration-200"
              required
            />
          </div>
        </div>

        <div className="mb-6">
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleInputChange}
            className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors duration-200"
            required
          />
        </div>

        <div className="mb-8">
          <textarea
            name="message"
            placeholder="Message"
            rows={6}
            value={formData.message}
            onChange={handleInputChange}
            className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-3xl text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors duration-200 resize-none"
            required
          ></textarea>
        </div>

        <div className="text-left">
          <button
            type="submit"
            className="btn-primary text-white font-semibold px-12 py-4 rounded-full transition-colors duration-200 transform hover:scale-105"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  )
}

export default Contact