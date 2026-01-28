import { Button } from "@/components/ui/button";
import { plans, addons, formatPrice, calculateTotal } from "@/lib/formData";
import type { FormData } from "@shared/schema";

interface SummaryStepProps {
  formData: FormData;
  onConfirm: () => void;
  onBack: () => void;
  onChangePlan: () => void;
  isSubmitting?: boolean;
}

export function SummaryStep({
  formData,
  onConfirm,
  onBack,
  onChangePlan,
  isSubmitting,
}: SummaryStepProps) {
  const { planSelection, addons: selectedAddons } = formData;
  const isYearly = planSelection.billingCycle === "yearly";
  const selectedPlan = plans.find((p) => p.id === planSelection.planType);
  const selectedAddonsList = addons.filter((a) => selectedAddons.includes(a.id));
  const total = calculateTotal(planSelection.planType, selectedAddons, isYearly);

  const planPrice = selectedPlan 
    ? (isYearly ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice)
    : 0;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Finishing up
        </h1>
        <p className="text-muted-foreground mb-6 md:mb-8">
          Double-check everything looks OK before confirming.
        </p>

        <div className="bg-muted rounded-lg p-4 md:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <h3 className="font-bold text-foreground" data-testid="text-selected-plan">
                {selectedPlan?.name || "Unknown"} ({isYearly ? "Yearly" : "Monthly"})
              </h3>
              <button
                type="button"
                onClick={onChangePlan}
                className="text-sm text-muted-foreground underline hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                data-testid="button-change-plan"
              >
                Change
              </button>
            </div>
            <span className="font-bold text-foreground" data-testid="text-plan-price">
              {formatPrice(planPrice, isYearly)}
            </span>
          </div>

          {selectedAddonsList.length > 0 && (
            <div className="pt-4 space-y-3">
              {selectedAddonsList.map((addon) => (
                <div
                  key={addon.id}
                  className="flex items-center justify-between"
                  data-testid={`summary-addon-${addon.id}`}
                >
                  <span className="text-muted-foreground">{addon.name}</span>
                  <span className="text-foreground">
                    +{formatPrice(isYearly ? addon.yearlyPrice : addon.monthlyPrice, isYearly)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-4 md:px-6">
          <span className="text-muted-foreground">
            Total (per {isYearly ? "year" : "month"})
          </span>
          <span className="text-xl font-bold text-primary" data-testid="text-total-price">
            +{formatPrice(total, isYearly)}
          </span>
        </div>
      </div>

      <div className="flex justify-between pt-6 mt-auto">
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          data-testid="button-go-back"
        >
          Go Back
        </Button>
        <Button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="px-6"
          data-testid="button-confirm"
        >
          {isSubmitting ? "Confirming..." : "Confirm"}
        </Button>
      </div>
    </div>
  );
}
