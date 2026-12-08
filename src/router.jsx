import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const RouterContext = createContext(null);
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

function currentPath() {
  const { pathname } = window.location;
  const path = pathname.startsWith(basePath + '/') ? pathname.slice(basePath.length) : pathname;
  return path.replace(/\/+$/, '') || '/';
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onPop = () => setPath(currentPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    const href = basePath + to;
    if (href !== window.location.pathname) {
      window.history.pushState({}, '', href);
      setPath(currentPath());
      window.scrollTo(0, 0);
    }
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRoute() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRoute must be used within a RouterProvider');
  return ctx;
}

// Minimal <Link> — behaves like a real link (ctrl/cmd-click, middle-click still
// open in a new tab) but does a client-side navigation on a plain left click.
export function Link({ to, className, children, onClick, ...rest }) {
  const { navigate } = useRoute();
  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={basePath + to} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
