import { DashboardShell } from "@/components/dashboard/dashboard-shell";
export function SimplePage({ role, title, description }: { role: "customer" | "provider" | "admin"; title: string; description: string }) { return <DashboardShell role={role}><h1 className="text-3xl font-black">{title}</h1><div className="surface mt-6 p-6 text-slate-600">{description}</div></DashboardShell>; }
