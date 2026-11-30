export type BookingLocationKind = "airport" | "hotel" | "station" | "city";

export type BookingLocation = {
  label: string;
  address: string;
  kind: BookingLocationKind;
  keywords: string[];
};

export const bookingLocations: BookingLocation[] = [
  {
    label: "Rome Fiumicino Airport (FCO)",
    address: "Via dell'Aeroporto di Fiumicino, 00054 Fiumicino RM",
    kind: "airport",
    keywords: ["fco", "leonardo", "roma", "rome"],
  },
  {
    label: "Rome Ciampino Airport (CIA)",
    address: "Via Appia Nuova, 1651, 00178 Roma RM",
    kind: "airport",
    keywords: ["cia", "roma", "rome"],
  },
  {
    label: "Rome Termini Station",
    address: "Piazza dei Cinquecento, 00185 Roma RM",
    kind: "station",
    keywords: ["termini", "roma", "rome", "train"],
  },
  {
    label: "Hotel Hassler Roma",
    address: "Piazza Trinità dei Monti, 6, 00187 Roma RM",
    kind: "hotel",
    keywords: ["spanish steps", "roma", "rome", "hotel"],
  },
  {
    label: "Florence Santa Maria Novella",
    address: "Piazza della Stazione, 50123 Firenze FI",
    kind: "station",
    keywords: ["firenze", "florence", "smn", "train"],
  },
  {
    label: "Hotel Brunelleschi",
    address: "Piazza Sant'Elisabetta, 3, 50122 Firenze FI",
    kind: "hotel",
    keywords: ["firenze", "florence", "duomo", "hotel"],
  },
  {
    label: "Milan Malpensa Airport (MXP)",
    address: "21010 Ferno VA",
    kind: "airport",
    keywords: ["mxp", "milano", "milan"],
  },
  {
    label: "Venice Marco Polo Airport (VCE)",
    address: "Via Galileo Galilei, 30/1, 30173 Venezia VE",
    kind: "airport",
    keywords: ["vce", "venezia", "venice"],
  },
  {
    label: "Venice Santa Lucia Station",
    address: "Fondamenta Santa Lucia, 30121 Venezia VE",
    kind: "station",
    keywords: ["venezia", "venice", "train"],
  },
  {
    label: "Naples Central Station",
    address: "Corso Arnaldo Lucci, 80142 Napoli NA",
    kind: "station",
    keywords: ["napoli", "naples", "train"],
  },
  {
    label: "Positano Marina",
    address: "Via Marina Grande, 84017 Positano SA",
    kind: "city",
    keywords: ["amalfi", "coast", "positano"],
  },
  {
    label: "Siena Historic Centre",
    address: "Piazza del Campo, 53100 Siena SI",
    kind: "city",
    keywords: ["tuscany", "siena"],
  },
];

export type BookingLocationOption = BookingLocation & { value: string };

export function filterBookingLocations(
  query: string,
  limit = 8,
): BookingLocationOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const list = bookingLocations.filter(
    (loc) =>
      loc.label.toLowerCase().includes(q) ||
      loc.address.toLowerCase().includes(q) ||
      loc.keywords.some((k) => k.includes(q) || q.includes(k)),
  );

  return list.slice(0, limit).map((loc) => ({
    ...loc,
    value: loc.label,
  }));
}
