import { Link } from "react-router";
import { projects } from "../projects.js";
import "./Home.css";

const codeLines = [
  "const eren = { design: true, code: true };",
  "<Projects work={selectedWork} />",
];

function InventoryCover() {
  return (
    <div className="inventory-cover" aria-hidden="true">
      <span className="cover-query">SELECT <b>*</b> FROM</span>
      <span className="cover-table-name">Computer<span>;</span></span>
      <i /><i /><i />
    </div>
  );
}

export default function Home() {
  return (
    <main className="home" id="main-content" tabIndex="-1">
      <section className="home-hero page-width" aria-labelledby="home-title">
        <div className="code-background" aria-hidden="true">
          {codeLines.map(line => <span key={line}>{line}</span>)}
        </div>
        <span className="side-word side-word-left" aria-hidden="true">Code</span>
        <span className="side-word side-word-right" aria-hidden="true">Design</span>
        <div className="hero-center">
          <h1 id="home-title">
            <img className="hero-logo" src={`${import.meta.env.BASE_URL}eren-akbulut-logo.svg`}
              alt="Eren Akbulut — Designer and Web Developer" width="1258" height="350" />
          </h1>
          <p className="mobile-role" aria-hidden="true">Designer · Web developer</p>
          <Link className="explore-link" to="/projects">Explore work</Link>
        </div>
      </section>

      <section className="work-shelf page-width" aria-labelledby="selected-title">
        <h2 className="shelf-title" id="selected-title">Selected work</h2>
        <div className="work-grid">
          {projects.map(project => (
            <Link className="work-card" to={`/projects#${project.id}`} key={project.id}>
              <div className={`work-thumb thumb-${project.id}`}>
                {project.cover ? <img src={project.cover} alt="" /> : <InventoryCover />}
              </div>
              <h3>{project.name}</h3>
              <p>{project.discipline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section page-width" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About me<span>.</span></h2>
        <div>
          <p>I’m Eren, a Graphic Design and Web Development student at Jönköping University in Sweden.</p>
          <p>I like working on both sides of a project. For Velora, that meant drawing a logo that could carry two different wrappers. For Computer Inventory, it meant following a click in the browser all the way to a record in SQLite.</p>
          <Link className="text-link" to="/projects">See my projects</Link>
        </div>
      </section>
    </main>
  );
}

