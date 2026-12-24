import { useLocation } from "react-router";
import { categories, entries, sections } from "../content/entries";
import { paths } from "../site/paths";
import { Meta } from "../components/Meta";
import { Works } from "../components/Works";
import s from "./Story.module.css";
export default function Category() {
  const { pathname } = useLocation();
  const id = categories.find(
    (key) => paths[key] === pathname.replace(/\/$/, ""),
  );
  if (!id) throw new Error("Unknown category");
  const [name, label, description] = sections[id];
  return (
    <div className={s.page}>
      <Meta name={name} description={description} />
      <small>{label}</small>
      <h1>{name}</h1>
      <p>{description}</p>
      <section aria-label={name}>
        <Works items={entries[id]} />
      </section>
    </div>
  );
}
