import { MapPin, MessageCircle, Phone } from "lucide-react";
import { business as b } from "../data/business";
export function VisitDetails() {
  return (
    <div className="details">
      <address>{b.address}</address>
      {b.hours.map((line) => (
        <div key={line}>{line}</div>
      ))}
      <a className="action" href={"tel:" + b.telephone}>
        <Phone size={17} aria-hidden />
        {b.phone}
      </a>
    </div>
  );
}
export function Directions({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "action" : "button"}
      href={b.directions}
      aria-label="Get directions to Filli Bites, next to Cafe!n"
    >
      <MapPin size={18} aria-hidden />
      {compact ? "Directions" : "Get directions"}
    </a>
  );
}
export function WhatsApp({ primary = false }: { primary?: boolean }) {
  return (
    <a className={primary ? "button" : "action"} href={b.whatsapp}>
      <MessageCircle size={18} aria-hidden />
      Order on WhatsApp
    </a>
  );
}
