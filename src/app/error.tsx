"use client";
import { Button } from "@/components/ui/button";
export default function Error({ reset }: { error: Error; reset: () => void }) { return <div className="page text-center"><h1 className="text-3xl font-black">We couldn’t load this page</h1><p className="mt-3 text-slate-600">Check your connection and try again.</p><Button className="mt-6" onClick={reset}>Try again</Button></div>; }
