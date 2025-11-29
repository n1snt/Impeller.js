import "./styles/index.css";
import { Router } from "impeller";
import { Home } from "./pages";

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
