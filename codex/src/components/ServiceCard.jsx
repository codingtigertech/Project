import { useRef } from "react";

const ServiceCard = ({ title, Icon, description }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--x", `${x}px`);
    cardRef.current.style.setProperty("--y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="flex gap-5 lg:items-center p-6 rounded-lg 
    max-w-120 cursor-pointer bg-text-primary 
    dark:bg-black card"
    >
      <span
        className="p-3 border border-border 
      dark:border-text-primary max-h-max rounded-full"
      >
        <Icon className="w-6 h-6" />
      </span>

      <div>
        <h2 className="font-medium max-lg:mb-2">{title}</h2>
        <h3
          className="max-lg:text-sm text-justify 
        lg:line-clamp-3"
        >
          {description}
        </h3>
      </div>
    </div>
  );
};

export default ServiceCard;
