/**
 * Privacy-conscious event dispatcher for Sanchara Works.
 * Emits non-PII custom events and respects Do-Not-Track (DNT).
 */

export type AnalyticsEventType =
  | 'cta_click'
  | 'inquiry_submitted'
  | 'solution_step_view'
  | 'workflow_whatsapp_click';

export function trackEvent(
  name: AnalyticsEventType,
  properties?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;

  if (navigator.doNotTrack === '1' || (window as any).doNotTrack === '1') {
    return;
  }

  const sanitizedProps: Record<string, string | number | boolean> = {};
  if (properties) {
    for (const [key, val] of Object.entries(properties)) {
      if (['name', 'email', 'phone', 'message', 'problem', 'description', 'password'].includes(key.toLowerCase())) {
        continue;
      }
      sanitizedProps[key] = val;
    }
  }

  try {
    window.dispatchEvent(
      new CustomEvent('sanchara_analytics', {
        detail: {
          event: name,
          properties: sanitizedProps,
          timestamp: Date.now(),
          path: window.location.pathname
        }
      })
    );
  } catch {
    // Fail silently without affecting user flows
  }
}
