import ServiceCard from "@/components/ServiceCard";
import { content, services } from "@/constant/data";

const Services = () => {
  return (
    <section id="services" className="pt-20 flex flex-col gap-7 items-center">
      <h2 className="text-3xl lg:text-4xl font-medium">
        {content.services.title}
      </h2>

      <p className="max-w-lg text-center lg:text-lg">{content.services.para}</p>

      <div className="columns-1 lg:columns-2 space-y-5 lg:space-x-5">
        {services.map(({ id, icon, title, description }) => (
          <ServiceCard
            key={id}
            title={title}
            description={description}
            Icon={icon}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
