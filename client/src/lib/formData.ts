import type { Plan, Addon } from "@shared/schema";

export const plans: Plan[] = [
  {
    id: "arcade",
    name: "Arcade",
    monthlyPrice: 9,
    yearlyPrice: 90,
    icon: "gamepad",
  },
  {
    id: "advanced",
    name: "Advanced",
    monthlyPrice: 12,
    yearlyPrice: 120,
    icon: "controller",
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 15,
    yearlyPrice: 150,
    icon: "crown",
  },
];

export const addons: Addon[] = [
  {
    id: "online-service",
    name: "Online service",
    description: "Access to multiplayer games",
    monthlyPrice: 1,
    yearlyPrice: 10,
  },
  {
    id: "larger-storage",
    name: "Larger storage",
    description: "Extra 1TB of cloud save",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
  {
    id: "customizable-profile",
    name: "Customizable profile",
    description: "Custom theme on your profile",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
];

export function getPlanPrice(planId: string, isYearly: boolean): number {
  const plan = plans.find((p) => p.id === planId);
  if (!plan) return 0;
  return isYearly ? plan.yearlyPrice : plan.monthlyPrice;
}

export function getAddonPrice(addonId: string, isYearly: boolean): number {
  const addon = addons.find((a) => a.id === addonId);
  if (!addon) return 0;
  return isYearly ? addon.yearlyPrice : addon.monthlyPrice;
}

export function calculateTotal(
  planId: string,
  selectedAddons: string[],
  isYearly: boolean
): number {
  const planPrice = getPlanPrice(planId, isYearly);
  const addonsTotal = selectedAddons.reduce(
    (sum, addonId) => sum + getAddonPrice(addonId, isYearly),
    0
  );
  return planPrice + addonsTotal;
}

export function formatPrice(price: number, isYearly: boolean): string {
  return isYearly ? `$${price}/yr` : `$${price}/mo`;
}
