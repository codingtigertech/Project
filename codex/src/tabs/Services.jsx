import ServiceCard from "@/components/ServiceCard";
import { content } from "@/constant/data";

const Services = () => {
  return (
    <section id="services" className="pt-20 flex flex-col gap-7 items-center">
      <h2 className="text-3xl lg:text-4xl font-medium">
        {content.services.title}
      </h2>

      <p className="max-w-lg text-center lg:text-lg">{content.services.para}</p>

      <div>
        <ServiceCard />
      </div>
    </section>
  );
};

export default Services;
