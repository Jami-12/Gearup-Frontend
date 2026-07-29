export type Role = "CUSTOMER" | "PROVIDER" | "ADMIN";
export type RentalStatus = "PLACED" | "CONFIRMED" | "PAID" | "PICKED_UP" | "RETURNED" | "CANCELLED";
export interface User { id: string; name: string; email: string; role: Role; status?: "ACTIVE" | "SUSPENDED"; }
export interface Gear { id: string; name: string; description: string; brand?: string; pricePerDay: number; images?: string[]; image?: string; category?: { id: string; name: string }; provider?: User; isAvailable?: boolean; specifications?: Record<string, string>; }
export interface Rental { id: string; gear?: Gear; startDate: string; endDate: string; totalPrice: number; status: RentalStatus; customer?: User; }
export interface ApiResponse<T> { success: boolean; message?: string; data: T; meta?: { page: number; limit: number; total: number; totalPage: number }; }
