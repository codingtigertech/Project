import TeamCard from "@/components/TeamCard";
import { content, team } from "@/constant/data";

const Team = () => {
  return (
    <section className="pt-20 flex flex-col gap-7 items-center">
      <h2 className="text-3xl lg:text-4xl font-medium">
        {content.team.heading}
      </h2>

      <p className="max-w-lg text-center lg:text-lg">{content.team.para}</p>

      <div className="space-y-5 lg:space-y-10 space-x-3 lg:space-x-5 columns-2 md:columns-3 lg:columns-4 max-w-5xl">
        {team.map(({ id, img, name, designation }) => (
          <TeamCard key={id} img={img} name={name} designation={designation} />
        ))}
      </div>
    </section>
  );
};

export default Team;
