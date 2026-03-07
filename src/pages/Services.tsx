import { Service } from '../types';

const Services = () => {
  const services: Service[] = [
    {
      id: '1',
      title: 'Custom Web Development',
      description: 'Tailored web applications built to meet your specific business requirements and goals.',
      price: 'Starting at $5,000',
      features: [
        'Custom design and development',
        'Responsive design for all devices',
        'SEO optimization',
        'Content management system',
        'Performance optimization',
        'Security implementation'
      ]
    },
    {
      id: '2',
      title: 'E-commerce Solutions',
      description: 'Complete online stores with payment processing, inventory management, and customer features.',
      price: 'Starting at $8,000',
      features: [
        'Shopping cart and checkout',
        'Payment gateway integration',
        'Product management',
        'Order tracking',
        'Customer accounts',
        'Analytics and reporting'
      ]
    },
    {
      id: '3',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
      price: 'Starting at $10,000',
      features: [
        'iOS and Android apps',
        'Cross-platform development',
        'App store deployment',
        'Push notifications',
        'Offline functionality',
        'API integration'
      ]
    },
    {
      id: '4',
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered designs that enhance user experience and drive conversions.',
      price: 'Starting at $3,000',
      features: [
        'User research and analysis',
        'Wireframing and prototyping',
        'Visual design',
        'User testing',
        'Design systems',
        'Brand guidelines'
      ]
    },
    {
      id: '5',
      title: 'Website Maintenance',
      description: 'Ongoing support and maintenance to keep your website running smoothly and securely.',
      price: 'Starting at $500/month',
      features: [
        'Regular updates and patches',
        'Security monitoring',
        'Performance optimization',
        'Backup management',
        'Content updates',
        'Technical support'
      ]
    },
    {
      id: '6',
      title: 'Consulting Services',
      description: 'Expert guidance on technology strategy, architecture, and digital transformation.',
      price: 'Starting at $150/hour',
      features: [
        'Technology assessment',
        'Architecture planning',
        'Digital strategy',
        'Team training',
        'Code review',
        'Best practices guidance'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Comprehensive web development solutions designed to help your business 
              succeed in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="p-8">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="text-primary-600 font-semibold mb-4">{service.price}</div>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors">
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              How we turn your ideas into reality
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Discovery</h3>
              <p className="text-gray-600">
                We understand your requirements, goals, and target audience to create a solid foundation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Planning</h3>
              <p className="text-gray-600">
                We create a detailed project plan, timeline, and technical architecture for your solution.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Development</h3>
              <p className="text-gray-600">
                Our team builds your solution using modern technologies and best practices.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Launch</h3>
              <p className="text-gray-600">
                We deploy your solution and provide ongoing support to ensure its success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Contact us today for a free consultation and let's discuss how we can help your business grow.
          </p>
          <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;
