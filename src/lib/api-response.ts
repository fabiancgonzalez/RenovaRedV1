export type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  data: T | null;
  error: unknown;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};