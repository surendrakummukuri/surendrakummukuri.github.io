interface PortraitArtworkProps {
  portraitUrl?: string;
  alt: string;
  className?: string;
  variant?: 'hero' | 'arch';
}

/**
 * Renders the user's real cutout photo when `portraitUrl` is set.
 * When empty, renders a refined editorial portrait illustration of a young
 * developer in a pastel sky-blue tailored blazer over a white tee — matching
 * the exact dark-navy + royal-blue arch aesthetic.
 */
export function PortraitArtwork({
  portraitUrl,
  alt,
  className = '',
  variant = 'hero',
}: PortraitArtworkProps) {
  if (portraitUrl) {
    return (
      <img
        src={portraitUrl}
        alt={alt}
        className={`select-none object-contain object-bottom ${
          variant === 'hero'
            ? 'drop-shadow-[0_18px_36px_rgba(3,8,20,0.62)]'
            : 'drop-shadow-[0_14px_26px_rgba(8,38,94,0.34)]'
        } ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 520 620"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={alt}
      className={`select-none ${className}`}
    >
      <defs>
        {/* Hair gradients */}
        <linearGradient id={`hairBase-${variant}`} x1="175" y1="68" x2="340" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2e2a33" />
          <stop offset="55%" stopColor="#1f1c24" />
          <stop offset="100%" stopColor="#141219" />
        </linearGradient>
        <linearGradient id={`hairRim-${variant}`} x1="170" y1="78" x2="290" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7b87a6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#23202a" stopOpacity="0" />
        </linearGradient>

        {/* Warm skin gradients */}
        <linearGradient id={`skinTone-${variant}`} x1="205" y1="145" x2="352" y2="335" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e5b38c" />
          <stop offset="55%" stopColor="#d49e76" />
          <stop offset="100%" stopColor="#bc825d" />
        </linearGradient>
        <linearGradient id={`neckTone-${variant}`} x1="220" y1="295" x2="305" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b07956" />
          <stop offset="48%" stopColor="#d29c75" />
          <stop offset="100%" stopColor="#e2b18c" />
        </linearGradient>

        {/* Pastel sky-blue tailored blazer */}
        <linearGradient id={`blazerMain-${variant}`} x1="80" y1="390" x2="440" y2="620" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#88b8ea" />
          <stop offset="48%" stopColor="#6ba2df" />
          <stop offset="100%" stopColor="#4c87ca" />
        </linearGradient>
        <linearGradient id={`blazerLapel-${variant}`} x1="200" y1="382" x2="375" y2="610" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#aad0f6" />
          <stop offset="100%" stopColor="#649bd9" />
        </linearGradient>
        <linearGradient id={`shirtGrad-${variant}`} x1="215" y1="418" x2="320" y2="620" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fbff" />
          <stop offset="100%" stopColor="#dce8f6" />
        </linearGradient>

        <filter id={`softDrop-${variant}`} x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="16" floodColor="#071022" floodOpacity="0.38" />
        </filter>
      </defs>

      <g filter={variant === 'hero' ? `url(#softDrop-${variant})` : undefined}>
        {/* Neck & shoulders base */}
        <path
          d="M214 292L310 292L318 424C320 456 334 476 364 494L168 510C194 470 206 438 210 398L214 292Z"
          fill={`url(#neckTone-${variant})`}
        />
        {/* Chin shadow */}
        <path
          d="M216 302C246 332 288 332 310 310L310 292H214L216 302Z"
          fill="#8c5a3f"
          opacity="0.45"
        />

        {/* Crisp white crew-neck tee */}
        <path
          d="M196 428C228 456 296 458 326 422L356 620H174L196 428Z"
          fill={`url(#shirtGrad-${variant})`}
        />
        <path
          d="M204 426C234 452 292 452 320 420"
          stroke="#cbd8e8"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Broad tailored sky-blue blazer shoulders */}
        <path
          d="M174 406C128 416 82 436 56 468C38 490 30 548 26 620H208L192 434C186 418 180 404 174 406Z"
          fill={`url(#blazerMain-${variant})`}
        />
        <path
          d="M322 398C366 406 424 424 458 448C480 464 490 526 496 620H320L308 430C310 412 315 397 322 398Z"
          fill={`url(#blazerMain-${variant})`}
        />

        {/* Left sharp lapel */}
        <path
          d="M178 402C196 400 222 426 248 486L278 620H198L158 496L138 468L178 402Z"
          fill={`url(#blazerLapel-${variant})`}
        />
        <path
          d="M178 402L198 496L248 620"
          stroke="#3e74b5"
          strokeWidth="1.6"
          opacity="0.45"
        />
        {/* Right sharp lapel */}
        <path
          d="M328 394C352 396 376 416 392 448L368 470L382 492L326 620H286L328 394Z"
          fill={`url(#blazerLapel-${variant})`}
        />
        <path
          d="M330 396L320 492L286 620"
          stroke="#3568a6"
          strokeWidth="1.6"
          opacity="0.42"
        />

        {/* Subtle shoulder rim light */}
        <path
          d="M332 400C378 408 424 426 456 448C424 442 374 432 330 424Z"
          fill="#c7e1fb"
          opacity="0.48"
        />
        <path
          d="M92 442C120 424 150 412 174 406C148 424 122 440 88 462Z"
          fill="#bad8f7"
          opacity="0.38"
        />

        {/* Back hair contour */}
        <path
          d="M196 196C184 136 212 86 272 80C328 74 362 110 364 166C365 186 360 202 354 216L196 196Z"
          fill={`url(#hairBase-${variant})`}
        />

        {/* Left ear */}
        <path
          d="M198 212C184 210 176 226 180 246C184 264 196 274 208 272C214 271 215 262 214 252"
          fill="#c78e69"
        />
        <path
          d="M195 228C188 234 189 248 198 256"
          stroke="#986446"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Head — strong calm 3/4 jawline */}
        <path
          d="M200 204C198 152 228 116 280 114C328 112 352 144 354 188C356 208 363 220 362 229C361 238 355 244 352 252C350 266 348 282 341 294C331 312 308 326 280 326C248 326 218 308 208 276C202 256 201 228 200 204Z"
          fill={`url(#skinTone-${variant})`}
        />

        {/* Subtle beard / stubble contour for crisp editorial look */}
        <path
          d="M214 266C222 296 248 320 282 320C312 320 332 306 342 288C344 278 345 270 345 262C334 276 318 288 294 290C264 292 238 282 214 266Z"
          fill="#2d2326"
          opacity="0.18"
        />

        {/* Strong poised eyebrows */}
        <path
          d="M254 182C270 174 292 174 308 181"
          stroke="#211b1e"
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        <path
          d="M326 179C338 174 348 176 355 182"
          stroke="#211b1e"
          strokeWidth="4.8"
          strokeLinecap="round"
        />

        {/* Calm confident gaze */}
        <g>
          <path
            d="M264 202C276 194 293 195 303 202C293 209 276 209 264 202Z"
            fill="#f7f2ee"
          />
          <circle cx="288" cy="201.5" r="5.6" fill="#1e1718" />
          <circle cx="290" cy="199.5" r="1.6" fill="#ffffff" opacity="0.9" />
          <path
            d="M262 202C275 193 293 193 305 201"
            stroke="#1b1416"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        <g>
          <path
            d="M328 200C336 194 346 194 352 200C346 206 336 206 328 200Z"
            fill="#f7f2ee"
          />
          <circle cx="343" cy="199.5" r="4.8" fill="#1e1718" />
          <circle cx="344.5" cy="198" r="1.3" fill="#ffffff" opacity="0.9" />
          <path
            d="M326 200C335 193 346 193 353 199"
            stroke="#1b1416"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>

        {/* Crisp nose bridge */}
        <path
          d="M318 188C325 208 332 224 337 235C339 240 334 246 324 247"
          stroke="#996446"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.62"
        />
        <path
          d="M322 192L335 230"
          stroke="#f8dac2"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Neutral confident lips */}
        <path
          d="M302 272C316 268 330 269 340 272C332 281 314 282 302 272Z"
          fill="#ad6d5f"
        />
        <path
          d="M304 272C316 273 329 273 338 272"
          stroke="#7e4a41"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Jawline rim highlight */}
        <path
          d="M326 218C338 232 340 256 333 278"
          stroke="#f3cca9"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.34"
        />

        {/* Styled modern short wavy hair crop */}
        <path
          d="M196 226C190 198 188 158 202 128C218 92 254 74 298 76C334 78 360 100 366 130C350 118 330 112 306 116C282 120 262 134 244 148C228 160 220 176 218 196C214 202 212 214 214 232C206 232 200 228 196 226Z"
          fill={`url(#hairBase-${variant})`}
        />
        {/* Swept crown volume & rim sheen */}
        <path
          d="M214 118C236 86 278 70 326 78C346 82 362 94 370 114C344 104 316 102 286 112C258 122 234 138 214 156C208 142 208 128 214 118Z"
          fill={`url(#hairRim-${variant})`}
        />
        <path
          d="M236 96C262 84 296 80 330 88"
          stroke="#8a97b6"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.38"
        />
      </g>
    </svg>
  );
}
