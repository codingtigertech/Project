import { content } from "@/constant/data";
import HeroBlob from "@/assets/hero_blob.svg";

const Hero = () => {
  return (
    <section id="home" className="pt-20 flex flex-col items-center gap-10">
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
