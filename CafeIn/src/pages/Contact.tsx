import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Directions, VisitDetails, WhatsApp } from "../components/VisitDetails";
import { business as b } from "../data/business";
import { Instagram } from "../components/Layout";

export function Visit() {
  return (
    <section className="visit bg-surface">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2>Visit {b.name}</h2>
          <VisitDetails />
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Directions />
          <WhatsApp />
        </div>
      </div>
    </section>
  );
}
export default function Contact() {
  const [load, setLoad] = useState(false);
  return (
    <section className="wrap page">
      <h1>
        Visit <em>{b.name}</em>
      </h1>
      <div className="contact">
        <div>
          <h2>Find the café</h2>
          <address className="mt-4">{b.address}</address>
          <p>
            Directions take you to Filli Bites. Look for {b.name} next door.
          </p>
          <Directions />
          <a className="action mt-4" href={b.google}>
            View on Google <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>
        <div>
          <h2>Orders and hours</h2>
          {b.hours.length ? (
            b.hours.map((line) => <p key={line}>{line}</p>)
          ) : (
            <p>
              Call for today’s opening hours, or send your order on WhatsApp.
            </p>
          )}
          <a href={"tel:" + b.telephone} className="action">
            Call {b.phone}
          </a>
          <WhatsApp />
          <Instagram>Follow Cafe!n on Instagram</Instagram>
        </div>
      </div>
      {b.mapEmbed &&
        (load ? (
          <iframe
            className="map"
            src={b.mapEmbed}
            title="Cafe!n location on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <button className="action" onClick={() => setLoad(true)}>
            Load Google Maps
          </button>
        ))}
    </section>
  );
}
