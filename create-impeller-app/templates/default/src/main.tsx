import { Router } from "impeller";
import { About, Counters, Home, NotFound, User } from "./pages";

// Create router instance
const router = new Router({
  routes: {
    "/": Home,
    "/about": About,
    "/counters": Counters,
    "/users/:id": User,
  },
  container: document.getElementById("app")!,
  notFound: NotFound,
  onNotFound: (path) => {
    console.log(`404: Route not found - ${path}`);
  },
});

// Start the router
router.start();
