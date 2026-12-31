'use client';
import { useEffect, useRef, useState } from 'react';
import { projects } from '@/data/projects';

export default function Projects({ limit, filters }) {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  useEffect(() => { if (active) dialog.current.showModal(); }, [active]);
  const options = ['All', ...new Set(projects.flatMap((p) => [p.category, p.status]))];
  const list = projects.filter((p) => filter === 'All' || p.category === filter || p.status === filter).slice(0, limit);
  return (
    <>
      {filters && options.map((o) => (
        <button key={o} type="button" className="chip" aria-pressed={o === filter} onClick={() => setFilter(o)}>{o}</button>
      ))}
      <div className="grid">
        {list.map((p) => (
          <button key={p.name} type="button" className="card project" onClick={() => setActive(p)}>
            <img className="photo" src={p.images[0]} alt={p.name} loading="lazy" />
            <strong>{p.name}</strong>
            <span>{p.category}, {p.status.toLowerCase()}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="modal" onClose={() => setActive(null)}>
        {active && (
          <div id="project-body">
            <button type="button" className="chip" onClick={() => dialog.current.close()}>Close</button>
            <div><img className="photo" src={active.images[0]} alt={active.name} /></div>
            <h2>{active.name}</h2>
            <p>{active.category}. {active.status}. {active.location}</p>
            <p>{active.description}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
