import { Link } from 'react-router-dom';
import { Service } from '../../types';

const ServiceOverview = () => {
  const services: Service[] = [
    {
      id: '1',
      title: 'Custom Web Development',
      description: 'Tailored web applications built to meet your specific business requirements and goals.',
      price: 'Starting at ₹2,32,400',
      link: '/services/web-development',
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
      price: 'Starting at ₹3,71,840',
      link: '/services/ecommerce',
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
      price: 'Starting at ₹4,64,800',
      link: '/services/mobile-apps',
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
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to grow your online presence and drive business results.',
      price: 'Starting at ₹69,720/month',
      link: '/services/digital-marketing',
      features: [
        'SEO optimization',
        'PPC advertising',
        'Social media marketing',
        'Email marketing',
        'Content marketing',
        'Analytics and reporting'
      ]
    },
    {
      id: '5',
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered designs that enhance user experience and drive conversions.',
      price: 'Starting at ₹1,39,440',
      link: '/services/ui-ux-design',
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
      id: '6',
      title: 'Website Maintenance',
      description: 'Ongoing support and maintenance to keep your website running smoothly and securely.',
      price: 'Starting at ₹23,240/month',
      link: '/services/maintenance',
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
      id: '7',
      title: 'Consulting Services',
      description: 'Expert guidance on technology strategy, architecture, and digital transformation.',
      price: 'Starting at ₹6,972/hour',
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
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions to help your business thrive in the digital landscape
          </p>
        </div>
        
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
                <Link 
                  to={service.link || '/contact'}
                  className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors text-center block"
                >
                  {service.link ? 'Learn More' : 'Get Quote'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
