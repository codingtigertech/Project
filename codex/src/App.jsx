import { useEffect } from "react";
import { checkTheme } from "@/constant/functions";
import Navbar from "@/components/Navbar";
import Hero from "@/tabs/Hero";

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
      <Hero/>
    </main>
  );
};

export default App;
