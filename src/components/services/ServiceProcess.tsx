const ServiceProcess = () => {
  const processSteps = [
    {
      step: 1,
      title: 'Discovery',
      description: 'We understand your requirements, goals, and target audience to create a solid foundation.',
      icon: '🔍'
    },
    {
      step: 2,
      title: 'Planning',
      description: 'We create a detailed project plan, timeline, and technical architecture for your solution.',
      icon: '📋'
    },
    {
      step: 3,
      title: 'Development',
      description: 'Our team builds your solution using modern technologies and best practices.',
      icon: '💻'
    },
    {
      step: 4,
      title: 'Launch',
      description: 'We deploy your solution and provide ongoing support to ensure its success.',
      icon: '🚀'
    }
  ];

  return (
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
          {processSteps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceProcess;
