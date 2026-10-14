import api from "./api";

export interface StripeStatusData {
  connected: boolean;
  chargesEnabled: boolean;
  payoutsEnabled: boolean;
  detailsSubmitted: boolean;
  accountId?: string;
}

export interface StripeOnboardData {
  url: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  statusCode: number;
  data: T;
}

export const payoutService = {
  /**
   * Get current merchant Stripe connected account status
   * GET /payouts/stripe-status
   */
  async getStripeStatus(): Promise<ApiResponse<StripeStatusData>> {
    return await api.get<ApiResponse<StripeStatusData>>("/payouts/stripe-status");
  },

  /**
   * Initiate Stripe Connect onboarding session
   * POST /payouts/stripe-onboard
   */
  async createStripeOnboard(): Promise<ApiResponse<StripeOnboardData>> {
    return await api.post<ApiResponse<StripeOnboardData>>("/payouts/stripe-onboard");
  },
};

export default payoutService;
