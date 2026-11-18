import ServiceItem from "../PopularItem/ServiceItem.jsx";

function ServiceGrid({ services }) {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
                <ServiceItem
                    key={service.id}
                    id={service.id}
                    name={service.name}
                    image={service.image}
                    price={service.price}
                    category={service.category}
                    available={service.available}
                />
            ))}
        </div>
    );
}

export default ServiceGrid;