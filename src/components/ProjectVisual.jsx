import React from 'react';

export default function ProjectVisual({ type, code, footer }) {
  return (
    <div className="work-visual">
      <div className={`schematic-box ${type === 'caneiq' ? 'schematic-caneiq' : ''}`}>
        <div className="schematic-top">
          <span>SYSTEM // {code}</span>
          <span>● {type === 'caneiq' ? 'FLAGSHIP AI' : 'ACTIVE'}</span>
        </div>

        {type === 'caneiq' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <defs>
              <linearGradient id="ndviGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#84cc16" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ff8c59" stopOpacity="0.32" />
              </linearGradient>
            </defs>
            {/* Mapped Field Polygon with NDVI fill */}
            <polygon
              points="28,28 134,18 168,72 118,104 38,94"
              fill="url(#ndviGrad)"
              stroke="#10b981"
              strokeWidth="1.8"
            />
            {/* Corner GPS Pins */}
            <circle cx="28" cy="28" r="3.5" fill="#f1eee8" />
            <circle cx="134" cy="18" r="3.5" fill="#f1eee8" />
            <circle cx="168" cy="72" r="3.5" fill="#f1eee8" />
            <circle cx="118" cy="104" r="3.5" fill="#f1eee8" />
            <circle cx="38" cy="94" r="3.5" fill="#f1eee8" />
            {/* NDVI Contour Lines */}
            <path
              d="M54 50 Q94 34 128 58 T106 84"
              stroke="#84cc16"
              strokeOpacity="0.7"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Offline AI Leaf Scan Box */}
            <rect
              x="194"
              y="22"
              width="104"
              height="74"
              rx="10"
              stroke="rgba(241,238,232,0.34)"
              fill="rgba(3,3,3,0.45)"
            />
            <text x="206" y="42" fill="#ff8c59" fontSize="9" fontFamily="monospace">
              EFFICIENTNET-B1
            </text>
            <text x="206" y="59" fill="#f1eee8" fontSize="10" fontFamily="monospace">
              NDVI: 0.78
            </text>
            <text x="206" y="74" fill="#10b981" fontSize="8.5" fontFamily="monospace">
              OFFLINE · OK
            </text>
            <rect x="206" y="82" width="76" height="4" rx="2" fill="rgba(241,238,232,0.16)" />
            <rect x="206" y="82" width="60" height="4" rx="2" fill="#10b981" />
          </svg>
        )}

        {type === 'calibration' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <path
              d="M10 92 L48 92 L48 64 L96 64 L96 42 L148 42 L148 26 L210 26 L210 24 L310 24"
              stroke="#ff8c59"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M10 98 L70 86 L130 68 L195 36 L260 28 L310 26"
              stroke="#f1eee8"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <circle cx="148" cy="42" r="5" fill="#030303" stroke="#ff8c59" strokeWidth="2" />
            <circle cx="210" cy="26" r="5" fill="#ff8c59" />
            <line x1="10" y1="106" x2="310" y2="106" stroke="rgba(241,238,232,0.18)" />
            <text x="218" y="44" fill="#f1eee8" fontSize="10" fontFamily="monospace">
              TARGET ~85%
            </text>
          </svg>
        )}

        {type === 'erp' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <rect
              x="16"
              y="14"
              width="70"
              height="92"
              rx="6"
              stroke="rgba(241,238,232,0.28)"
              fill="rgba(241,238,232,0.03)"
            />
            <rect x="28" y="28" width="46" height="6" rx="3" fill="#ff8c59" />
            <rect x="28" y="44" width="38" height="4" rx="2" fill="rgba(241,238,232,0.32)" />
            <rect x="28" y="56" width="42" height="4" rx="2" fill="rgba(241,238,232,0.2)" />
            <rect x="28" y="68" width="32" height="4" rx="2" fill="rgba(241,238,232,0.2)" />
            <rect
              x="100"
              y="14"
              width="98"
              height="40"
              rx="6"
              stroke="rgba(241,238,232,0.25)"
              fill="rgba(255,140,89,0.08)"
            />
            <rect
              x="208"
              y="14"
              width="96"
              height="40"
              rx="6"
              stroke="rgba(241,238,232,0.25)"
              fill="rgba(241,238,232,0.03)"
            />
            <rect
              x="100"
              y="64"
              width="204"
              height="42"
              rx="6"
              stroke="rgba(241,238,232,0.25)"
              fill="rgba(241,238,232,0.025)"
            />
            <polyline
              points="116,94 150,82 184,88 222,74 260,79 290,71"
              stroke="#ff8c59"
              strokeWidth="2"
            />
          </svg>
        )}

        {type === 'gas' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <circle cx="110" cy="60" r="14" fill="#ff8c59" fillOpacity="0.9" />
            <circle cx="110" cy="60" r="28" stroke="#ff8c59" strokeOpacity="0.55" strokeWidth="1.4" />
            <circle
              cx="110"
              cy="60"
              r="44"
              stroke="rgba(241,238,232,0.28)"
              strokeDasharray="5 5"
            />
            <line x1="154" y1="60" x2="216" y2="60" stroke="#ff8c59" strokeWidth="1.8" />
            <rect
              x="216"
              y="34"
              width="84"
              height="52"
              rx="8"
              stroke="#f1eee8"
              strokeOpacity="0.45"
              fill="rgba(255,140,89,0.1)"
            />
            <text x="234" y="56" fill="#ff8c59" fontSize="10" fontFamily="monospace">
              VALVE
            </text>
            <text x="228" y="72" fill="#f1eee8" fontSize="9" fontFamily="monospace">
              AUTO OFF
            </text>
          </svg>
        )}

        {type === 'drowsiness' && (
          <svg className="schematic-svg" viewBox="0 0 320 120" fill="none">
            <path
              d="M42 60 Q110 14 178 60 Q110 106 42 60 Z"
              stroke="#f1eee8"
              strokeOpacity="0.65"
              strokeWidth="1.6"
            />
            <circle cx="110" cy="60" r="16" stroke="#ff8c59" strokeWidth="2" />
            <circle cx="110" cy="60" r="5" fill="#ff8c59" />
            <polyline
              points="196,60 218,60 228,34 240,86 254,48 264,60 302,60"
              stroke="#ff8c59"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text x="200" y="24" fill="rgba(241,238,232,0.6)" fontSize="9" fontFamily="monospace">
              IR EYE PULSE
            </text>
          </svg>
        )}

        <div className="schematic-foot">
          <span>{footer}</span>
          <span>CASE STUDY ↗</span>
        </div>
      </div>
    </div>
  );
}
