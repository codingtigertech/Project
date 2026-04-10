import HeroBanner from "@/assets/hero_banner.webp";
import HeroBannerVertical from "@/assets/hero_banner_vertical.webp";

const Banner = () => {
  return (
    <section className="pt-20 flex justify-center">
      <div className="flex justify-center items-center w-full lg:w-[60%] p-5 lg:p-10 cursor-pointer rounded-xl hover:scale-105 transition-all ease-in-out duration-1000 bg-linear-to-br from-primary/20 to-primary-dark/20 border border-border/30 dark:border-primary/40">
        <img
          src={HeroBanner}
          alt="Hero Banner"
          width={800}
          height={339}
          className="hidden md:block rounded-lg object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <img
          src={HeroBannerVertical}
          alt="Hero Banner Vertical"
          width={500}
          height={745}
          className="block md:hidden rounded-lg object-cover"
        />
      </div>
    </section>
  );
};

export default Banner;
