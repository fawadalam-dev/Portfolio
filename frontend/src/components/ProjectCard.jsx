import { ArrowDownRight, ArrowUpRight, Github, LockKeyhole } from "lucide-react";

function ProjectArtwork({ id }) {
  if (id === "agromart") {
    return (
      <div className="artwork artwork-agro" aria-label="Illustrated preview of an agricultural marketplace">
        <div className="mini-window">
          <div className="mini-topbar"><i /><i /><i /><span>agromart.pk</span></div>
          <div className="mini-store">
            <div className="mini-store-nav"><b>agro<span>mart</span></b><small>Seeds　Tools　Produce</small><span className="mini-pill">Marketplace</span></div>
            <div className="produce-scene"><span>🌾</span><span>🥬</span><span>🍊</span></div>
            <div className="mini-caption"><small>GROW BETTER, TOGETHER</small><b>From the farm<br />to your table.</b><i>Explore marketplace ↗</i></div>
            <div className="produce-cards"><span /><span /><span /></div>
          </div>
        </div>
        <div className="artwork-tag">A marketplace for agriculture</div>
      </div>
    );
  }

  if (id === "melody") {
    return (
      <div className="artwork artwork-melody" aria-label="Illustrated preview of a music streaming interface">
        <div className="music-player">
          <div className="music-sidebar"><b>◖ soundwave</b><span>DISCOVER</span><i>⌂　Home</i><i>⌕　Search</i><i>▤　Your library</i><span>YOUR PLAYLISTS</span><i>＋　Late night</i><i>＋　Focus flow</i></div>
          <div className="music-main"><small>GOOD EVENING</small><h3>Find your<br />next feeling.</h3><div className="album-art"><span>♫</span></div><div className="track-line"><b>Quiet Corners</b><small>MelodyStream Mix</small></div><div className="equalizer"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="player-controls">◀　<span>▶</span>　▶</div></div>
        </div>
        <div className="artwork-tag">Music, made personal</div>
      </div>
    );
  }

  return (
    <div className="artwork artwork-tiny" aria-label="Illustrated preview of a URL shortening interface">
      <div className="tiny-window">
        <div className="tiny-header"><span>tiny<span>url</span></span><i>Dashboard</i><i>Links</i><b>FA</b></div>
        <div className="tiny-content"><small>LINK MANAGEMENT</small><h3>Short links.<br /><span>Clear overview.</span></h3><div className="tiny-input">https://your-long-url.com/your-page <b>Shorten URL ↗</b></div><div className="tiny-stats"><span><small>TOTAL LINKS</small><b>Organized</b></span><span><small>LINK HISTORY</small><b>All in one place</b></span></div><div className="tiny-row"><i /><span>your-short-link</span><small>Link history</small><b>↗</b></div></div>
      </div>
      <div className="artwork-tag">Links, without the clutter</div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  return (
    <article className={`project-card project-${project.id}`}>
      <ProjectArtwork id={project.id} />
      <div className="project-content">
        <div className="project-title-row">
          <div><span className="project-number">{project.number}</span><h3>{project.name}</h3></div>
          <ArrowDownRight aria-hidden="true" size={20} />
        </div>
        <p>{project.description}</p>
        <div className="tech-list">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-links">
          {project.demoUrl ? (
            <a className="text-link" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>
          ) : (
            <span className="text-link unavailable"><LockKeyhole size={14} /> Demo not provided</span>
          )}
          {project.githubUrl ? (
            <a className="text-link text-link-muted" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={14} /></a>
          ) : (
            <span className="text-link text-link-muted unavailable"><Github size={15} /> Code link not provided</span>
          )}
        </div>
      </div>
    </article>
  );
}
