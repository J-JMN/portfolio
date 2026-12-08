const route = "M21 131c45-1 48-52 104-52h237c32 0 36 41 68 41h24c22 0 41-17 41-39 0-24-19-44-45-44h-45";

export default function CareCycle() {
  return (
    <svg className="care-cycle" viewBox="0 0 540 188" aria-hidden="true" focusable="false" data-illustration-loop>
      <defs>
        <linearGradient id="care-cycle-route" x1="0" y1="0" x2="1" y2=".82">
          <stop stopColor="#7b5798" stopOpacity=".18" />
          <stop offset=".52" stopColor="#ca9cec" />
          <stop offset="1" stopColor="#9b6ec6" stopOpacity=".66" />
        </linearGradient>
        <linearGradient id="care-cycle-material" x1="0" y1="0" x2=".88" y2="1">
          <stop stopColor="#67498c" />
          <stop offset=".53" stopColor="#39234e" />
          <stop offset="1" stopColor="#231633" />
        </linearGradient>
      </defs>
      <path
        d={route + "m8-7-8 7 8 7"}
        stroke="url(#care-cycle-route)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        className="care-cycle-trace"
        d={route}
        pathLength="1"
        stroke="#edc6ff"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <g className="care-cycle-station" transform="translate(143 79)">
        <circle className="care-cycle-ring" r="36" fill="url(#care-cycle-material)" stroke="#ad86cd" />
        <path d="M-10-15h14l8 8v23h-22Zm14 0v8h8M-4 1h10M-4 7h10" fill="none" stroke="#f0d6ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="care-cycle-station" transform="translate(265 79)">
        <circle className="care-cycle-ring" r="40" fill="url(#care-cycle-material)" stroke="#ba95dc" />
        <path d="M-14 14h27M-10 7l8-9 7 3 10-14m-8 0h8v8" fill="none" stroke="#f0d6ff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="care-cycle-station" transform="translate(384 94)">
        <circle className="care-cycle-ring" r="34" fill="url(#care-cycle-material)" stroke="#ad86cd" />
        <path d="M-15 2v-4a15 15 0 0 1 30 0v4m-1 9c-1 5-5 7-11 7m-19-17h6v10h-4q-2 0-2-2Zm32 0h-6v10h4q2 0 2-2Z" fill="none" stroke="#f0d6ff" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
