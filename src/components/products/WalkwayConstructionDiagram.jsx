// Labelled engineering diagram of a Mild Steel (MS) Walkway Grating Panel
// illustrating Plan View (pitch, cross bars, end banding) and Section View (depth, thickness, fixing clip).

export default function WalkwayConstructionDiagram() {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E5E9] p-4 sm:p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E5E9]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C91820] block">
            TECHNICAL SCHEMATIC
          </span>
          <h3 className="font-display font-bold text-[#10243A] text-base sm:text-lg">
            Walkway Grating Panel — Plan &amp; Cross-Section Geometry
          </h3>
        </div>
        <span className="text-[11px] font-medium text-[#647184] bg-[#F5F6F8] border border-[#E2E5E9] rounded-md px-2.5 py-1 self-start sm:self-auto">
          Indicative Component Layout
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 880 420"
          className="w-full min-w-[640px] h-auto select-none"
          role="img"
          aria-label="Technical diagram of Mild Steel walkway grating panel showing bearing bars, cross bars, pitches, depth, thickness, end banding, and fixing clip"
        >
          <defs>
            <marker
              id="arrowRed"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#C91820" />
            </marker>
            <marker
              id="arrowRedRev"
              markerWidth="8"
              markerHeight="8"
              refX="0"
              refY="3"
              orient="auto"
            >
              <path d="M6,0 L0,3 L6,6 Z" fill="#C91820" />
            </marker>
            <marker
              id="arrowNavy"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#10243A" />
            </marker>
          </defs>

          {/* Left Card Backdrop: TOP PLAN VIEW */}
          <rect
            x="10"
            y="10"
            width="520"
            height="400"
            rx="12"
            fill="#F5F6F8"
            stroke="#E2E5E9"
            strokeWidth="1.5"
          />
          <text
            x="30"
            y="38"
            fill="#10243A"
            fontFamily="Poppins, sans-serif"
            fontWeight="700"
            fontSize="13"
          >
            A. PLAN VIEW (TOP GRID ORIENTATION)
          </text>

          {/* Span Direction Arrow */}
          <line
            x1="150"
            y1="62"
            x2="390"
            y2="62"
            stroke="#10243A"
            strokeWidth="2"
            markerEnd="url(#arrowNavy)"
          />
          <text
            x="270"
            y="55"
            textAnchor="middle"
            fill="#10243A"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="11"
          >
            LOAD-BEARING SPAN DIRECTION
          </text>

          {/* Grating Panel Frame */}
          {/* End Banding Bars Left & Right */}
          <rect x="85" y="100" width="12" height="230" fill="#10243A" />
          <rect x="443" y="100" width="12" height="230" fill="#10243A" />

          {/* Bearing Bars (Horizontal across span) */}
          {[104, 150, 196, 242, 288, 324].map((yPos) => (
            <rect
              key={yPos}
              x="97"
              y={yPos}
              width="346"
              height="6"
              fill="#10243A"
            />
          ))}

          {/* Cross Bars (Vertical transverse twisted square bars) */}
          {[140, 225, 310, 395].map((xPos) => (
            <rect
              key={xPos}
              x={xPos}
              y="98"
              width="7"
              height="234"
              fill="#647184"
              stroke="#10243A"
              strokeWidth="0.8"
            />
          ))}

          {/* Bearing Bar Pitch Dimension */}
          <line
            x1="54"
            y1="153"
            x2="54"
            y2="199"
            stroke="#C91820"
            strokeWidth="1.5"
            markerStart="url(#arrowRedRev)"
            markerEnd="url(#arrowRed)"
          />
          <line x1="48" y1="153" x2="96" y2="153" stroke="#C91820" strokeDasharray="3 3" />
          <line x1="48" y1="199" x2="96" y2="199" stroke="#C91820" strokeDasharray="3 3" />
          <text
            x="44"
            y="174"
            textAnchor="end"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Bearing
          </text>
          <text
            x="44"
            y="186"
            textAnchor="end"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Pitch
          </text>

          {/* Cross Bar Pitch Dimension */}
          <line
            x1="228.5"
            y1="354"
            x2="313.5"
            y2="354"
            stroke="#C91820"
            strokeWidth="1.5"
            markerStart="url(#arrowRedRev)"
            markerEnd="url(#arrowRed)"
          />
          <line x1="228.5" y1="332" x2="228.5" y2="362" stroke="#C91820" strokeDasharray="3 3" />
          <line x1="313.5" y1="332" x2="313.5" y2="362" stroke="#C91820" strokeDasharray="3 3" />
          <text
            x="271"
            y="374"
            textAnchor="middle"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="11"
          >
            Cross Bar Pitch (50 / 100 mm)
          </text>

          {/* Callouts inside Plan View */}
          {/* End Banding callout */}
          <line x1="91" y1="100" x2="91" y2="82" stroke="#C91820" strokeWidth="1.2" />
          <text
            x="91"
            y="77"
            textAnchor="middle"
            fill="#10243A"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            End Banding
          </text>

          {/* Cross Bar callout */}
          <line x1="398.5" y1="100" x2="430" y2="80" stroke="#C91820" strokeWidth="1.2" />
          <text
            x="434"
            y="82"
            fill="#10243A"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Cross Bar
          </text>

          {/* Bearing Bar label */}
          <text
            x="271"
            y="141"
            textAnchor="middle"
            fill="#10243A"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="11"
          >
            Load-Bearing Flat Steel Bars
          </text>

          {/* Right Card Backdrop: CROSS-SECTION & FIXING CLIP DETAIL */}
          <rect
            x="546"
            y="10"
            width="324"
            height="400"
            rx="12"
            fill="#F5F6F8"
            stroke="#E2E5E9"
            strokeWidth="1.5"
          />
          <text
            x="566"
            y="38"
            fill="#10243A"
            fontFamily="Poppins, sans-serif"
            fontWeight="700"
            fontSize="13"
          >
            B. SECTION &amp; FIXING DETAIL
          </text>

          {/* Structural Support Flange */}
          <rect x="590" y="292" width="240" height="22" fill="#647184" />
          <rect x="698" y="314" width="24" height="58" fill="#647184" />
          <text
            x="710"
            y="388"
            textAnchor="middle"
            fill="#10243A"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="11"
          >
            Supporting Steel Structure Beam
          </text>

          {/* Two Bearing Bars in Cross-Section */}
          <rect x="630" y="160" width="16" height="132" fill="#10243A" rx="1" />
          <rect x="754" y="160" width="16" height="132" fill="#10243A" rx="1" />

          {/* Cross Bar Spanning Between Them (top embedment) */}
          <rect x="596" y="160" width="224" height="12" fill="#CBD5E1" stroke="#10243A" strokeWidth="1.5" />

          {/* Saddle Clip / M-Clip + Hold-Down Bolt */}
          <path
            d="M664 166 L736 166 L736 196 L722 196 L722 180 L678 180 L678 196 L664 196 Z"
            fill="#C91820"
          />
          {/* Hold-down bolt shaft & bottom clamp */}
          <rect x="696" y="152" width="8" height="162" fill="#10243A" />
          <rect x="691" y="144" width="18" height="10" rx="2" fill="#10243A" />
          <rect x="682" y="314" width="36" height="10" rx="2" fill="#C91820" />

          {/* Callouts Section View */}
          {/* Bearing Bar Depth */}
          <line
            x1="802"
            y1="164"
            x2="802"
            y2="288"
            stroke="#C91820"
            strokeWidth="1.5"
            markerStart="url(#arrowRedRev)"
            markerEnd="url(#arrowRed)"
          />
          <line x1="770" y1="160" x2="812" y2="160" stroke="#C91820" strokeDasharray="3 3" />
          <line x1="770" y1="292" x2="812" y2="292" stroke="#C91820" strokeDasharray="3 3" />
          <text
            x="814"
            y="222"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Bearing
          </text>
          <text
            x="814"
            y="234"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Bar
          </text>
          <text
            x="814"
            y="246"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Depth
          </text>

          {/* Bearing Bar Thickness */}
          <line
            x1="612"
            y1="132"
            x2="629"
            y2="132"
            stroke="#C91820"
            strokeWidth="1.4"
            markerEnd="url(#arrowRed)"
          />
          <line
            x1="664"
            y1="132"
            x2="647"
            y2="132"
            stroke="#C91820"
            strokeWidth="1.4"
            markerEnd="url(#arrowRed)"
          />
          <line x1="630" y1="126" x2="630" y2="158" stroke="#C91820" strokeDasharray="3 3" />
          <line x1="646" y1="126" x2="646" y2="158" stroke="#C91820" strokeDasharray="3 3" />
          <text
            x="638"
            y="112"
            textAnchor="middle"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Bearing Bar
          </text>
          <text
            x="638"
            y="123"
            textAnchor="middle"
            fill="#C91820"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Thickness
          </text>

          {/* Saddle Fixing Clip Label */}
          <line x1="700" y1="144" x2="740" y2="96" stroke="#10243A" strokeWidth="1.2" />
          <text
            x="744"
            y="92"
            fill="#10243A"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            Fixing Clip (M-Clip)
          </text>
          <text
            x="744"
            y="104"
            fill="#647184"
            fontFamily="Inter, sans-serif"
            fontSize="10"
          >
            &amp; Hold-Down Bolt
          </text>
        </svg>
      </div>
    </div>
  );
}
