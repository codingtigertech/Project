import Navbar from "@/components/Navbar";
import { useEffect } from "react";
import { checkTheme } from "@/constant/functions";

const App = () => {
  useEffect(() => {
    checkTheme();
  }, []);

  return (
    <div className="p-5 lg:px-10 dark:bg-bg-primary text-white min-h-screen">
      <Navbar />
    </div>
  );
};

export default App;
