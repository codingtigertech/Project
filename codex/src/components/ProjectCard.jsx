import { ExternalLink } from "lucide-react";

const ProjectCard = ({ title, description, img, link }) => {
  return (
    <div className="flex flex-col gap-5 break-inside-avoid">
      <div className="dark:bg-white/70 dark:p-3 rounded-lg">
        <img
          src={img}
          alt={title}
          className="rounded-lg object-cover w-full h-auto aspect-[2.16] lg:h-60"
        />
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-primary dark:hover:text-primary-light hover:underline transition-all ease-in-out duration-300 flex items-center gap-3"
      >
        <h2 className="font-medium text-xl">{title}</h2>
        <ExternalLink />
      </a>

      <h3 className="lg:line-clamp-2">{description}</h3>
    </div>
  );
};

export default ProjectCard;
