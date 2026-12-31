import { track } from '@vercel/analytics';
import { getAnalyticsConsent } from '@/app/lib/privacy-consent';

type ProductEventValue = string | number | boolean;

/** Product analytics is opt-in and intentionally has a small, stable surface. */
export function trackProductEvent(name: string, properties: Record<string, ProductEventValue> = {}) {
  if (typeof window === 'undefined' || getAnalyticsConsent() !== 'accepted') return;
  void track(name, properties);
}
