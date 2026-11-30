const mapSrc =
  "https://www.openstreetmap.org/export/embed.html?bbox=29.5439%2C-1.5530%2C29.7231%2C-1.4548&layer=mapnik&marker=-1.5036%2C29.6336";

export default function MusanzeMap({ className = "h-64" }) {
  return (
    <div className={`relative overflow-hidden bg-[#eee8d9] ${className}`}>
      <iframe
        title="Map showing Musanze, Rwanda"
        src={mapSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
      />
      <span className="absolute right-3 top-3 rounded-full bg-cream/85 px-3 py-1.5 text-[10px] font-medium tracking-wide text-forest/55 backdrop-blur">
        Musanze, Rwanda
      </span>
    </div>
  );
}
