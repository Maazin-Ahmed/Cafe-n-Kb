import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Directions, WhatsApp } from "../components/VisitDetails";
import { Photo } from "../components/Photo";
import { arch, photos } from "../data/gallery";
import { business } from "../data/business";
import { categories, items, rupees } from "../data/menu";
import { Visit } from "./Contact";

const suggestions = [
  "Special tea",
  "Bun masala omelette",
  "Bun maska",
  "Masala Maggie",
  "Chicken biryani",
];
export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="copy">
          <h1>
            Tea, buns &amp;
            <br />
            <em>Friday biryani.</em>
          </h1>
          <p>
            Meet at {business.name} in Kausar Baugh, Pune, for a cup of chai,
            bun maska or a plate of kheema.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="button" to="/menu">
              Explore menu <ArrowRight size={18} aria-hidden />
            </Link>
            <Directions compact />
          </div>
        </div>
        <figure className="poster">
          <Photo
            photo={arch}
            priority
            sizes="(min-width: 1440px) 704px, (min-width: 768px) 49vw, 92vw"
          />
          <div>
            {photos.slice(1, 4).map((photo) => (
              <Photo
                key={photo.id}
                photo={photo}
                priority
                sizes="(min-width: 768px) 16vw, 30vw"
              />
            ))}
          </div>
        </figure>
      </section>
      <section className="wrap preview border-t border-line">
        <div>
          <h2>On the menu</h2>
          <p>Start with breakfast or see what’s cooking this Friday.</p>
          <WhatsApp />
        </div>
        <div>
          {categories.map((c, i) => {
            const sample = items.find(
              (item) =>
                item.categoryId === c.id && item.name === suggestions[i],
            );
            return (
              <Link
                key={c.id}
                className="category-link"
                to={"/menu?category=" + c.id}
              >
                <span>{c.name}</span>
                {sample?.price !== undefined && (
                  <small>
                    {sample.name} · {rupees.format(sample.price)}
                    {sample.secondPrice &&
                      " / " + rupees.format(sample.secondPrice)}
                  </small>
                )}
                <ArrowRight size={20} aria-hidden />
              </Link>
            );
          })}
        </div>
      </section>
      <Visit />
    </>
  );
}
