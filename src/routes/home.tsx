import { platforms } from "../data";
import type { Route } from "./+types/home";
import { pageMeta } from "../meta";

const TITLE = "kuvi.dev — open-source web apps and native utilities";
const DESCRIPTION =
  "A collection of open source web apps and native utilities I actively use for secure transfer, audio, and productivity.";

export const meta: Route.MetaFunction = () =>
  pageMeta({ path: "/", title: TITLE, description: DESCRIPTION });

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1 className="hero-title">kuvi.dev</h1>
        <p className="hero-tagline">
          A collection of open source web apps and native utilities I actively
          use
        </p>
      </div>

      <div className="categories-grid">
        {platforms.map((platform) => (
          <a
            key={platform.id}
            href={`/platform/${platform.id}`}
            className="category-card"
          >
            <div className="category-image-container">
              <img
                src={platform.image}
                alt={platform.title}
                className="category-image"
              />
              <div className="category-overlay"></div>
            </div>
            <div className="category-content">
              <h2>{platform.title}</h2>
              <p>{platform.description}</p>
            </div>
            <div className="category-arrow">→</div>
          </a>
        ))}
      </div>
    </div>
  );
}
