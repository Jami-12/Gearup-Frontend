import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
export const metadata: Metadata = { title: { default: "GearUp | Rent gear for every adventure", template: "%s | GearUp" }, description: "Rent sports and outdoor equipment instantly." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body><AppProviders><SiteHeader /><main>{children}</main><SiteFooter /></AppProviders></body></html>; }
