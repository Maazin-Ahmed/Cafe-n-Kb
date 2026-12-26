import { useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "react-router";
import { Search } from "lucide-react";
import { WhatsApp } from "../components/VisitDetails";

import {
  categories,
  filterMenu,
  items,
  menuDocument,
  rupees,
  type MenuItem,
} from "../data/menu";

const dietary = {
  veg: "Vegetarian",
  "non-veg": "Non-vegetarian",
  egg: "Contains egg",
};
export function MenuRow({ item }: { item: MenuItem }) {
  return (
    <li className="dish">
      {item.image && (
        <img src={item.image} width="72" height="72" alt="" loading="lazy" />
      )}
      <div className="grow">
        <h3>{item.name}</h3>
        {item.description && <p>{item.description}</p>}
        {item.dietaryType && <small>{dietary[item.dietaryType]}</small>}
        {item.allergens && <small>Allergens · {item.allergens}</small>}
        {item.isAvailable === false && <small>Currently unavailable</small>}
      </div>
      {item.price !== undefined && (
        <span>
          {rupees.format(item.price)}
          {item.secondPrice !== undefined &&
            " / " + rupees.format(item.secondPrice)}
        </span>
      )}
    </li>
  );
}

export default function Menu() {
  const all = useRef<HTMLButtonElement>(null);
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const groups = categories.filter((c) =>
    items.some((i) => i.categoryId === c.id),
  );
  const selected = useSyncExternalStore(
    () => () => {},
    () => params.get("category"),
    () => null,
  );
  const category = groups.find((c) => c.id === selected)?.id ?? "";
  const results = filterMenu(items, category, query);
  const select = (id: string) =>
    setParams(id ? { category: id } : {}, { preventScrollReset: true });
  return (
    <section className="wrap page">
      <h1>
        The <em>menu</em>
      </h1>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 mt-4">
        <WhatsApp primary />
        <a
          className="action"
          href={menuDocument}
          target="_blank"
          rel="noopener noreferrer"
        >
          View original menu (PNG)
        </a>
      </div>
      <div className="tools">
        <div className="filters" role="group" aria-label="Menu categories">
          <button ref={all} aria-pressed={!category} onClick={() => select("")}>
            All
          </button>
          {groups.map((c) => (
            <button
              key={c.id}
              aria-pressed={category === c.id}
              onClick={() => select(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
        {items.length >= 8 && (
          <label className="search">
            <Search size={20} aria-hidden />
            <input
              type="search"
              aria-label="Search menu by item name"
              placeholder="Search menu"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-4 my-4">
        <span role="status">
          {results.length
            ? results.length + " " + (results.length === 1 ? "item" : "items")
            : "No matching items. Try another search or category."}
        </span>
        {(query || category) && (
          <button
            className="action"
            onClick={() => {
              all.current?.focus();
              setQuery("");
              select("");
            }}
          >
            Reset filters
          </button>
        )}
      </div>
      <div className="menu-list">
        {groups.map((group) => {
          const matches = results.filter((i) => i.categoryId === group.id);
          return matches.length ? (
            <section key={group.id}>
              <h2>{group.name}</h2>
              <ul>
                {matches.map((item) => (
                  <MenuRow key={item.id} item={item} />
                ))}
              </ul>
            </section>
          ) : null;
        })}
      </div>
    </section>
  );
}
