import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { business } from "../data/business";
import { Photo } from "../components/Photo";
import { photos } from "../data/gallery";
export default function About() {
  return (
    <section className="wrap page split">
      <div>
        <h1>
          About <em>{business.name}</em>
        </h1>
        <p>
          Our café is next to Filli Bites in Kausar Baugh, Pune. Join us for a
          half tea and bun maska, or make breakfast a little bigger with egg
          bhurji and a shahi paratha.
        </p>
        <p>
          On Fridays, the menu stretches to dalcha khana, chicken biryani and
          nalli pulav.
        </p>
        <Link className="button" to="/contact">
          Plan your visit <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
      <figure>
        <Photo photo={photos[0]} className="artwork" priority />
        <figcaption>{business.tagline}</figcaption>
      </figure>
    </section>
  );
}
