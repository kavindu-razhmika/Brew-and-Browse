import React from 'react';

export function BrandMark({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#3C2A21" />
      {/* Open Book Pages */}
      <path
        d="M11 31.5C11 30.2 12 29.2 13.3 29.2H22.5V37.5C20.2 36.2 15.8 35.8 11.8 36.8C11.3 36.9 11 36.5 11 36V31.5Z"
        fill="#FAF7F2"
      />
      <path
        d="M37 31.5C37 30.2 36 29.2 34.7 29.2H25.5V37.5C27.8 36.2 32.2 35.8 36.2 36.8C36.7 36.9 37 36.5 37 36V31.5Z"
        fill="#DFC6AB"
      />
      {/* Coffee Cup */}
      <path
        d="M16.5 18H30.5V23.5C30.5 27.1 27.6 30 24 30H23C19.4 30 16.5 27.1 16.5 23.5V18Z"
        fill="#C8A27A"
      />
      <path
        d="M30.5 19.5H32.5C34.1 19.5 35.2 20.6 35.2 22.1C35.2 23.6 34.1 24.7 32.5 24.7H30.5"
        stroke="#C8A27A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Steam lines */}
      <path
        d="M20.5 14.5C20.5 12.8 22 12.4 22 10.8"
        stroke="#FAF7F2"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M25.5 14.5C25.5 12.5 27 12.1 27 10.3"
        stroke="#C8A27A"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroLoungeIllustration() {
  return (
    <svg viewBox="0 0 520 420" fill="none" className="w-full h-auto" aria-label="Brew & Browse Cafe hybrid lounge illustration">
      <defs>
        <linearGradient id="heroBg" x1="0" y1="0" x2="520" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3C2A21" />
          <stop offset="100%" stopColor="#261A14" />
        </linearGradient>
        <linearGradient id="warmGlow" x1="260" y1="40" x2="260" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C8A27A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#C8A27A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Main Architectural Frame */}
      <rect width="520" height="420" rx="24" fill="url(#heroBg)" />
      <circle cx="385" cy="110" r="130" fill="url(#warmGlow)" />

      {/* Arched Heritage Colombo 07 Window */}
      <path
        d="M52 250V130C52 80 92 46 140 46C188 46 228 80 228 130V250H52Z"
        fill="#4D372C"
        stroke="#C8A27A"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <line x1="140" y1="46" x2="140" y2="250" stroke="#3C2A21" strokeWidth="4" />
      <line x1="52" y1="150" x2="228" y2="150" stroke="#3C2A21" strokeWidth="4" />
      {/* Tropical Palm Leaf Silhouettes outside window */}
      <path d="M68 235C86 196 112 178 134 176" stroke="#C8A27A" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      <path d="M206 242C194 202 174 185 152 178" stroke="#C8A27A" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />

      {/* Curated Smart Bookshelf */}
      <rect x="255" y="60" width="215" height="190" rx="12" fill="#2F2019" stroke="#C8A27A" strokeOpacity="0.28" />
      <line x1="267" y1="122" x2="458" y2="122" stroke="#C8A27A" strokeOpacity="0.4" strokeWidth="3" />
      <line x1="267" y1="184" x2="458" y2="184" stroke="#C8A27A" strokeOpacity="0.4" strokeWidth="3" />
      {/* Books Shelf 1 */}
      <rect x="275" y="76" width="16" height="44" rx="2" fill="#C8A27A" />
      <rect x="294" y="82" width="14" height="38" rx="2" fill="#FAF7F2" />
      <rect x="311" y="73" width="18" height="47" rx="2" fill="#A67E56" />
      <rect x="332" y="80" width="15" height="40" rx="2" fill="#DFC6AB" />
      <rect x="355" y="75" width="20" height="45" rx="2" transform="rotate(-8 355 75)" fill="#8C6239" />
      <rect x="394" y="78" width="16" height="42" rx="2" fill="#FAF7F2" />
      <rect x="413" y="74" width="18" height="46" rx="2" fill="#C8A27A" />
      {/* Books Shelf 2 */}
      <rect x="278" y="138" width="18" height="44" rx="2" fill="#DFC6AB" />
      <rect x="299" y="142" width="14" height="40" rx="2" fill="#8C6239" />
      <rect x="316" y="136" width="16" height="46" rx="2" fill="#C8A27A" />
      <rect x="342" y="146" width="44" height="12" rx="2" fill="#FAF7F2" />
      <rect x="345" y="160" width="40" height="11" rx="2" fill="#C8A27A" />
      <rect x="340" y="172" width="48" height="10" rx="2" fill="#A67E56" />
      <rect x="404" y="139" width="16" height="43" rx="2" fill="#FAF7F2" />
      <rect x="423" y="136" width="18" height="46" rx="2" fill="#C8A27A" />
      {/* RFID Signal Badge on Shelf */}
      <circle cx="445" cy="96" r="10" fill="#C8A27A" fillOpacity="0.2" />
      <circle cx="445" cy="96" r="4" fill="#C8A27A" />

      {/* Study Pod Pendant Lamp */}
      <line x1="140" y1="0" x2="140" y2="96" stroke="#C8A27A" strokeWidth="2" />
      <path d="M116 96C116 84 126 76 140 76C154 76 164 84 164 96H116Z" fill="#C8A27A" />
      <ellipse cx="140" cy="98" rx="18" ry="4" fill="#FAF7F2" fillOpacity="0.8" />

      {/* Warm Oak Counter & Study Desk */}
      <rect x="34" y="250" width="452" height="20" rx="8" fill="#C8A27A" />
      <rect x="34" y="270" width="452" height="116" rx="14" fill="#2A1C16" />

      {/* Open Book + Steaming Coffee Cup Foreground */}
      {/* Open Book */}
      <path d="M196 248C196 242 201 238 207 238H256V268C242 263 214 262 196 266V248Z" fill="#FAF7F2" />
      <path d="M316 248C316 242 311 238 305 238H256V268C270 263 298 262 316 266V248Z" fill="#DFC6AB" />
      <line x1="208" y1="246" x2="244" y2="246" stroke="#C8A27A" strokeWidth="2" strokeLinecap="round" />
      <line x1="208" y1="253" x2="240" y2="253" stroke="#C8A27A" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
      <line x1="268" y1="246" x2="302" y2="246" stroke="#8C6239" strokeWidth="2" strokeLinecap="round" />
      <line x1="268" y1="253" x2="296" y2="253" stroke="#8C6239" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />

      {/* Artisan Coffee Cup & Saucer */}
      <ellipse cx="122" cy="249" rx="34" ry="7" fill="#FAF7F2" />
      <path d="M98 214H146V233C146 242 138 248 128 248H116C106 248 98 242 98 233V214Z" fill="#FAF7F2" />
      <path d="M146 219H154C159 219 162 223 162 228C162 233 159 237 154 237H146" stroke="#FAF7F2" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="122" cy="214" rx="24" ry="4" fill="#A67E56" />
      {/* Latte Heart */}
      <path d="M122 216C119 213 115 213.5 117 215.5L122 217.5L127 215.5C129 213.5 125 213 122 216Z" fill="#FAF7F2" />
      {/* Steam */}
      <path d="M113 203C113 196 118 193 118 186" stroke="#DFC6AB" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M128 201C128 193 134 191 134 182" stroke="#C8A27A" strokeWidth="2.5" strokeLinecap="round" />

      {/* Smart Table QR Stand */}
      <rect x="378" y="210" width="44" height="40" rx="6" fill="#FAF7F2" />
      <rect x="385" y="216" width="30" height="24" rx="3" fill="#3C2A21" />
      <rect x="389" y="220" width="8" height="8" fill="#FAF7F2" />
      <rect x="403" y="220" width="8" height="8" fill="#FAF7F2" />
      <rect x="389" y="230" width="6" height="6" fill="#C8A27A" />
      <rect x="399" y="230" width="12" height="6" fill="#FAF7F2" />
      <rect x="392" y="246" width="16" height="4" rx="2" fill="#C8A27A" />

      {/* Bottom Telemetry Strip */}
      <rect x="52" y="290" width="132" height="74" rx="12" fill="#3C2A21" stroke="#C8A27A" strokeOpacity="0.3" />
      <text x="66" y="314" fill="#C8A27A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">QUIET ZONE</text>
      <text x="66" y="338" fill="#FAF7F2" fontSize="22" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">38 dB</text>
      <text x="66" y="354" fill="#DFC6AB" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Acoustic Pods Ready</text>

      <rect x="196" y="290" width="132" height="74" rx="12" fill="#3C2A21" stroke="#C8A27A" strokeOpacity="0.3" />
      <text x="210" y="314" fill="#C8A27A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">HIGHLANDS ROAST</text>
      <text x="210" y="338" fill="#FAF7F2" fontSize="22" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">100%</text>
      <text x="210" y="354" fill="#DFC6AB" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Sri Lankan Arabica</text>

      <rect x="340" y="290" width="128" height="74" rx="12" fill="#3C2A21" stroke="#C8A27A" strokeOpacity="0.3" />
      <text x="354" y="314" fill="#C8A27A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">QR & RFID</text>
      <text x="354" y="338" fill="#FAF7F2" fontSize="22" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">-40%</text>
      <text x="354" y="354" fill="#DFC6AB" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Order Wait Time</text>
    </svg>
  );
}

export function ProductArtwork({ type }) {
  switch (type) {
    case 'espresso':
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#F3EAE0" />
          <circle cx="120" cy="84" r="52" fill="#DFC6AB" fillOpacity="0.6" />
          <ellipse cx="120" cy="112" rx="44" ry="9" fill="#3C2A21" fillOpacity="0.16" />
          <ellipse cx="120" cy="108" rx="38" ry="8" fill="#FFFFFF" />
          <path d="M90 66H150V91C150 101 140 108 128 108H112C100 108 90 101 90 91V66Z" fill="#3C2A21" />
          <path d="M150 72H158C163 72 167 76 167 81C167 86 163 90 158 90H150" stroke="#3C2A21" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="120" cy="66" rx="30" ry="6" fill="#C8A27A" />
          <path d="M108 46C108 38 114 36 114 28" stroke="#A67E56" strokeWidth="3" strokeLinecap="round" />
          <path d="M126 44C126 36 132 34 132 26" stroke="#C8A27A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'coldbrew':
    case 'icedlatte':
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#EFE6DA" />
          <circle cx="120" cy="75" r="54" fill="#C8A27A" fillOpacity="0.22" />
          <path d="M94 38H146L140 116C139 121 135 124 130 124H110C105 124 101 121 100 116L94 38Z" fill="#FFFFFF" fillOpacity="0.7" stroke="#3C2A21" strokeWidth="2.5" />
          <path d="M97 56H143L138 115C138 118 135 121 131 121H109C105 121 102 118 102 115L97 56Z" fill={type === 'coldbrew' ? '#4B3226' : '#A67E56'} />
          <path d="M97 56H143L141 74C128 79 112 72 98 76L97 56Z" fill="#FAF7F2" fillOpacity="0.88" />
          <rect x="108" y="64" width="12" height="12" rx="2" transform="rotate(14 108 64)" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="123" y="70" width="12" height="12" rx="2" transform="rotate(-10 123 70)" fill="#FFFFFF" fillOpacity="0.55" />
          <path d="M130 22L122 92" stroke="#C8A27A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'latte':
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#F6EFE5" />
          <circle cx="120" cy="76" r="50" fill="#C8A27A" fillOpacity="0.25" />
          <ellipse cx="120" cy="112" rx="46" ry="9" fill="#FFFFFF" />
          <path d="M84 62H156V89C156 102 144 111 130 111H110C96 111 84 102 84 89V62Z" fill="#C8A27A" />
          <path d="M156 69H165C170 69 174 74 174 79C174 85 170 89 165 89H156" stroke="#C8A27A" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="120" cy="62" rx="36" ry="8" fill="#FAF7F2" />
          <ellipse cx="120" cy="62" rx="28" ry="5" fill="#A67E56" />
          {/* Cinnamon Stick */}
          <rect x="132" y="34" width="7" height="32" rx="3" transform="rotate(26 132 34)" fill="#523B2F" />
          <path d="M120 64C115 59 109 60 112 63L120 66L128 63C131 60 125 59 120 64Z" fill="#FAF7F2" />
        </svg>
      );
    case 'tea':
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#F5F0E4" />
          <circle cx="120" cy="76" r="50" fill="#D4B475" fillOpacity="0.24" />
          <ellipse cx="120" cy="112" rx="44" ry="8" fill="#FFFFFF" />
          <path d="M88 64H152V90C152 102 141 110 128 110H112C99 110 88 102 88 90V64Z" fill="#FAF7F2" stroke="#C8A27A" strokeWidth="2.5" />
          <ellipse cx="120" cy="64" rx="32" ry="6" fill="#E3B95F" />
          <line x1="138" y1="64" x2="148" y2="82" stroke="#C8A27A" strokeWidth="1.8" />
          <rect x="142" y="80" width="12" height="14" rx="2" fill="#3C2A21" />
          <path d="M108 46C106 38 113 35 112 27" stroke="#C8A27A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M124 44C122 36 129 33 128 25" stroke="#A67E56" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'croissant':
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#F7EFE4" />
          <ellipse cx="120" cy="112" rx="64" ry="12" fill="#FFFFFF" />
          <path d="M62 96C68 70 92 54 120 54C148 54 172 70 178 96C166 102 154 98 148 92C138 98 102 98 92 92C86 98 74 102 62 96Z" fill="#D19555" stroke="#8C5828" strokeWidth="2" />
          <path d="M98 56C104 72 104 86 96 94" stroke="#8C5828" strokeWidth="2" strokeLinecap="round" />
          <path d="M120 54C122 72 122 86 120 96" stroke="#8C5828" strokeWidth="2" strokeLinecap="round" />
          <path d="M142 56C136 72 136 86 144 94" stroke="#8C5828" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'panini':
    case 'sourdough':
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#F4EBE0" />
          <ellipse cx="120" cy="112" rx="66" ry="12" fill="#FFFFFF" />
          <rect x="66" y="64" width="108" height="36" rx="14" fill="#C89B62" stroke="#7A4E27" strokeWidth="2" />
          <path d="M72 82C88 76 102 88 120 82C138 76 152 88 168 82" stroke="#5B7E47" strokeWidth="6" strokeLinecap="round" />
          <line x1="88" y1="68" x2="104" y2="96" stroke="#523B2F" strokeWidth="3" strokeOpacity="0.45" strokeLinecap="round" />
          <line x1="114" y1="68" x2="130" y2="96" stroke="#523B2F" strokeWidth="3" strokeOpacity="0.45" strokeLinecap="round" />
          <line x1="140" y1="68" x2="156" y2="96" stroke="#523B2F" strokeWidth="3" strokeOpacity="0.45" strokeLinecap="round" />
        </svg>
      );
    case 'tart':
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#F3EAE0" />
          <ellipse cx="120" cy="112" rx="58" ry="11" fill="#FFFFFF" />
          <path d="M74 78H166L156 106H84L74 78Z" fill="#C8A27A" stroke="#7A4E27" strokeWidth="2" />
          <ellipse cx="120" cy="78" rx="46" ry="10" fill="#3C2A21" />
          <circle cx="120" cy="74" r="6" fill="#C8A27A" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 150" className="w-full h-full" fill="none">
          <rect width="240" height="150" fill="#3C2A21" />
          <rect x="24" y="24" width="192" height="102" rx="14" fill="#523B2F" stroke="#C8A27A" strokeWidth="1.5" />
          <text x="40" y="56" fill="#C8A27A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">BREW & BROWSE PASS</text>
          <text x="40" y="84" fill="#FAF7F2" fontSize="18" fontWeight="700" fontFamily="Playfair Display, serif">Colombo 07 Access</text>
          <rect x="40" y="98" width="60" height="8" rx="4" fill="#C8A27A" />
          <circle cx="184" cy="75" r="18" fill="#C8A27A" fillOpacity="0.25" />
          <circle cx="184" cy="75" r="8" fill="#C8A27A" />
        </svg>
      );
  }
}

export function BookCoverArt({ title, author, genre, coverTheme, format }) {
  const palettes = {
    indigo: { bg: '#263042', accent: '#C8A27A', spine: '#1B2230', text: '#FAF7F2' },
    terracotta: { bg: '#6E3629', accent: '#E8C59E', spine: '#4F251B', text: '#FAF7F2' },
    amber: { bg: '#4E3724', accent: '#E4B169', spine: '#352417', text: '#FAF7F2' },
    slate: { bg: '#2D3739', accent: '#B8C4BA', spine: '#1E2527', text: '#FAF7F2' },
    emerald: { bg: '#233B32', accent: '#C8A27A', spine: '#172721', text: '#FAF7F2' },
    espresso: { bg: '#3C2A21', accent: '#DFC6AB', spine: '#261A14', text: '#FAF7F2' },
  };
  const pal = palettes[coverTheme] || palettes.espresso;

  return (
    <div
      className="relative w-full h-44 rounded-xl overflow-hidden flex shadow-warm-sm border border-[#3C2A21]/10"
      style={{ backgroundColor: pal.bg }}
    >
      {/* Book Spine */}
      <div className="w-4 h-full shrink-0" style={{ backgroundColor: pal.spine }} />
      {/* Cover Content */}
      <div className="flex-1 p-4 flex flex-col justify-between relative">
        <div className="flex items-center justify-between">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{ backgroundColor: `${pal.accent}25`, color: pal.accent }}
          >
            {genre}
          </span>
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded border"
            style={{ borderColor: `${pal.accent}50`, color: pal.accent }}
          >
            {format === 'digital' ? 'EPUB + AUDIO' : 'RFID EDITION'}
          </span>
        </div>

        <div className="my-1">
          <h4
            className="font-serif text-base font-bold leading-snug line-clamp-2"
            style={{ color: pal.text }}
          >
            {title}
          </h4>
          <p className="text-xs mt-1 opacity-80" style={{ color: pal.accent }}>
            {author}
          </p>
        </div>

        {/* Decorative Geometric Motif */}
        <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: `${pal.accent}30` }}>
          <span className="text-[10px] tracking-wider uppercase opacity-75" style={{ color: pal.text }}>
            Brew & Browse Curated
          </span>
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pal.accent }} />
            <span className="w-2 h-2 rounded-full opacity-50" style={{ backgroundColor: pal.accent }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LankaQrMatrix({ size = 148 }) {
  // Clean deterministic stylized LANKAQR code matrix
  const pattern = [
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
    1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1,
    1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
    1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1,
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
    0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
    1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1,
    0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0,
    1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1,
    1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1,
    1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 1, 0,
    1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1,
    1, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1,
  ];
  const dim = 13;
  const cell = 10;
  const pad = 12;
  const vb = dim * cell + pad * 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} className="mx-auto rounded-xl bg-white p-1 border-2 border-[#C8102E]/30 shadow-sm">
      <rect width={vb} height={vb} rx="10" fill="#FFFFFF" />
      {pattern.map((bit, idx) => {
        if (!bit) return null;
        const r = Math.floor(idx / dim);
        const c = idx % dim;
        const isCorner =
          (r < 5 && c < 5) || (r < 5 && c >= dim - 5) || (r >= dim - 5 && c < 5);
        return (
          <rect
            key={idx}
            x={pad + c * cell}
            y={pad + r * cell}
            width={cell - 1.2}
            height={cell - 1.2}
            rx="1.5"
            fill={isCorner ? '#3C2A21' : '#1E1E1E'}
          />
        );
      })}
      {/* LANKAQR Center Emblem */}
      <rect x={vb / 2 - 14} y={vb / 2 - 14} width="28" height="28" rx="6" fill="#FFFFFF" />
      <rect x={vb / 2 - 11} y={vb / 2 - 11} width="22" height="22" rx="4" fill="#C8102E" />
      <text
        x={vb / 2}
        y={vb / 2 + 3.5}
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        LQR
      </text>
    </svg>
  );
}
