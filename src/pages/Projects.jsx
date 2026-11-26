import { Link } from "react-router";
import Artwork from "../components/Artwork.jsx";
import InventoryPreview from "../components/InventoryPreview.jsx";
import { projects } from "../projects.js";
import "./Projects.css";

function Project({ project, children }) {
  return (
    <section className="project" id={project.id} aria-labelledby={`title-${project.id}`}>
      <header className="project-heading">
        <div>
          <p className="project-discipline">{project.discipline}</p>
          <h2 id={`title-${project.id}`}>{project.name}</h2>
        </div>
        <p className="project-description">{project.description}</p>
      </header>
      {children}
    </section>
  );
}

export default function Projects() {
  return (
    <main className="projects-page page-width" id="main-content" tabIndex="-1">
      <header className="projects-intro">
        <h1>Projects<span>.</span></h1>
        <p>A closer look at the work, from the first design decision to the finished piece.</p>
        <nav className="project-index" aria-label="Jump to a project">
          {projects.map(project => <Link key={project.id} to={`#${project.id}`}>{project.name}</Link>)}
        </nav>
      </header>

      <Project project={projects[0]}>
        <div className="wrapper-pair">
          <Artwork file="velora/mockup-1" alt="Cream Velora dark chocolate sleeve, shown front and back"
            caption="Dark Chocolate · 70% cacao" width={1449} height={1085} />
          <Artwork file="velora/mockup-2" alt="Dark brown sleeve with a burnt-orange band and a matching seal"
            caption="Orange & Cacao Nibs" width={1449} height={1085} />
        </div>
        <div className="process-note">
          <h3>One mark, two wrappers</h3>
          <p>I drew a leaf into the V so the ingredient reference lives in the logo itself. On the dark chocolate sleeve, the cream background leaves room for a cacao illustration. For orange and cacao nibs, I kept the mark and type in place and used a diagonal band of burnt orange to distinguish the flavour.</p>
        </div>
        <div className="identity-grid">
          <Artwork file="velora/veloraLogo" className="identity-logo" alt="Velora leaf monogram above its serif wordmark"
            caption="Logo & wordmark" width={1009} height={1000} />
          <Artwork file="velora/veloraTypo" className="identity-type" alt="Type study showing the Velora lockup and Palatino Linotype"
            caption="Typography" width={2481} height={3508} />
          <Artwork file="velora/coloPalete" className="identity-palette" alt="Chocolate brown, cream, burnt orange and warm tan swatches"
            caption="Colour palette" width={8000} height={4500} />
        </div>
      </Project>

      <Project project={projects[1]}>
        <div className="poster-layout">
          <Artwork file="afterdark-poster" className="poster-art" alt="Cream moon and oversized After Dark lettering on a navy night market poster"
            caption="After Dark Night Market · Event poster" width={1054} height={1492} />
          <div className="process-note">
            <h3>Reading it from the street</h3>
            <p>I set “After Dark” in two tight lines and placed the moon behind the lettering so the title and image read as a single shape. Cream against navy gives it contrast from a distance.</p>
            <p>Up close, the horizontal rules break out the practical details. Small orange stars carry the night-sky theme into the empty space without competing with the event name.</p>
          </div>
        </div>
      </Project>

      <Project project={projects[2]}>
        <Artwork file="crank/crank-1" alt="Crank homepage with an orange booking button alongside a workshop photograph"
          caption="Desktop homepage" width={1904} height={841} />
        <div className="process-note">
          <h3>From a broken bike to a booking</h3>
          <p>I put the booking button beside the headline so someone with a broken bike can get straight to it. For someone still deciding, the services and workshop photos explain what the shop does. On mobile, the booking button moves above the photo so it stays easy to reach.</p>
        </div>
        <div className="crank-gallery">
          <div className="crank-desktop">
            <Artwork file="crank/crank-2" alt="Three bicycle repair service options on a dark background"
              caption="Service choices" width={1904} height={648} />
            <Artwork file="crank/crank-3" alt="Workshop introduction next to a black-and-white repair photo"
              caption="Inside the workshop" width={1904} height={660} />
            <Artwork file="crank/crank-4" alt="Repair request panel open over the homepage"
              caption="Booking panel" width={1904} height={908} />
          </div>
          <Artwork file="crank/crank-mobile" className="crank-mobile" alt="Mobile version with the headline and booking button above the repair photo"
            caption="Mobile homepage" width={420} height={868} />
        </div>
      </Project>

      <Project project={projects[3]}>
        <InventoryPreview />
        <div className="process-note">
          <h3>Following a click to the database</h3>
          <div>
            <p>I separated the list, the selected computer and the add form into React components. In the full app, clicking a model sends its ID to Express. The server looks up that one record in SQLite, and React displays the specifications below the list.</p>
            <p>The form sends the machine’s details as JSON. Express uses a parameterised SQL statement to save it. Deleting a machine also goes through the API, then the interface reloads the inventory.</p>
            <a className="text-link" href="https://github.com/Mesmedure/computer-inventory">View source on GitHub</a>
          </div>
        </div>
      </Project>
    </main>
  );
}
