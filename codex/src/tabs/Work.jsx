import ProjectCard from "@/components/ProjectCard";
import { content, projects } from "@/constant/data";

const Work = () => {
  return (
    <section id="work" className="pt-20 flex flex-col gap-7 items-center">
      <h2 className="text-3xl lg:text-4xl font-medium">
        {content.projects.heading}
      </h2>

      <p className="max-w-lg text-center lg:text-lg">{content.projects.para}</p>

      <div className="space-y-10 lg:space-x-5 max-w-5xl columns-1 lg:columns-2">
        {projects.map(({ id, title, description, link, img }) => (
          <ProjectCard
            key={id}
            title={title}
            description={description}
            link={link}
            img={img}
          />
        ))}
      </div>
    </section>
  );
};

export default Work;
