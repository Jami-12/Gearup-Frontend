"use client";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { gearService } from "@/services/gear.service";
import { GEAR_IMAGE } from "@/constants";
import Link from "next/link";
export default function GearDetailsPage() { const { id } = useParams<{ id: string }>(); const { data, isLoading } = useQuery({ queryKey: ["gear", id], queryFn: () => gearService.byId(id) }); const gear = data?.data; if (isLoading) return <div className="page"><div className="h-96 animate-pulse rounded-2xl bg-slate-200"/></div>; if (!gear) return <div className="page">Gear not found.</div>; return <div className="page grid gap-8 lg:grid-cols-2"><div className="relative h-96 overflow-hidden rounded-2xl"><Image fill className="object-cover" src={gear.images?.[0] ?? gear.image ?? GEAR_IMAGE} alt={gear.name}/></div><div><p className="font-bold text-brand">{gear.category?.name ?? "Outdoor gear"}</p><h1 className="mt-2 text-4xl font-black">{gear.name}</h1><p className="mt-5 leading-7 text-slate-600">{gear.description}</p><p className="mt-6 text-2xl font-black text-brand">৳{gear.pricePerDay} <span className="text-sm text-slate-500">per day</span></p><div className="surface mt-6 p-5"><p className="font-bold">Ready when you are</p><p className="mt-1 text-sm text-slate-600">Choose your rental dates at checkout.</p><Link href={`/dashboard/customer/orders?gearId=${gear.id}`} className="mt-4 inline-block rounded-xl bg-brand px-5 py-3 font-bold text-white">Rent now</Link></div></div></div>; }
