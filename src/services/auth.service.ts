import { api } from "@/services/api";
import type { ApiResponse, User } from "@/types";
export type AuthPayload = { email: string; password: string; name?: string; role?: string };
export const authService = { login: async (payload: AuthPayload) => (await api.post<ApiResponse<{ accessToken: string; user: User }>>("/api/auth/login", payload)).data, register: async (payload: AuthPayload) => (await api.post<ApiResponse<{ accessToken: string; user: User }>>("/api/auth/register", payload)).data, me: async () => (await api.get<ApiResponse<User>>("/api/auth/me")).data, update: async (payload: Partial<User>) => (await api.put<ApiResponse<User>>("/api/auth/me", payload)).data };
