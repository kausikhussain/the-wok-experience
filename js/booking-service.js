/**
 * ============================================================================
 * THE WOK — CONFIGURABLE BOOKING SERVICE ADAPTER (js/booking-service.js)
 * ============================================================================
 * Connects reservation requests to `WOK_DATA.bookingConfig.endpointUrl` when
 * configured in production. When no backend endpoint is configured, operates
 * explicitly in Demo Preview Mode and NEVER fakes a confirmed live booking.
 * No API secrets are ever stored in client-side code.
 * ============================================================================
 */
import { WOK_DATA } from './data.js';

let inFlight = false;

export function isLiveBackendConfigured() {
  return Boolean(WOK_DATA.bookingConfig && WOK_DATA.bookingConfig.endpointUrl);
}

export async function submitReservation(payload) {
  if (inFlight) {
    return { ok: false, mode: 'busy', error: 'Submission already in progress. Please wait.' };
  }

  inFlight = true;
  const endpoint = WOK_DATA.bookingConfig?.endpointUrl;

  try {
    if (endpoint) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timeout);

        if (!res.ok) {
          throw new Error(`Reservation service returned HTTP ${res.status}`);
        }
        const json = await res.json().catch(() => ({}));
        if (!json || json.accepted !== true) {
          throw new Error(json?.message || 'Reservation service did not confirm acceptance.');
        }
        return {
          ok: true,
          mode: 'live',
          referenceId: String(json.referenceId || 'LIVE-ACCEPTED'),
          message: String(json.message || 'Your table request has been received by our reservations desk.')
        };
      } finally {
        clearTimeout(timeout);
      }
    }

    // Explicit Demo Preview Flow (no live backend connected)
    await new Promise((r) => setTimeout(r, 320));
    return {
      ok: true,
      mode: 'demo',
      referenceId: 'DEMO-PREVIEW',
      message:
        'Demo preview only — no reservation backend is configured on this static site, so no table has been booked or SMS sent. Replace bookingConfig.endpointUrl in js/data.js before launch.'
    };
  } catch (err) {
    return {
      ok: false,
      mode: endpoint ? 'live' : 'demo',
      error: err?.name === 'AbortError'
        ? 'Request timed out. Please check your connection and try again.'
        : (err?.message || 'Unable to reach reservation service.')
    };
  } finally {
    inFlight = false;
  }
}
