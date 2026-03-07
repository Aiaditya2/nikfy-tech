const About = () => {
  const founders = [
    {
      id: '1',
      name: 'Aditya Kumar',
      role: 'Founder & CEO',
      image: '/images/founder-ceo.jpeg',
      bio: 'Visionary leader with over 10 years of experience in web development and digital transformation. Aditya founded Nikfy Tech with a mission to help businesses leverage cutting-edge technology to achieve their goals and drive growth.',
      expertise: ['Strategic Planning', 'Business Development', 'Client Relations', 'Project Management']
    },
    {
      id: '2',
      name: 'Tech Co-Founder',
      role: 'Co-Founder & CTO',
      image: '/images/co-founder -cto.jpeg',
      bio: 'Technical expert with deep expertise in full-stack development, cloud architecture, and emerging technologies. Leads the technical team in delivering innovative solutions that push the boundaries of what\'s possible.',
      expertise: ['Full-Stack Development', 'Cloud Architecture', 'AI/ML Integration', 'System Design']
    }
  ];

  const teamMembers = [
    {
      id: '1',
      name: 'Jane Smith',
      role: 'Lead Developer',
      image: '/src/assets/team1.jpg',
      bio: 'Jane specializes in full-stack development and ensures our projects meet the highest quality standards.'
    },
    {
      id: '2',
      name: 'Mike Johnson',
      role: 'UI/UX Designer',
      image: '/src/assets/team2.jpg',
      bio: 'Mike creates beautiful, user-centered designs that make our applications stand out.'
    },
    {
      id: '3',
      name: 'Sarah Williams',
      role: 'Project Manager',
      image: '/src/assets/team3.jpg',
      bio: 'Sarah ensures our projects are delivered on time and exceed client expectations.'
    },
    {
      id: '4',
      name: 'David Chen',
      role: 'Backend Developer',
      image: '/src/assets/team4.jpg',
      bio: 'David architect scalable backend solutions and optimize database performance.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              About Nikfy Tech
            </h1>
            <p className="text-lg sm:text-xl text-primary-100 max-w-3xl mx-auto">
              We are a passionate team of developers and designers dedicated to creating 
              exceptional digital experiences that help businesses thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-6">
                Founded in 2020, Nikfy Tech started with a simple mission: to help businesses 
                leverage the power of modern web technologies to achieve their goals. What began 
                as a small team of passionate developers has grown into a full-service web 
                development agency serving clients across various industries.
              </p>
              <p className="text-base sm:text-lg text-gray-600 mb-6">
                We believe in building long-term partnerships with our clients, understanding 
                their unique challenges, and delivering solutions that not only meet but exceed 
                their expectations. Our approach combines technical expertise with creative 
                problem-solving to create digital experiences that drive results.
              </p>
              <p className="text-lg text-gray-600">
                Today, we continue to push the boundaries of what's possible in web development, 
                staying ahead of industry trends and adopting cutting-edge technologies to ensure 
                our clients always have a competitive edge.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-8 text-center">
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">50+</div>
                  <div className="text-gray-600 text-sm sm:text-base">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">30+</div>
                  <div className="text-gray-600 text-sm sm:text-base">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">4+</div>
                  <div className="text-gray-600 text-sm sm:text-base">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">10+</div>
                  <div className="text-gray-600 text-sm sm:text-base">Team Members</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality</h3>
              <p className="text-gray-600">
                We deliver high-quality solutions that are robust, scalable, and maintainable.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">
                We embrace new technologies and creative approaches to solve complex problems.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Client Focus</h3>
              <p className="text-gray-600">
                We put our clients first and build long-term partnerships based on trust and results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Founders
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              The visionaries behind Nikfy Tech's success
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
            {founders.map((founder) => (
              <div key={founder.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <div className="h-40 sm:h-48 md:h-full bg-gray-200 flex items-center justify-center">
                      <img 
                        src={founder.image} 
                        alt={founder.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3 p-4 sm:p-6 md:p-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{founder.name}</h3>
                    <p className="text-primary-600 font-semibold mb-4">{founder.role}</p>
                    <p className="text-gray-600 mb-6">{founder.bio}</p>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Areas of Expertise:</h4>
                      <div className="flex flex-wrap gap-2">
                        {founder.expertise.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              The talented people behind Nikfy Tech
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="text-center">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
