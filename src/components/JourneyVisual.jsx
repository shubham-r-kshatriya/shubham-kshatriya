import React from 'react';

export default function JourneyVisual({ type, code, status, footer }) {
  const isUpcoming = type === 'schneider6m';
  const isDone = type === 'nirmiti' || type === 'schneider1';

  return (
    <div className="work-visual">
      <div
        className={`schematic-box ${
          isUpcoming ? 'schematic-upcoming' : isDone ? 'schematic-done' : ''
        }`}
      >
        <div className="schematic-top">
          <span>MILESTONE // {code}</span>
          <span>● {status}</span>
        </div>

        {type === 'schneider6m' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <rect x="20" y="34" width="60" height="52" rx="8" stroke="#ff8c59" strokeWidth="1.6" fill="rgba(255,140,89,0.1)" />
            <rect x="130" y="34" width="60" height="52" rx="8" stroke="#f1eee8" strokeOpacity="0.45" fill="rgba(241,238,232,0.04)" />
            <rect x="240" y="34" width="60" height="52" rx="8" stroke="#ff8c59" strokeWidth="1.6" fill="rgba(255,140,89,0.12)" />
            <line x1="80" y1="60" x2="130" y2="60" stroke="#ff8c59" strokeWidth="1.8" strokeDasharray="4 4" />
            <line x1="190" y1="60" x2="240" y2="60" stroke="#ff8c59" strokeWidth="1.8" />
            <text x="34" y="64" fill="#ff8c59" fontSize="9.5" fontFamily="monospace">JAN 27</text>
            <text x="142" y="64" fill="#f1eee8" fontSize="9.5" fontFamily="monospace">6 MOS</text>
            <text x="252" y="64" fill="#ff8c59" fontSize="9.5" fontFamily="monospace">JUL 27</text>
          </svg>
        )}

        {type === 'nirmiti' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <rect x="34" y="70" width="26" height="32" rx="4" fill="rgba(241,238,232,0.22)" />
            <rect x="78" y="54" width="26" height="48" rx="4" fill="rgba(255,140,89,0.45)" />
            <rect x="122" y="42" width="26" height="60" rx="4" fill="rgba(241,238,232,0.3)" />
            <rect x="166" y="28" width="26" height="74" rx="4" fill="#10b981" fillOpacity="0.65" />
            <polyline
              points="47,62 91,48 135,34 179,22 260,18"
              stroke="#ff8c59"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="260" cy="18" r="4.5" fill="#ff8c59" />
            <text x="218" y="56" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
              SQL · PY
            </text>
            <text x="218" y="74" fill="#f1eee8" fontSize="9" fontFamily="monospace">
              KPI LIVE
            </text>
          </svg>
        )}

        {type === 'schneider1' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <path
              d="M16 90 L64 90 L64 62 L120 62 L120 38 L190 38 L190 26 L300 26"
              stroke="#10b981"
              strokeWidth="2.2"
            />
            <circle cx="190" cy="26" r="5" fill="#10b981" />
            <text x="206" y="46" fill="#f1eee8" fontSize="10" fontFamily="monospace">
              MCB ~85%
            </text>
            <text x="206" y="64" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">
              WEB SERIAL
            </text>
          </svg>
        )}

        {type === 'be' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <circle cx="58" cy="40" r="8" stroke="#ff8c59" strokeWidth="1.8" />
            <circle cx="58" cy="82" r="8" stroke="#f1eee8" strokeOpacity="0.6" strokeWidth="1.6" />
            <circle cx="144" cy="28" r="8" stroke="#f1eee8" strokeOpacity="0.6" strokeWidth="1.6" />
            <circle cx="144" cy="60" r="9" fill="rgba(255,140,89,0.2)" stroke="#ff8c59" strokeWidth="2" />
            <circle cx="144" cy="92" r="8" stroke="#f1eee8" strokeOpacity="0.6" strokeWidth="1.6" />
            <circle cx="236" cy="60" r="14" stroke="#ff8c59" strokeWidth="2" fill="rgba(255,140,89,0.12)" />
            <line x1="66" y1="40" x2="136" y2="28" stroke="rgba(241,238,232,0.3)" />
            <line x1="66" y1="40" x2="135" y2="60" stroke="#ff8c59" strokeOpacity="0.6" />
            <line x1="66" y1="82" x2="135" y2="60" stroke="#ff8c59" strokeOpacity="0.5" />
            <line x1="66" y1="82" x2="136" y2="92" stroke="rgba(241,238,232,0.3)" />
            <line x1="152" y1="28" x2="222" y2="56" stroke="rgba(241,238,232,0.35)" />
            <line x1="153" y1="60" x2="222" y2="60" stroke="#ff8c59" strokeWidth="1.6" />
            <line x1="152" y1="92" x2="222" y2="64" stroke="rgba(241,238,232,0.35)" />
            <text x="223" y="64" fill="#f1eee8" fontSize="9.5" fontFamily="monospace">
              9.14
            </text>
          </svg>
        )}

        {(type === 'hsc' || type === 'ssc') && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <rect x="30" y="54" width="260" height="12" rx="6" fill="rgba(241,238,232,0.1)" />
            <rect
              x="30"
              y="54"
              width={type === 'ssc' ? 222 : 179}
              height="12"
              rx="6"
              fill={type === 'ssc' ? '#ff8c59' : 'rgba(241,238,232,0.75)'}
            />
            <text x="30" y="40" fill="#aaa9a4" fontSize="10" fontFamily="monospace">
              {type === 'ssc' ? 'SSC · 2020 – 2021' : 'HSC · 2022 – 2023'}
            </text>
            <text x="30" y="92" fill="#f1eee8" fontSize="22" fontFamily="Georgia, serif" fontStyle="italic">
              {type === 'ssc' ? '85.40%' : '68.83%'}
            </text>
          </svg>
        )}

        <div className="schematic-foot">
          <span>{footer}</span>
          <span>{type.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
