import { content, team } from "@/constant/data";
import HeroBlob from "@/assets/hero_blob.svg";

const Hero = () => {
  return (
    <section id="home" className="pt-20 flex flex-col items-center gap-10">
      <div className="flex gap-3 items-center py-3 px-6 w-max rounded-full hover:scale-105 transition-all ease-in-out duration-1000 cursor-pointer glow-border">
        <div className="flex items-center">
          {team?.slice(0, 4).map(({ id, img }, index) => (
            <img
              key={id}
              src={img}
              alt="Multi-Image"
              className={`w-7 h-7 rounded-full border border-white`}
              style={{ marginLeft: index === 0 ? 0 : -8 }}
            />
          ))}
        </div>
        <p>Trusted by 10k+ People.</p>
      </div>

      <h1 className="text-6xl lg:text-7xl max-w-4xl text-center">
        {content.main.heading.start}{" "}
        <span
          className="bg-linear-to-r 
        from-primary-dark to-primary-light 
        bg-clip-text text-transparent"
        >
          {content.main.heading.highlight}
        </span>{" "}
        {content.main.heading.end}
      </h1>

      <p className="text-lg max-w-md text-center relative">
        <span>{content.main.para}</span>
        <img
          src={HeroBlob}
          alt="Hero Blob"
          className="w-full absolute -top-36 left-20 blur-3xl"
        />
      </p>
    </section>
  );
};

export default Hero;
