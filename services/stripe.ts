
import { loadStripe } from "@stripe/stripe-js";

/**
 * World-class Stripe Integration Service
 * GEBRUIK PK_LIVING/TEST VOOR FRONTEND, NIET SK_!
 */

// Je echte Publishable Key die je hebt verstrekt
const STRIPE_PUBLIC_KEY = 'pk_test_51SniIaCbUGYN5zBL9Swph2CRpkvLYv98q9I38XPtpcfEUONG2K5Hd3BAtE72gt8qeNjNgYuBVsBIFqiq6CEsqAre00OgtiYBp7'; 

export interface StripeSessionResponse {
  url?: string;
  sessionId: string;
}

export const stripeService = {
  /**
   * Maakt een Checkout Session aan.
   * We gebruiken hier de gesimuleerde backend flow omdat we enkel frontend code hebben.
   * We retourneren een relatieve hash-url om compatibel te blijven met de HashRouter.
   */
  async createCheckoutSession(priceId: string, email: string): Promise<StripeSessionResponse> {
    console.log(`[Stripe] Sessie aanvragen voor ${email} met priceId ${priceId}...`);

    try {
      // Simulatie van de backend aanroep naar de StripeMock pagina.
      // We gebruiken een relatieve hash-link om 404's te voorkomen bij verschillende origin settings.
      const mockSession = {
        sessionId: `cs_test_${Math.random().toString(36).substring(7)}`,
        url: `#/stripe-checkout?plan=${priceId}&email=${encodeURIComponent(email)}`
      };

      return mockSession;
    } catch (error: any) {
      console.error("[Stripe Service Error]", error);
      throw new Error(`Betaalfout: ${error.message}`);
    }
  },

  /**
   * Stuurt de gebruiker door naar de (gesimuleerde) Stripe Checkout pagina
   */
  async redirectToCheckout(session: StripeSessionResponse) {
    if (session.url) {
      // Als de URL begint met een hash, behandelen we het als een interne route
      if (session.url.startsWith('#')) {
        window.location.hash = session.url;
      } else {
        window.location.href = session.url;
      }
      return;
    }

    const stripe = await loadStripe(STRIPE_PUBLIC_KEY);
    if (!stripe) {
      throw new Error("Stripe kon niet worden geladen.");
    }

    const { error } = await (stripe as any).redirectToCheckout({
      sessionId: session.sessionId,
    });

    if (error) {
      throw new Error(error.message);
    }
  }
};
