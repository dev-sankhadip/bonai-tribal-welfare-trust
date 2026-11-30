export default function TrusteePortrait({ name, src }) {
  return (
    <img
      className="trustee-card__avatar"
      src={src}
      alt={`Portrait of ${name}`}
      loading="lazy"
      decoding="async"
    />
  );
}
