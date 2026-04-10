import { useEffect } from "react";
import { checkTheme } from "@/constant/functions";
import Navbar from "@/components/Navbar";
import Hero from "@/tabs/Hero";
import Banner from "@/tabs/Banner";
import Clients from "@/tabs/Clients";

const App = () => {
  useEffect(() => {
    checkTheme();
  }, []);

  return (
    <main
      className="p-5 lg:px-10 min-h-screen overflow-x-hidden text-text-tertiary dark:bg-bg-primary 
      dark:text-text-primary"
    >
      <Navbar />
      <Hero />
      <Banner />
      <Clients />
    </main>
  );
};

export default App;
