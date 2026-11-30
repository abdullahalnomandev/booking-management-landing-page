"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, CalendarDays, MapPin, Minus, Plus } from "lucide-react";
import { AutoComplete, DatePicker, Input, notification } from "antd";
import { filterBookingLocations } from "@/data/booking-locations";
import { BookingLocationOptionRow } from "@/components/sections/booking-location-option";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { bookingFieldAllowClear } from "@/lib/booking-allow-clear";
import { cn } from "@/lib/utils";

const DATE_FORMAT = "MMM D, YYYY";
const FIELD_DISPLAY_FORMAT = "MMM D, YYYY";

const labelClass =
  "text-[0.65625em] font-medium tracking-[0.14em] text-neutral-400 uppercase";

const fieldCell =
  "group/cell flex min-h-[4em] min-w-0 flex-col justify-center border-b border-neutral-200/90 px-[1em] py-[0.75em] transition-colors duration-150 hover:bg-neutral-50/70 min-[960px]:min-h-[4.85em] min-[960px]:border-b-0 min-[960px]:border-r min-[960px]:border-neutral-200/90 min-[960px]:px-[1em] min-[960px]:py-[1em] min-[1440px]:px-[1.5em]";

function FieldShell({
  label,
  icon: Icon,
  children,
  className,
  cellCursor = "text",
}: {
  label: string;
  icon: typeof MapPin;
  children: ReactNode;
  className?: string;
  cellCursor?: "text" | "pointer";
}) {
  return (
    <div
      className={cn(
        fieldCell,
        cellCursor === "text" ? "cursor-text" : "cursor-pointer",
        className,
      )}
    >
      <p className={labelClass}>{label}</p>
      <div className="mt-[0.5em] flex items-center gap-[0.75em] min-[960px]:max-[1439px]:gap-[0.5em]">
        <Icon
          className="size-[1.125em] shrink-0 text-neutral-500 transition-colors group-hover/cell:text-neutral-600"
          strokeWidth={1.75}
        />
        <div className="hero-booking-control min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

const datePickerClass =
  "hero-booking-date hero-booking-field h-[1.867em] w-full min-w-0 border-0 p-0 shadow-none [&_.ant-picker-input]:h-[1.867em] [&_.ant-picker-input>input]:h-[1.867em] [&_.ant-picker-input>input]:min-w-[7.25em] [&_.ant-picker-input>input]:flex-1 [&_.ant-picker-input>input]:border-0 [&_.ant-picker-input>input]:p-0 [&_.ant-picker-input>input]:leading-snug [&_.ant-picker-input>input]:font-medium [&_.ant-picker-input>input]:text-neutral-900 [&_.ant-picker-input>input]:shadow-none";

const stepperBtn =
  "hero-action hero-action--stepper grid size-[2em] place-items-center rounded-lg border bg-white disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none";

function LocationAutocomplete({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const trimmed = value.trim();
  const hits = filterBookingLocations(value);
  const options = hits.map((opt) => ({
    value: opt.value,
    label: opt.label,
    address: opt.address,
    kind: opt.kind,
  }));
  const showDropdown = open && trimmed.length > 0;
  const showNotFound = trimmed.length > 0 && options.length === 0;

  return (
    <AutoComplete
      virtual={false}
      value={value}
      options={options}
      open={showDropdown}
      onOpenChange={setOpen}
      notFoundContent={
        showNotFound ? (
          <div className="hero-booking-location-empty">
            <p className="text-[14px] font-semibold text-neutral-800">
              Location not found
            </p>
            <p className="mt-1 text-[13px] leading-snug text-neutral-500">
              Try a city, airport, station, or hotel in Italy
            </p>
          </div>
        ) : null
      }
      onSelect={(v) => {
        onChange(String(v));
        setOpen(false);
      }}
      onChange={(v) => {
        onChange(v);
        setOpen(Boolean(String(v).trim()));
      }}
      placement="bottomLeft"
      getPopupContainer={() => document.body}
      popupMatchSelectWidth={false}
      listHeight={288}
      optionRender={(option) => (
        <BookingLocationOptionRow
          label={String(option.label ?? option.value)}
          address={String(option.data?.address ?? "")}
          kind={
            (option.data?.kind as
              | "airport"
              | "hotel"
              | "station"
              | "city") ?? "city"
          }
        />
      )}
      classNames={{
        root: "hero-booking-location-autocomplete",
        input: "hero-booking-location-input",
        popup: { root: "hero-booking-dropdown hero-booking-locations" },
      }}
      styles={{
        root: { minWidth: 0, maxWidth: "100%", overflow: "hidden" },
        input: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
        popup: {
          root: {
            minWidth: 320,
            maxWidth: "min(480px, calc(100vw - 2.5rem))",
          },
        },
      }}
    >
      <Input
        variant="borderless"
        allowClear={bookingFieldAllowClear}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        onFocus={() => setOpen(true)}
        onBlur={() => {
          window.setTimeout(() => setOpen(false), 150);
        }}
        title={value.trim() || undefined}
        className="hero-booking-field hero-booking-location-input h-[1.867em] w-full min-w-0 border-0 p-0 leading-snug font-medium text-neutral-900 shadow-none"
        styles={{
          input: {
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          },
        }}
      />
    </AutoComplete>
  );
}

export function HeroBookingBar({ className }: { className?: string }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [pickup, setPickup] = useState<Dayjs | null>(null);
  const [returnDate, setReturnDate] = useState<Dayjs | null>(null);
  const [passengers, setPassengers] = useState(1);

  const submit = () => {
    notification.info({
      message: "Tour page still not created",
      description: "It will create soon. In-Sha-Allah",
      placement: "topRight",
      duration: 6,
    });
  };

  const disablePast = (d: Dayjs) => d.isBefore(dayjs(), "day");

  const patchPickerPopup = (open: boolean) => {
    if (!open) return;
    requestAnimationFrame(() => {
      document.querySelectorAll(".hero-booking-dropdown").forEach((el) => {
        if (el instanceof HTMLElement) {
          el.dataset.lenisPrevent = "";
          el.dataset.lenisPreventWheel = "";
        }
      });
    });
  };

  const datePickerProps = {
    variant: "borderless" as const,
    allowClear: bookingFieldAllowClear,
    suffixIcon: null,
    popupClassName: "hero-booking-dropdown",
    placement: "bottomLeft" as const,
    onOpenChange: patchPickerPopup,
    getPopupContainer: () => document.body,
  };

  return (
    <div className={cn("hero-booking w-full", className)}>
      <div className="overflow-hidden rounded-[1em] border border-neutral-200/70 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04),0_12px_40px_-12px_rgba(15,23,42,0.14)]">
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 min-[960px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1.15fr)_minmax(7.75rem,1.05fr)_minmax(7.75rem,1.05fr)_minmax(0,0.72fr)_auto] min-[960px]:items-stretch">
          <FieldShell
            label="From"
            icon={MapPin}
            className="hero-booking-field--location min-[480px]:col-span-2 min-[960px]:col-span-1"
          >
            <LocationAutocomplete
              placeholder="City or airport"
              value={from}
              onChange={setFrom}
            />
          </FieldShell>

          <FieldShell
            label="To"
            icon={MapPin}
            className="hero-booking-field--location min-[480px]:col-span-2 min-[960px]:col-span-1"
          >
            <LocationAutocomplete
              placeholder="City or airport"
              value={to}
              onChange={setTo}
            />
          </FieldShell>

          <FieldShell
            label="Pickup"
            icon={CalendarDays}
            cellCursor="pointer"
            className="split-col-divider relative max-[959px]:border-r-0"
          >
            <DatePicker
              {...datePickerProps}
              placeholder="Select date"
              value={pickup}
              onChange={setPickup}
              disabledDate={disablePast}
              format={FIELD_DISPLAY_FORMAT}
              className={datePickerClass}
            />
          </FieldShell>

          <FieldShell
            label="Return"
            icon={CalendarDays}
            cellCursor="pointer"
            className="max-[959px]:border-r-0"
          >
            <DatePicker
              {...datePickerProps}
              placeholder="Select date"
              value={returnDate}
              onChange={setReturnDate}
              disabledDate={(d) =>
                disablePast(d) || (pickup ? d.isBefore(pickup, "day") : false)
              }
              format={FIELD_DISPLAY_FORMAT}
              className={datePickerClass}
            />
          </FieldShell>

          <div
            className={cn(
              fieldCell,
              "split-col-divider min-[480px]:col-span-2 max-[959px]:border-r-0 max-[959px]:border-b-0 min-[960px]:col-span-1",
            )}
          >
            <p className={labelClass}>Passengers</p>
            <div className="mt-[0.5em] flex items-center gap-[0.625em]">
              <button
                type="button"
                aria-label="Fewer passengers"
                disabled={passengers <= 1}
                onClick={() => setPassengers((n) => Math.max(1, n - 1))}
                className={cn(
                  stepperBtn,
                  "border-neutral-200 text-neutral-500 hover:border-neutral-300 hover:bg-neutral-50 disabled:border-neutral-100 disabled:text-neutral-300 disabled:shadow-none disabled:hover:bg-white",
                )}
              >
                <Minus className="size-[0.875em]" strokeWidth={2.5} />
              </button>
              <span className="min-w-[1.6em] text-center text-[0.9375em] font-semibold tracking-tight text-neutral-900 tabular-nums">
                {passengers}
              </span>
              <button
                type="button"
                aria-label="More passengers"
                onClick={() => setPassengers((n) => Math.min(8, n + 1))}
                className={cn(
                  stepperBtn,
                  "border-neutral-300 text-neutral-700 hover:border-forest/30 hover:text-forest hover:shadow-[0_0_0_3px_rgba(15,59,44,0.08)]",
                )}
              >
                <Plus className="size-[0.875em]" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="flex min-h-[3.75em] items-stretch border-t border-neutral-200/90 bg-neutral-50/40 p-[0.75em] min-[480px]:col-span-2 min-[960px]:col-span-1 min-[960px]:min-h-0 min-[960px]:items-center min-[960px]:border-t-0 min-[960px]:bg-transparent min-[960px]:px-[1em]">
            <button
              type="button"
              onClick={submit}
              className="hero-action hero-action--submit hero-cta hero-cta--forest bg-forest flex h-[2.93em] w-full min-w-0 items-center justify-center gap-[0.53em] rounded-[0.8em] px-[1.07em] text-[0.9375em] font-semibold tracking-[-0.01em] text-white shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.1)] min-[960px]:h-[3.1em] min-[960px]:rounded-lg min-[960px]:self-center min-[960px]:px-[1.4em]"
            >
              <span className="hero-cta__inner gap-[0.53em]">
                <span className="whitespace-nowrap">See prices</span>
                <ArrowRight
                  className="hero-action__icon size-[1.07em] shrink-0 opacity-95"
                  strokeWidth={2.25}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}