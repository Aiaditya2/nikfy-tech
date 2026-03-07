import { Project } from '../types';

const Portfolio = () => {
  const projects: Project[] = [
    {
      id: '1',
      title: 'E-commerce Platform',
      description: 'A modern e-commerce solution with advanced features and seamless user experience.',
      image: '/src/assets/project1.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'E-commerce',
      link: '#'
    },
    {
      id: '2',
      title: 'Healthcare Portal',
      description: 'Comprehensive healthcare management system for clinics and patients.',
      image: '/src/assets/project2.jpg',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'AWS'],
      category: 'Healthcare',
      link: '#'
    },
    {
      id: '3',
      title: 'Real Estate App',
      description: 'Mobile-first real estate application with property listings and virtual tours.',
      image: '/src/assets/project3.jpg',
      technologies: ['React Native', 'Firebase', 'Google Maps API'],
      category: 'Real Estate',
      link: '#'
    },
    {
      id: '4',
      title: 'Learning Management System',
      description: 'Educational platform with course management and interactive learning tools.',
      image: '/src/assets/project4.jpg',
      technologies: ['Angular', 'Django', 'MySQL', 'WebRTC'],
      category: 'Education',
      link: '#'
    },
    {
      id: '5',
      title: 'Financial Dashboard',
      description: 'Real-time financial analytics dashboard with advanced visualization.',
      image: '/src/assets/project5.jpg',
      technologies: ['React', 'D3.js', 'Python', 'Redis'],
      category: 'Finance',
      link: '#'
    },
    {
      id: '6',
      title: 'Social Media Platform',
      description: 'Full-featured social networking platform with real-time messaging.',
      image: '/src/assets/project6.jpg',
      technologies: ['Next.js', 'GraphQL', 'Node.js', 'Socket.io'],
      category: 'Social',
      link: '#'
    }
  ];

  const categories = ['All', 'E-commerce', 'Healthcare', 'Real Estate', 'Education', 'Finance', 'Social'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-lg sm:text-xl text-primary-100 max-w-3xl mx-auto">
              Explore our latest projects and see how we've helped businesses 
              transform their digital presence.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-6 sm:py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 sm:px-6 py-2 rounded-full bg-white text-gray-700 border border-gray-300 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-colors text-sm sm:text-base"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-40 sm:h-48 bg-gray-200 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700"
                  >
                    View Project
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Numbers that speak to our success and commitment
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600 text-sm sm:text-base">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">30+</div>
              <div className="text-gray-600 text-sm sm:text-base">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">15+</div>
              <div className="text-gray-600 text-sm sm:text-base">Industries Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-gray-600 text-sm sm:text-base">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-lg sm:text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Let's work together to bring your ideas to life. Contact us today to discuss your project.
          </p>
          <button className="bg-white text-primary-600 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base">
            Start Your Project
          </button>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
