import ServiceHero from '../../components/services/ServiceHero';
import ServiceOverview from '../../components/services/ServiceOverview';
import ServiceProcess from '../../components/services/ServiceProcess';
import ServiceCTA from '../../components/services/ServiceCTA';

const ServicesLanding = () => {
  return (
    <div className="min-h-screen">
      <ServiceHero />
      <ServiceOverview />
      <ServiceProcess />
      <ServiceCTA />
    </div>
  );
};

export default ServicesLanding;
