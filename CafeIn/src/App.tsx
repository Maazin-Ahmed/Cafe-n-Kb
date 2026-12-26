import { useLayoutEffect, useRef } from "react";
import { Metadata } from "./Metadata";
import { Link, Routes, Route, useLocation } from "react-router";
import { Footer, Header } from "./components/Layout";
import Menu from "./pages/Menu";
import About from "./pages/About";

import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
export default function App() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    if (hash || previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo(0, 0);
    if (main.current) main.current?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} ref={main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <section className="wrap interim">
                <h1>Page not found</h1>
                <p>We couldn’t find that page.</p>
                <Link className="button" to="/">
                  Back to Cafe!n
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
      <Metadata path={pathname.replace(/\/+$/, "").toLowerCase() || "/"} />
    </>
  );
}
