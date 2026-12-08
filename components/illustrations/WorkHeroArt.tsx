export default function WorkHeroArt() {
  return (
    <svg
      className="work-hero-art"
      viewBox="0 0 720 404"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="work-frame-glass" x1=".08" y1=".03" x2=".83" y2=".97">
          <stop stopColor="#b08cd4" />
          <stop offset=".28" stopColor="#664987" />
          <stop offset=".56" stopColor="#281840" />
          <stop offset=".8" stopColor="#543377" />
          <stop offset="1" stopColor="#9a70c2" />
        </linearGradient>
        <linearGradient id="work-frame-rim" x1="0" y1=".9" x2=".9" y2=".06">
          <stop stopColor="#5b387d" />
          <stop offset=".36" stopColor="#bd96e7" />
          <stop offset=".68" stopColor="#f1d9ff" />
          <stop offset="1" stopColor="#9363b8" />
        </linearGradient>
        <linearGradient id="work-frame-print" x1="0" y1="0" x2=".87" y2="1">
          <stop stopColor="#36204f" stopOpacity=".79" />
          <stop offset=".65" stopColor="#21132e" stopOpacity=".66" />
          <stop offset="1" stopColor="#694791" stopOpacity=".42" />
        </linearGradient>
        <radialGradient id="work-frame-reflection">
          <stop stopColor="#9562c6" stopOpacity=".54" />
          <stop offset="1" stopColor="#6d459d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="work-frame-floor">
          <stop stopColor="#aa76cb" stopOpacity="0" />
          <stop offset=".58" stopColor="#c595ea" stopOpacity=".58" />
          <stop offset="1" stopColor="#c595ea" stopOpacity="0" />
        </linearGradient>
        <clipPath id="work-frame-aperture">
          <path d="m227 113 308-49 96 190-302 55Z" />
        </clipPath>
      </defs>

      <ellipse cx="466" cy="295" rx="250" ry="83" fill="url(#work-frame-reflection)" />
      <path
        d="M1 339h717m-558 18h534"
        fill="none"
        stroke="url(#work-frame-floor)"
        strokeOpacity=".55"
      />

      <g className="work-hero-back">
        <path
          d="m199 112 347 3a13 13 0 0 1 12 8l82 204a11 11 0 0 1-10 15l-345 1a13 13 0 0 1-12-8l-85-208a11 11 0 0 1 11-15Z"
          fill="#251736"
          fillOpacity=".8"
          stroke="#8258ad"
        />
        <path d="m207 125 338 3 78 199-337 2Z" fill="none" stroke="#a774d5" strokeOpacity=".3" />
        <path d="M286 329h337l8 13H285Z" fill="#130d1d" opacity=".53" />
      </g>

      <g className="work-hero-front">
        <path
          d="m199 103 337-51a14 14 0 0 1 16 8l100 198a15 15 0 0 1-10 22l-317 61a14 14 0 0 1-16-7L188 125a15 15 0 0 1 11-22Z"
          fill="#160d25"
          stroke="#634784"
        />
        <path d="m227 113 308-49 96 190-302 55Z" fill="url(#work-frame-print)" />
        <g clipPath="url(#work-frame-aperture)">
          <path
            d="M232 142c77 9 146 19 209-12s88-58 140-48l85 181-344 56Z"
            fill="#503269"
            opacity=".51"
          />
          <path
            d="M256 172c88 17 142 3 218-34 46-23 78-38 119-32m-319 96c99 11 155-7 220-42 47-24 76-36 111-31m-314 101c101 7 156-15 223-46 38-17 71-31 103-26"
            fill="none"
            stroke="#c0a0dc"
            strokeOpacity=".37"
          />
          <path
            d="M320 247h51m-38 19h81m128-62 16-3m-10 15 23-5"
            fill="none"
            stroke="#d8bdee"
            strokeLinecap="round"
            strokeWidth="2"
            opacity=".58"
          />
          <path
            className="work-hero-sheen"
            d="M162 47h77l166 300h-88Z"
            fill="#eac8ff"
            opacity="0"
          />
        </g>
        <path
          d="m192 92 340-52a14 14 0 0 1 16 8l100 199a15 15 0 0 1-10 22l-317 61a14 14 0 0 1-16-7L181 114a15 15 0 0 1 11-22Zm35 21 102 196 302-55-96-190Z"
          fill="url(#work-frame-glass)"
          fillRule="evenodd"
          stroke="url(#work-frame-rim)"
          strokeLinejoin="round"
          strokeWidth="1.35"
        />
        <path d="m199 99 331-52m-204 275 306-59" stroke="#eed4ff" strokeOpacity=".42" />
        <path d="m212 102 15-2m391 156 11-2" stroke="#fff1ff" strokeLinecap="round" strokeWidth="1.8" />
      </g>
    </svg>
  );
}
