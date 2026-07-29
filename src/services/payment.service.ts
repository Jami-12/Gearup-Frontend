import { api } from "@/services/api";
export const paymentService = { create: async (rentalId: string) => (await api.post<{ data: { url: string } }>("/api/payments/create", { rentalId })).data };
