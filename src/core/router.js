/**
 * YUJIRO — Router SPA ultra-léger
 */

const routes = new Map();
let currentRoute = null;
let onNavigateCallback = null;

export function register(path, handler) {
  routes.set(path, handler);
}

export function navigate(path) {
  if (!routes.has(path)) {
    console.warn(`Route inconnue : ${path}`);
    return;
  }
  currentRoute = path;
  window.location.hash = path;
  const handler = routes.get(path);
  handler();
  if (onNavigateCallback) onNavigateCallback(path);
}

export function onNavigate(cb) {
  onNavigateCallback = cb;
}

export function getCurrentRoute() {
  return currentRoute;
}

export function initRouter(defaultRoute = 'home') {
  window.addEventListener('hashchange', () => {
    const path = window.location.hash.slice(1) || defaultRoute;
    if (routes.has(path)) {
      navigate(path);
    }
  });

  const initial = window.location.hash.slice(1) || defaultRoute;
  navigate(initial);
}
