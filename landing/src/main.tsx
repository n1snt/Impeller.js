import { Router } from "impeller";
import { Home } from "./pages";
import "./styles/index.css";

// Initialize dark mode by default (before any rendering)
const savedTheme = localStorage.getItem("theme");
if (!savedTheme || savedTheme === "dark") {
  document.documentElement.classList.add("dark");
}

// Create router instance
const router = new Router({
  routes: {
    "/": Home,
  },
  container: document.getElementById("app")!,
  onNotFound: (path) => {
    console.log(`404: Route not found - ${path}`);
  },
});

// Start the router
router.start();
