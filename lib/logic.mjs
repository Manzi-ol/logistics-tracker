export const STATUSES = ["created", "picked_up", "in_transit", "delivered"];

export const SEED_SHIPMENTS = [
  { code: "KGL-MSR-001", origin: "Kigali", destination: "Musanze", distance: 95, status: "in_transit", created: "2026-12-01" },
  { code: "KGL-HYE-002", origin: "Kigali", destination: "Huye", distance: 135, status: "delivered", created: "2026-11-27" }
];

export function advance(status) {
  const index = STATUSES.indexOf(status);
  if (index < 0 || index === STATUSES.length - 1) return status;
  return STATUSES[index + 1];
}

export function etaDays(distance) {
  if (!Number.isFinite(Number(distance)) || Number(distance) <= 0) return 0;
  return Math.max(1, Math.ceil(Number(distance) / 400));
}

export function makeCode(origin, destination, sequence) {
  const clean = (value) => String(value || "X").replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase() || "XXX";
  return clean(origin) + "-" + clean(destination) + "-" + String(sequence).padStart(3, "0");
}

export function findByCode(shipments, code) {
  const needle = String(code || "").trim().toUpperCase();
  return shipments.find((shipment) => shipment.code.toUpperCase() === needle) || null;
}

export function statusIndex(status) {
  return STATUSES.indexOf(status);
}

export function nextCode(shipments) {
  const max = shipments.reduce((top, shipment) => {
    const parts = shipment.code.split("-");
    return Math.max(top, Number(parts[2]) || 0);
  }, 0);
  return max + 1;
}
