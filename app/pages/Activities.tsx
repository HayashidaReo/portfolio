import { Link } from "react-router";
import { entries, sections } from "../content/entries";
import { paths } from "../site/paths";
import { Meta } from "../components/Meta";
import { Works } from "../components/Works";
import { Arrow } from "../components/Arrow";
import s from "./Activities.module.css";

export default function Activities() {
  const [name, label, description] = sections.activities;
  const items = entries.activities;
  return (
    <div className={s.page}>
      <Meta name={name} description={description} />
      <small>{label}</small>
      <h1>{name}</h1>
      <p>{description}</p>
      <section className={s.more} aria-labelledby="camps">
        <h2 id="camps">自然体験とキャンプ</h2>
        <Works items={items.filter((item) => item.detail)} />
      </section>
      <section id="more" className={s.more}>
        <h2>その他の活動</h2>
        <div className={s.grid}>
          {items
            .filter((item) => !item.detail)
            .map((item) => (
              <article key={item.id} id={item.id}>
                {item.id === "resort" && (
                  <figure className={s.landscape}>
                    <img
                      src="/photos/mountains.webp"
                      alt="田園の向こうに広がる山並み"
                      width="960"
                      height="360"
                      loading="lazy"
                    />
                    <figcaption>山梨で撮影した周辺の風景</figcaption>
                  </figure>
                )}
                {item.id === "soccer" && (
                  <img
                    src="/works/soccer.svg"
                    alt=""
                    width="640"
                    height="240"
                    loading="lazy"
                  />
                )}
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </article>
            ))}
        </div>
      </section>
      <Link className={s.contact} to={paths.contact}>
        教育活動について問い合わせる <Arrow />
      </Link>
    </div>
  );
}
