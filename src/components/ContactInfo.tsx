import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ONG_INFO } from "@/data/cats";

export function ContactInfo() {
  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-stone-900">Informações da ONG</h3>

      <div className="flex items-start gap-3 text-sm text-stone-700">
        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <span>{ONG_INFO.address}</span>
      </div>

      <div className="flex items-start gap-3 text-sm text-stone-700">
        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <span>{ONG_INFO.visitingHours}</span>
      </div>

      <div className="flex items-center gap-3 text-sm text-stone-700">
        <Phone className="h-5 w-5 shrink-0 text-amber-600" />
        <span>{ONG_INFO.phone}</span>
      </div>

      <div className="flex items-center gap-3 text-sm text-stone-700">
        <Mail className="h-5 w-5 shrink-0 text-amber-600" />
        <span>{ONG_INFO.email}</span>
      </div>
    </div>
  );
}
