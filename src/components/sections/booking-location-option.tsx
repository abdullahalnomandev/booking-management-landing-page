import type { LucideIcon } from "lucide-react";
import {
  Building2,
  MapPinned,
  Plane,
  TrainFront,
} from "lucide-react";
import type { BookingLocationKind } from "@/data/booking-locations";

const kindIcons: Record<BookingLocationKind, LucideIcon> = {
  airport: Plane,
  hotel: Building2,
  station: TrainFront,
  city: MapPinned,
};

export function BookingLocationOptionRow({
  label,
  address,
  kind,
}: {
  label: string;
  address: string;
  kind: BookingLocationKind;
}) {
  const Icon = kindIcons[kind];

  return (
    <div className="flex min-w-0 items-center gap-3 py-0.5">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#ebe6df] text-neutral-600">
        <Icon className="size-[18px]" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] leading-snug font-semibold text-neutral-900">
          {label}
        </span>
        <span className="mt-0.5 block truncate text-[13px] leading-snug text-neutral-500">
          {address}
        </span>
      </span>
    </div>
  );
}