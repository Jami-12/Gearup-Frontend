import { STATUS_STYLE } from "@/constants";
import type { RentalStatus } from "@/types";
export function StatusBadge({ status }: { status: RentalStatus }) { return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_STYLE[status]}`}>{status.replaceAll("_", " ")}</span>; }
