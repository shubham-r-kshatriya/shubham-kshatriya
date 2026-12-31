import React, { useRef, useState } from 'react';

function MagneticPill({ skill, groupTitle, motionEnabled, onHover }) {
  const pillRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (!motionEnabled) return;
    const el = pillRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setOffset({ x: dx * 0.28, y: dy * 0.34 });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    onHover(null);
  };

  return (
    <span
      ref={pillRef}
      className="skill-pill-interactive"
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 16px)`,
      }}
      onMouseMove={handleMove}
      onMouseEnter={() => onHover({ skill, groupTitle })}
      onMouseLeave={handleLeave}
    >
      <span className="skill-pill-dot" aria-hidden="true" />
      {skill}
    </span>
  );
}

function SkillCell({ group, index, motionEnabled, onHoverSkill }) {
  const cellRef = useRef(null);
  const [local, setLocal] = useState({ x: 50, y: 50, active: false, rx: 0, ry: 0 });

  const handleMove = (e) => {
    const el = cellRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    const nx = px / r.width;
    const ny = py / r.height;

    setLocal({
      x: px,
      y: py,
      active: true,
      rx: motionEnabled ? (0.5 - ny) * 6 : 0,
      ry: motionEnabled ? (nx - 0.5) * 7 : 0,
    });
  };

  const handleLeave = () => {
    setLocal((prev) => ({ ...prev, active: false, rx: 0, ry: 0 }));
  };

  return (
    <div
      ref={cellRef}
      className={`skill-cell-fx ${local.active ? 'is-active' : ''}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        '--mx': `${local.x}px`,
        '--my': `${local.y}px`,
        transform: local.active
          ? `perspective(900px) rotateX(${local.rx.toFixed(2)}deg) rotateY(${local.ry.toFixed(
              2
            )}deg) translateZ(6px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      }}
    >
      {/* Internal warm radial spotlight */}
      <div className="skill-cell-glow" aria-hidden="true" />
      {/* Illuminated top sheen border */}
      <div className="skill-cell-border-glow" aria-hidden="true" />
      {/* Watermark Index */}
      <span className="skill-cell-index" aria-hidden="true">
        0{index + 1}
      </span>

      <div className="skill-cell-content">
        <div className="skill-cell-head">
          <div className="skill-cell-title">{group.title}</div>
          <span className="skill-cell-count">{group.skills.length} tools</span>
        </div>

        <div className="skill-cell-list">
          {group.skills.map((skill) => (
            <MagneticPill
              key={skill}
              skill={skill}
              groupTitle={group.title}
              motionEnabled={motionEnabled}
              onHover={onHoverSkill}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function InteractiveSkills({ groups, motionEnabled }) {
  const gridRef = useRef(null);
  const [gridMouse, setGridMouse] = useState({ x: -500, y: -500, inside: false });
  const [hovered, setHovered] = useState(null);

  const handleGridMove = (e) => {
    const el = gridRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setGridMouse({
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      inside: true,
    });
  };

  return (
    <div className="skills-fx-wrap">
      {/* Live tactile telemetry strip */}
      <div className="skills-status-bar">
        <span className="skills-status-left">
          <i className={`skills-status-dot ${hovered ? 'lit' : ''}`} />
          {hovered ? (
            <>
              {hovered.groupTitle.toUpperCase()} <span className="sep">→</span>{' '}
              <strong>{hovered.skill}</strong>
            </>
          ) : (
            'MOVE CURSOR ACROSS GRID TO INSPECT CAPABILITIES'
          )}
        </span>
        <span className="skills-status-right">
          {groups.reduce((acc, g) => acc + g.skills.length, 0)} SKILLS · {groups.length} DOMAINS
        </span>
      </div>

      {/* Shared Border-Lighting Interactive Grid */}
      <div
        ref={gridRef}
        className={`skills-matrix-fx ${gridMouse.inside ? 'grid-hover' : ''}`}
        onMouseMove={handleGridMove}
        onMouseLeave={() => setGridMouse((p) => ({ ...p, inside: false }))}
        style={{
          '--gx': `${gridMouse.x}px`,
          '--gy': `${gridMouse.y}px`,
        }}
      >
        {/* Cross-cell coral glow riding directly in the 1px grid seams */}
        <div className="skills-seam-glow" aria-hidden="true" />

        {groups.map((group, idx) => (
          <SkillCell
            key={group.title}
            group={group}
            index={idx}
            motionEnabled={motionEnabled}
            onHoverSkill={setHovered}
          />
        ))}
      </div>
    </div>
  );
}
