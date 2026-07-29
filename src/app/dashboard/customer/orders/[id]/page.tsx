"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { rentalService } from "@/services/rental.service";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StatusBadge } from "@/components/shared/status-badge";
import Link from "next/link";
export default function OrderDetail() { const {id}=useParams<{id:string}>(); const {data}=useQuery({queryKey:["rental",id],queryFn:()=>rentalService.byId(id)}); const rental=data?.data; return <DashboardShell role="customer"><h1 className="text-3xl font-black">Order details</h1>{rental && <div className="surface mt-6 space-y-4 p-6"><p className="text-xl font-bold">{rental.gear?.name}</p><StatusBadge status={rental.status}/><p>Rental: {rental.startDate.slice(0,10)} – {rental.endDate.slice(0,10)}</p><p className="font-bold">৳{rental.totalPrice}</p>{rental.status === "CONFIRMED" && <Link className="inline-block rounded-xl bg-brand px-4 py-3 font-bold text-white" href={`/dashboard/customer/orders/${id}/pay`}>Pay securely</Link>}</div>}</DashboardShell>; }
