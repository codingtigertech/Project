export const toggleTheme = () => {
  const darkMode = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", darkMode ? "dark" : "light");
};

export const checkTheme = () => {
  const theme = localStorage.getItem("theme");
  document.documentElement.classList.toggle("dark", theme === "dark");
};
