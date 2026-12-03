import { ONG_INFO } from "@/data/cats";

export function LocationMap() {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <iframe
        src={ONG_INFO.mapEmbedUrl}
        title="Mapa de localização da ONG"
        className="h-72 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
