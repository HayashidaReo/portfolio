import { Link } from "react-router";
import { Arrow } from "../components/Arrow";
import { Meta } from "../components/Meta";
import { Works } from "../components/Works";
import { entries, sections } from "../content/entries";
import { paths } from "../site/paths";
import s from "./Professional.module.css";

const projects = entries.professional.filter((item) => item.detail);
const internships = entries.professional.filter((item) => !item.detail);
export default function Professional() {
  const [name, label, description] = sections.professional;
  return (
    <>
      <Meta name={name} description={description} />
      <header className={s.intro}>
        <small>{label}</small>
        <h1>{name}</h1>
        <p>
          食品や雑貨を扱うお店でレジを打ちながら、自分が使っていたシステムの改修を始めました。ここでは、お店での開発と採用管理、日本拳法の大会運営に関わった仕事、インターンでの経験を紹介します。
        </p>
        <nav aria-label="掲載内容">
          <a href="#cases">
            開発実績 <Arrow direction="down" />
          </a>
          <a href="#internships">
            インターン <Arrow direction="down" />
          </a>
        </nav>
      </header>
      <section id="cases" className={s.group}>
        <h2>開発実績</h2>
        <Works items={projects} />
      </section>
      <section id="internships" className={s.group}>
        <h2>インターン</h2>
        <Works items={internships} />
      </section>
      <Link className={s.contact} to={paths.contact}>
        仕事の相談をする <Arrow />
      </Link>
    </>
  );
}
