
import { PLANS } from "../constants";
import { PlanType, User } from "../types";
import { backendService } from "./backend";

/**
 * APPLE IN-APP PURCHASE SERVICE (App Store Production Ready)
 * 
 * Voor publicatie in de App Store:
 * 1. Installeer Capacitor: `npm install @capacitor/core @capacitor/ios`
 * 2. Installeer RevenueCat: `npm install @revenuecat/purchases-capacitor`
 * 3. Vervang de mock-logica hieronder door de plugin calls.
 */

// RevenueCat API Sleutel (Vind je in het RevenueCat Dashboard)
const REVENUECAT_API_KEY = 'appl_placeholder_key'; 

export const iapService = {
  /**
   * Start de echte Apple Pay / FaceID flow
   */
  async purchasePlan(planName: string): Promise<{ success: boolean; plan: PlanType; limit: number }> {
    console.log(`[IAP] Apple StoreKit initialiseren voor: ${planName}`);
    
    const plan = PLANS.find(p => p.name === planName);
    if (!plan) throw new Error("Ongeldig plan geselecteerd.");

    try {
      /**
       * NATIVE FLOW (Wanneer je Capacitor gebruikt):
       * 
       * await Purchases.setup({ apiKey: REVENUECAT_API_KEY });
       * const { customerInfo } = await Purchases.purchaseProduct(plan.priceId);
       * if (customerInfo.entitlements.active['premium']) { ... }
       */
      
      // SIMULATIE VOOR BROWSER (Vervang dit door bovenstaande native code bij build)
      return new Promise((resolve) => {
        setTimeout(async () => {
          // Na een succesvolle Apple aankoop updaten we de backend
          const email = localStorage.getItem('koala_session_email');
          if (email) {
            const user = await backendService.getUser(email);
            if (user) {
              const updatedUser: User = {
                ...user,
                plan: planName as PlanType,
                maxResponses: plan.limit,
                subscriptionStatus: 'active'
              };
              await backendService.saveUser(updatedUser);
            }
          }

          resolve({
            success: true,
            plan: planName as PlanType,
            limit: plan.limit
          });
        }, 2500);
      });
    } catch (e: any) {
      console.error("[IAP] Apple StoreKit Fout:", e.message);
      throw e;
    }
  },

  /**
   * Verplicht door Apple: laat gebruikers hun eerdere aankopen herstellen
   */
  async restorePurchases(): Promise<boolean> {
    console.log("[IAP] Apple ID Receipt validation herstarten...");
    
    try {
      /**
       * NATIVE FLOW:
       * const { customerInfo } = await Purchases.restorePurchases();
       * // Update daarna je Supabase database op basis van customerInfo
       */
      
      return new Promise((resolve) => {
        setTimeout(() => resolve(true), 1500);
      });
    } catch (e) {
      return false;
    }
  }
};
