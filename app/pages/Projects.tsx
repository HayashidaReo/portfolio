import { Link } from "react-router";
import { Arrow } from "../components/Arrow";
import { Meta } from "../components/Meta";
import { archive, studyNote } from "../content/projects";
import { sections } from "../content/entries";
import { paths } from "../site/paths";
import s from "./Projects.module.css";

const icons = {
  portfolio: "M3 5h26v22H3zM3 11h26M7 8h2m2 0h2m-1 7-4 4 4 4m8-8 4 4-4 4",
  link: "M16 3a4 4 0 1 0 .01 0M7 20a4 4 0 1 0 .01 0M25 20a4 4 0 1 0 .01 0M14 11l-5 9m9-9 5 9M11 24h10",
  flima: "M5 10h22l2 18H3zM11 14V8a5 5 0 0 1 10 0v6",
  country: "M16 3a13 13 0 1 0 .01 0M16 3a6 13 0 1 0 .01 0M4 12h24M4 20h24",
  numbers: "M13 4 8 28M24 4l-5 24M5 12h24M3 20h24",
  memo: "M25 17v10H4V6h12M10 21l2-6L24 3l5 5-12 12-7 1Zm11-15 5 5",
  stop: "M16 7a11 11 0 1 0 .01 0M13 3h6m-3 0v4m0 5v6l4 3M25 10l2-2",
  studynote: "M4 5q6-2 12 2 6-4 12-2v21q-6-2-12 2-6-4-12-2ZM16 7v21",
};
export default function Projects() {
  const [name, , description] = sections.projects;
  return (
    <div className={s.page}>
      <Meta name={name} description={description} />
      <header>
        <small>Personal projects</small>
        <h1>{name}</h1>
        <p>{description}</p>
      </header>
      <Link className={s.feature} to={paths[studyNote.detail]}>
        <div>
          <small>iOS / Android</small>
          <h2>{studyNote.name}</h2>
          <p>{studyNote.description}</p>
          <span>
            アプリと開発の背景を見る <Arrow direction="right" />
          </span>
        </div>
        <img src={studyNote.cover} width="600" height="440" alt="" />
      </Link>
      <section className={s.more} id="more">
        <h2>その他の作品</h2>
        <div className={s.grid}>
          {archive.map((project) => (
            <article key={project.id} id={project.id}>
              <div className={s.row}>
                <svg
                  viewBox="0 0 32 32"
                  width="32"
                  height="32"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d={icons[project.id]} />
                </svg>
                <span>{project.period}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <small>{project.tech}</small>
            </article>
          ))}
        </div>
      </section>
      <Link className={s.contact} to={paths.contact}>
        開発について相談する <Arrow />
      </Link>
    </div>
  );
}
