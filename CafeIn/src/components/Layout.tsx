import { Directions, VisitDetails } from "./VisitDetails";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { business, navigation } from "../data/business";

function Wordmark() {
  return (
    <Link
      className="wordmark inline-flex items-center gap-2"
      to="/"
      aria-label="Cafe!n home"
    >
      <img width="40" height="40" src="/mark.svg" alt="" />
      <span>CAFE!N</span>
    </Link>
  );
}
function Navigation({
  label,
  onSelect,
}: {
  label: string;
  onSelect?: () => void;
}) {
  return (
    <nav aria-label={label}>
      {navigation.map(({ path, title }) => (
        <NavLink key={path} to={path} onClick={onSelect}>
          {title}
        </NavLink>
      ))}
    </nav>
  );
}
export function Instagram({ children = "Instagram" }: { children?: string }) {
  return (
    <a
      className="action"
      href={business.instagram}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={18} aria-hidden />
    </a>
  );
}
export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const location = useLocation();
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    const close = () => dialog.current?.close();
    close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [location]);
  return (
    <header className="border-b border-line">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap bar flex items-center justify-between">
        <Wordmark />
        <Navigation label="Main" />
        <Directions />
        <button
          className="toggle"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu aria-hidden />
        </button>
      </div>
      <dialog ref={dialog} aria-label="Site navigation">
        <div className="wrap">
          <div className="bar flex items-center justify-between">
            <Wordmark />
            <button
              className="toggle"
              aria-label="Close navigation"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
          <Navigation label="Mobile" onSelect={() => dialog.current?.close()} />
          <Instagram />
        </div>
      </dialog>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <Wordmark />
        <Navigation label="Footer" />
        <Instagram />
      </div>
      <p className="mt-6 text-muted">{business.tagline}</p>
      <VisitDetails />
      <Directions compact />
      <p className="mt-6 text-sm text-muted">
        © {new Date().getFullYear()} {business.name}
      </p>
    </footer>
  );
}
