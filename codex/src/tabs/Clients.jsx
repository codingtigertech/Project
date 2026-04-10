import { companies, content } from "@/constant/data";
import React from "react";

const Clients = () => {
  return (
    <section
      id="testimonials"
      className="pt-20 flex flex-col items-center gap-5 lg:gap-10"
    >
      <h2 className="text-xl">{content.testimonial.heading}</h2>

      <div className="flex items-center justify-center gap-5 lg:justify-between lg:gap-10 flex-wrap">
        {companies.map(({ id, title, img }) => (
          <img
            key={id}
            src={img}
            alt={title}
            width={96}
            height={24}
            className="animate-pulse"
            style={{ animationDelay: `${id * 0.5}s` }}
          />
        ))}
      </div>
    </section>
  );
};

export default Clients;
