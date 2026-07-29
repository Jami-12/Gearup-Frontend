"use client";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { paymentService } from "@/services/payment.service";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
export default function PayPage() { const {id}=useParams<{id:string}>(); const m=useMutation({mutationFn:()=>paymentService.create(id),onSuccess:(r)=>{window.location.assign(r.data.url);},onError:()=>toast.error("Unable to start checkout")}); return <div className="page max-w-xl"><div className="surface p-8"><h1 className="text-3xl font-black">Secure checkout</h1><p className="mt-3 text-slate-600">You will be redirected to Stripe’s secure checkout page.</p><Button className="mt-6" onClick={()=>m.mutate()} disabled={m.isPending}>{m.isPending?"Redirecting…":"Continue to payment"}</Button></div></div>; }
