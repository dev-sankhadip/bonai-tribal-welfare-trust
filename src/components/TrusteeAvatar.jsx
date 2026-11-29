const palettes = [
  { background: '#dce4d8', garment: '#355444', accent: '#c58267' },
  { background: '#eee1d4', garment: '#8b6550', accent: '#d2ad64' },
  { background: '#dce4e1', garment: '#516a66', accent: '#bd795e' },
  { background: '#eee6cf', garment: '#78613f', accent: '#8b9b76' },
  { background: '#e5ddd4', garment: '#765951', accent: '#c8a05d' },
  { background: '#d8e2d5', garment: '#596c4d', accent: '#c28065' },
  { background: '#e8dfd3', garment: '#596878', accent: '#c29c59' },
  { background: '#dce3e1', garment: '#4d6864', accent: '#c8795d' },
  { background: '#ece1d1', garment: '#795e49', accent: '#8e9d75' },
  { background: '#dce4d8', garment: '#485f4d', accent: '#c08a64' },
  { background: '#e9ded8', garment: '#765957', accent: '#c5a35e' },
];

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

export default function TrusteeAvatar({ name, index, portrait }) {
  const palette = palettes[index % palettes.length];

  if (portrait) {
    return (
      <img
        className="trustee-card__avatar trustee-card__avatar--portrait"
        src={portrait}
        alt={`Portrait of ${name}`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <svg
      className="trustee-card__avatar"
      viewBox="0 0 240 180"
      role="img"
      aria-label={`Illustrative placeholder avatar for ${name}`}
      focusable="false"
    >
      <rect width="240" height="180" fill={palette.background} />
      <circle cx="211" cy="31" r="52" fill={palette.accent} opacity=".22" />
      <circle cx="25" cy="153" r="39" fill={palette.accent} opacity=".16" />
      <path d="M37 180c6-40 37-64 83-64s77 24 83 64H37Z" fill={palette.garment} />
      <path d="M104 113h32l10 20-26 19-26-19 10-20Z" fill="#d1a183" />
      <circle cx="120" cy="75" r="34" fill="#d1a183" />
      <rect x="17" y="16" width="48" height="27" rx="13.5" fill="#fffdf7" opacity=".92" />
      <text
        x="41"
        y="34"
        fill="#26483a"
        fontFamily="Arial, sans-serif"
        fontSize="12"
        fontWeight="700"
        letterSpacing="1"
        textAnchor="middle"
      >
        {getInitials(name)}
      </text>
    </svg>
  );
}
