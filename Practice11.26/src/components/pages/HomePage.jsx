import Hero from "../Hero/Hero.jsx";
import PopularCategory from "../PopularItem/PopularCategory.jsx";
import PopulaServices from "../PopularItem/PopularServices.jsx";
import Advantages from "../Advantages/Advantages.jsx";
import { useServices } from "../../hooks/useServices.js";

function HomePage() {
  const { services, loading, error, reload } = useServices();

  return (
    <div>
      <Hero count={loading || error ? null : services.length} />
      <PopularCategory services={services} />
      <PopulaServices
        services={services}
        loading={loading}
        error={error}
        reload={reload}
      />
      <Advantages />
    </div>
  );
}

export default HomePage;
