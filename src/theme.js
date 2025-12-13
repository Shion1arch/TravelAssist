export const setTheme = (theme) => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};

export const loadTheme = () => {
  const saved = localStorage.getItem("theme") || "dark";
  setTheme(saved);
  return saved;
};
