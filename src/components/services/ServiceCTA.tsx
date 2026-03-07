import { Link } from 'react-router-dom';

const ServiceCTA = () => {
  return (
    <section className="bg-primary-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
          Contact us today for a free consultation and let's discuss how we can help your business grow.
        </p>
        <div className="space-x-4">
          <Link 
            to="/contact" 
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
          <Link 
            to="/portfolio" 
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceCTA;
