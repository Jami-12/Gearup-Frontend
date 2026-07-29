import type { RentalStatus } from "@/types";
export const APP_NAME = "GearUp";
export const STATUS_STYLE: Record<RentalStatus, string> = { PLACED: "bg-amber-100 text-amber-800", CONFIRMED: "bg-blue-100 text-blue-800", PAID: "bg-violet-100 text-violet-800", PICKED_UP: "bg-emerald-100 text-emerald-800", RETURNED: "bg-slate-200 text-slate-700", CANCELLED: "bg-rose-100 text-rose-800" };
export const GEAR_IMAGE = "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80";
