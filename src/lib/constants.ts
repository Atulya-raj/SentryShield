export const SEVERITY_COLORS = {
  critical: "border-red-500 bg-red-50",
  warning: "border-orange-500 bg-orange-50",
  info: "border-blue-500 bg-blue-50"
} as const;

export const EVENT_BADGE_COLORS = {
  entry: "bg-blue-100 text-blue-700",
  breach: "bg-red-100 text-red-700",
  anomaly: "bg-orange-100 text-orange-700",
  maintenance: "bg-purple-100 text-purple-700",
  unknown: "bg-slate-100 text-slate-700",
} as const;

export const ROLE_COLORS = {
  admin: "bg-red-100 text-red-700",
  operator: "bg-blue-100 text-blue-700",
  technician: "bg-orange-100 text-orange-700",
  contractor: "bg-slate-100 text-slate-700",
  owner: "bg-purple-100 text-purple-700",
  family: "bg-green-100 text-green-700",
  guest: "bg-yellow-100 text-yellow-700",
  maid: "bg-pink-100 text-pink-700",
  worker: "bg-slate-100 text-slate-700"
} as const;
