export type DefaultApiResponse<T> = {
  success: boolean;
  message: T;
  error?: string;
};