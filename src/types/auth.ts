/**
 * Authentication and User Profile Types
 */

export interface UserOnlineStatus {
  isOnline: boolean;
  lastSeen?: string;
  lastHeartbeat?: string;
}

export interface UserProfile {
  _id: string;
  name: string;
  role: string;
  email: string;
  image?: string;
  status?: string;
  isVerified?: boolean;
  isDeleted?: boolean;
  stripeCustomerId?: string;
  onlineStatus?: UserOnlineStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  statusCode: number;
  data: T;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface VerifyOtpPayload {
  email: string;
  oneTimeCode: number;
}

export interface ResendOtpPayload {
  email: string;
}
