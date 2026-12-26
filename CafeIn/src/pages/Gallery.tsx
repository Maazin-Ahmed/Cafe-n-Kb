import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Instagram } from "../components/Layout";
import { Photo } from "../components/Photo";
import { photos } from "../data/gallery";

const groups = [...new Set(photos.map((p) => p.category))];
export default function Gallery() {
  const [group, setGroup] = useState("");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const visible = photos.filter((p) => !group || p.category === group);
  const active = index === null ? null : visible[index];
  function move(delta: number) {
    setIndex((i) =>
      i === null ? null : (i + delta + visible.length) % visible.length,
    );
  }
  return (
    <section className="wrap page">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1>Gallery</h1>
        <Instagram>See Cafe!n on Instagram</Instagram>
      </div>
      <p>Artwork from the café’s ordering poster.</p>
      <div
        className="filters my-6"
        role="group"
        aria-label="Gallery categories"
      >
        {["", ...groups].map((g) => (
          <button
            key={g}
            aria-pressed={g === group}
            onClick={() => setGroup(g)}
          >
            {g || "All"}
          </button>
        ))}
      </div>
      <span role="status" className="sr-only">
        {visible.length} images
      </span>
      <div className="gallery">
        {visible.map((photo, i) => (
          <button
            key={photo.id}
            className={photo.id === "order" ? "poster-tile" : undefined}
            aria-haspopup="dialog"
            onClick={(e) => {
              opener.current = e.currentTarget;
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Photo
              photo={photo}
              priority={i === 0}
              sizes={
                i === 0
                  ? "(min-width: 768px) 54vw, 92vw"
                  : "(min-width: 768px) 36vw, 46vw"
              }
            />
          </button>
        ))}
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Gallery viewer"
        onClose={() => {
          setIndex(null);
          opener.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="flex items-center justify-between">
          <span aria-live="polite">
            {index !== null && index + 1 + " / " + visible.length}
          </span>
          <button
            aria-label="Close image"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden />
          </button>
        </div>
        {active && (
          <>
            <Photo photo={active} priority sizes="92vw" />
            <div className="viewer-controls">
              {visible.length > 1 && (
                <button aria-label="Previous image" onClick={() => move(-1)}>
                  <ArrowLeft aria-hidden />
                </button>
              )}
              <span aria-live="polite">{active.alt}</span>
              {visible.length > 1 && (
                <button aria-label="Next image" onClick={() => move(1)}>
                  <ArrowRight aria-hidden />
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
