// Icon 3D cho 4 mục tiêu (Phát triển ngôn ngữ, Nuôi dưỡng cảm xúc, Rèn luyện tư duy, Tự tin thể hiện).
// Vẽ bằng SVG: nền tròn chuyển màu + vật thể có đổ bóng, điểm sáng -> trông nổi khối, nét luôn sắc ở mọi kích thước.

// Nền tròn bóng: màu sáng ở góc trên trái, đậm dần xuống dưới, có viền sáng và vệt bóng phía trên
function Orb({ id, from, to, children }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_8px_10px_rgba(11,63,140,0.25)]" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-bg`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </radialGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#000" floodOpacity="0.28" />
        </filter>
      </defs>
      <circle cx="50" cy="50" r="48" fill={`url(#${id}-bg)`} />
      <circle cx="50" cy="50" r="46.5" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" />
      <ellipse cx="44" cy="24" rx="30" ry="15" fill={`url(#${id}-shine)`} />
      <g filter={`url(#${id}-shadow)`}>{children}</g>
    </svg>
  );
}

function Book() {
  return (
    <Orb id="gi-book" from="#ffe37a" to="#f2a900">
      <defs>
        <linearGradient id="gi-page" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8eef8" />
        </linearGradient>
      </defs>
      {/* bìa sách */}
      <path d="M18 34 Q34 28 50 36 Q66 28 82 34 V72 Q66 66 50 74 Q34 66 18 72 Z" fill="#0b3f8c" />
      {/* 2 trang giấy */}
      <path d="M21 31 Q35 25 49 33 V70 Q35 63 21 68 Z" fill="url(#gi-page)" />
      <path d="M79 31 Q65 25 51 33 V70 Q65 63 79 68 Z" fill="url(#gi-page)" />
      {/* dòng chữ */}
      <g stroke="#9db4d8" strokeWidth="1.8" strokeLinecap="round">
        <path d="M27 39 Q36 35 44 40" /><path d="M27 46 Q36 42 44 47" /><path d="M27 53 Q36 49 44 54" />
        <path d="M56 40 Q64 35 73 39" /><path d="M56 47 Q64 42 73 46" /><path d="M56 54 Q64 49 73 53" />
      </g>
      <path d="M50 34 V72" stroke="#c9d6ea" strokeWidth="1.5" />
      {/* dải đánh dấu trang */}
      <path d="M62 30 V46 L65.5 42.5 L69 46 V29" fill="#e5195f" />
    </Orb>
  );
}

function Heart() {
  return (
    <Orb id="gi-heart" from="#c3ec7a" to="#5fa31f">
      <defs>
        <radialGradient id="gi-heart-fill" cx="38%" cy="32%" r="70%">
          <stop offset="0" stopColor="#ff7aa6" />
          <stop offset="1" stopColor="#d10f50" />
        </radialGradient>
      </defs>
      <path d="M50 78 C24 61 17 48 19 37 C21 26 31 21 39 22 C45 23 48 27 50 31 C52 27 55 23 61 22 C69 21 79 26 81 37 C83 48 76 61 50 78 Z" fill="url(#gi-heart-fill)" />
      {/* điểm sáng */}
      <ellipse cx="34" cy="34" rx="7" ry="4.5" fill="#fff" opacity="0.7" transform="rotate(-30 34 34)" />
      <circle cx="43" cy="29" r="2" fill="#fff" opacity="0.6" />
    </Orb>
  );
}

function Brain() {
  return (
    <Orb id="gi-brain" from="#7fdcff" to="#0089c7">
      <defs>
        <radialGradient id="gi-brain-fill" cx="40%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffd6e6" />
          <stop offset="1" stopColor="#f48fb5" />
        </radialGradient>
      </defs>
      {/* 2 bán cầu não */}
      <path d="M49 25 C40 20 29 24 28 32 C21 34 19 43 23 48 C18 54 22 63 30 64 C32 72 42 75 49 70 Z" fill="url(#gi-brain-fill)" />
      <path d="M51 25 C60 20 71 24 72 32 C79 34 81 43 77 48 C82 54 78 63 70 64 C68 72 58 75 51 70 Z" fill="url(#gi-brain-fill)" />
      {/* nếp gấp */}
      <g fill="none" stroke="#d45d8c" strokeWidth="2" strokeLinecap="round">
        <path d="M38 30 C35 36 41 39 37 45" /><path d="M30 50 C36 49 38 54 43 52" /><path d="M36 62 C38 57 44 59 44 55" />
        <path d="M62 30 C65 36 59 39 63 45" /><path d="M70 50 C64 49 62 54 57 52" /><path d="M64 62 C62 57 56 59 56 55" />
      </g>
      <ellipse cx="36" cy="31" rx="5" ry="3" fill="#fff" opacity="0.65" transform="rotate(-25 36 31)" />
      {/* tia sáng ý tưởng */}
      <g stroke="#fdc90f" strokeWidth="3" strokeLinecap="round">
        <path d="M50 12 V17" /><path d="M66 15 L63 19" /><path d="M34 15 L37 19" />
      </g>
    </Orb>
  );
}

function Trophy() {
  return (
    <Orb id="gi-trophy" from="#ff7aa6" to="#c40f4e">
      <defs>
        <linearGradient id="gi-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2a8" />
          <stop offset="0.45" stopColor="#fdc90f" />
          <stop offset="1" stopColor="#d99a00" />
        </linearGradient>
      </defs>
      {/* quai cúp */}
      <path d="M33 30 H23 C22 44 29 51 37 52" fill="none" stroke="url(#gi-gold)" strokeWidth="5" strokeLinecap="round" />
      <path d="M67 30 H77 C78 44 71 51 63 52" fill="none" stroke="url(#gi-gold)" strokeWidth="5" strokeLinecap="round" />
      {/* thân cúp */}
      <path d="M31 24 H69 V36 C69 49 61 57 50 58 C39 57 31 49 31 36 Z" fill="url(#gi-gold)" />
      <rect x="46" y="57" width="8" height="9" fill="#e0a800" />
      {/* đế */}
      <rect x="36" y="66" width="28" height="6" rx="2" fill="url(#gi-gold)" />
      <rect x="32" y="72" width="36" height="7" rx="2.5" fill="#0b3f8c" />
      {/* ngôi sao + điểm sáng */}
      <path d="M50 31 L52.6 36.4 L58.5 37.1 L54.1 41.1 L55.3 47 L50 44.1 L44.7 47 L45.9 41.1 L41.5 37.1 L47.4 36.4 Z" fill="#fff" opacity="0.9" />
      <path d="M35 27 C35 36 37 43 41 48" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" fill="none" />
    </Orb>
  );
}

export const goalIcons = { book: Book, heart: Heart, brain: Brain, trophy: Trophy };
