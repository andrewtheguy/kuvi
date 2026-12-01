import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import type { Route } from "./+types/root";
import indexStylesheet from "./index.css?url";
import appStylesheet from "./App.css?url";
import { pageMeta } from "./meta";

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/kuvi.svg" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap",
  },
  { rel: "stylesheet", href: indexStylesheet },
  { rel: "stylesheet", href: appStylesheet },
];

// Used only by a page whose route has no meta of its own.
export const meta: Route.MetaFunction = () =>
  pageMeta({
    path: "/",
    title: "kuvi.dev — open-source web apps and native utilities",
    description:
      "A collection of open source web apps and native utilities. Secure transfer, audio tooling, and productivity utilities.",
  });

function navLinkClass(currentPath: string, target: string, exact = false) {
  const active = exact
    ? currentPath === target
    : currentPath.startsWith(target);
  return `nav-link${active ? " active" : ""}`;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        />
        <Meta />
        <Links />
      </head>
      <body>
        <div className="portal">
          <header className="navbar">
            <div className="navbar-container">
              <a href="/" className="navbar-brand">
                <img src="/kuvi.svg" alt="Kuvi" className="navbar-logo" />
                <span className="navbar-title">kuvi.dev</span>
              </a>

              <nav className="nav-menu">
                <a href="/" className={navLinkClass(pathname, "/", true)}>
                  Home
                </a>
                <a
                  href="/platform/web"
                  className={navLinkClass(pathname, "/platform/web")}
                >
                  Web Apps
                </a>
                <a
                  href="/platform/standalone"
                  className={navLinkClass(pathname, "/platform/standalone")}
                >
                  Standalone
                </a>
              </nav>
            </div>
          </header>

          <main className="content">{children}</main>

          <footer className="footer">
            <p>All tools mentioned on the website are open source.</p>
          </footer>
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
