"use client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { useQuery } from "@tanstack/react-query";
import { rentalService } from "@/services/rental.service";
import { StatusBadge } from "@/components/shared/status-badge";
import Link from "next/link";
export default function OrdersPage() { const {data} = useQuery({queryKey:["rentals"],queryFn:rentalService.list}); return <DashboardShell role="customer"><h1 className="text-3xl font-black">My orders</h1><div className="surface mt-6 overflow-x-auto p-4"><table className="w-full text-sm"><thead><tr className="border-b text-left"><th className="p-3">Gear</th><th className="p-3">Dates</th><th className="p-3">Status</th><th/></tr></thead><tbody>{data?.data.map(r => <tr className="border-b" key={r.id}><td className="p-3">{r.gear?.name ?? "Rental"}</td><td className="p-3">{r.startDate.slice(0,10)}</td><td className="p-3"><StatusBadge status={r.status}/></td><td><Link className="font-bold text-brand" href={`/dashboard/customer/orders/${r.id}`}>View</Link></td></tr>)}</tbody></table></div></DashboardShell>; }
