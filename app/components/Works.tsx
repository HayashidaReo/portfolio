import { Link } from "react-router";
import { paths } from "../site/paths";
import type { Entry } from "../content/entries";
import s from "./Works.module.css";
import { Arrow } from "./Arrow";
export function Works({ items }: { items: Entry[] }) {
  return (
    <div className={s.list}>
      {items.map((item) =>
        item.detail ? (
          <Link className={s[item.id]} key={item.id} to={paths[item.detail]}>
            <div className={s.art} aria-hidden>
              <img src={item.cover} alt="" loading="lazy" />
              <span>{item.name}</span>
            </div>
            <small>{item.label}</small>
            <h3>
              {item.name} <Arrow />
            </h3>
            <p>{item.description}</p>
          </Link>
        ) : (
          <article key={item.id} id={item.id}>
            {item.period && <small>{item.period}</small>}
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </article>
        ),
      )}
    </div>
  );
}
