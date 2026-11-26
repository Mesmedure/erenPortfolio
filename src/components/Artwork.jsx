import { useRef } from "react";

export default function Artwork({ file, alt, caption, className = "", width, height }) {
  const dialog = useRef(null);
  const fullImage = useRef(null);
  const original = `${import.meta.env.BASE_URL}images/${file}.png`;

  function enlarge(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    fullImage.current.src = original;
    dialog.current.showModal();
  }

  return (
    <figure className={`artwork ${className}`}>
      <a className="art-link" href={original} onClick={enlarge} aria-label={`Enlarge: ${caption}`}>
        <img src={`${import.meta.env.BASE_URL}images/${file}.webp`} alt={alt} width={width} height={height} loading="lazy" />
        <span className="enlarge-mark" aria-hidden="true">+</span>
      </a>
      <figcaption>{caption}</figcaption>
      <dialog className="art-viewer" ref={dialog} aria-label={caption}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="viewer-content">
          <div className="viewer-bar">
            <p>{caption}</p>
            <form method="dialog"><button className="viewer-close">Close</button></form>
          </div>
          <img ref={fullImage} alt={alt} />
          <a className="original-link" href={original} target="_blank" rel="noreferrer">Open full resolution</a>
        </div>
      </dialog>
    </figure>
  );
}

