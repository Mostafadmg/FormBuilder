import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { plans, formatPrice } from "@/lib/formData";
import type { PlanSelection } from "@shared/schema";
import { Gamepad2, Zap, Crown } from "lucide-react";

interface PlanSelectionStepProps {
  data: PlanSelection;
  onNext: (data: PlanSelection) => void;
  onBack: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  gamepad: <Gamepad2 className="w-10 h-10 text-primary" />,
  controller: <Zap className="w-10 h-10 text-accent" />,
  crown: <Crown className="w-10 h-10 text-primary" />,
};

export function PlanSelectionStep({ data, onNext, onBack }: PlanSelectionStepProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>(data.planType || "arcade");
  const [isYearly, setIsYearly] = useState(data.billingCycle === "yearly");

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
  };

  const toggleBillingCycle = () => {
    setIsYearly((prev) => !prev);
  };

  const handleSubmit = () => {
    if (!selectedPlan) return;
    onNext({
      planType: selectedPlan as "arcade" | "advanced" | "pro",
      billingCycle: isYearly ? "yearly" : "monthly",
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Select your plan
        </h1>
        <p className="text-muted-foreground mb-6 md:mb-8">
          You have the option of monthly or yearly billing.
        </p>

        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8"
          role="radiogroup"
          aria-label="Select a plan"
        >
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            return (
              <div
                key={plan.id}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                onClick={() => handlePlanSelect(plan.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePlanSelect(plan.id);
                  }
                }}
                className={cn(
                  "flex md:flex-col items-start gap-4 md:gap-10 p-4 md:p-5 rounded-lg border-2 transition-all duration-200 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  isSelected
                    ? "border-primary bg-muted"
                    : "border-input bg-card hover:border-primary/50"
                )}
                data-testid={`plan-${plan.id}`}
              >
                <div className="shrink-0 pointer-events-none">
                  {iconMap[plan.icon]}
                </div>
                <div className="pointer-events-none">
                  <h3 className="font-bold text-foreground">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm">
                    {formatPrice(
                      isYearly ? plan.yearlyPrice : plan.monthlyPrice,
                      isYearly
                    )}
                  </p>
                  {isYearly && (
                    <p className="text-xs text-primary font-medium mt-1">
                      2 months free
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-6 py-4 bg-muted rounded-lg">
          <span
            className={cn(
              "font-medium transition-colors",
              !isYearly ? "text-foreground" : "text-muted-foreground"
            )}
            id="monthly-label"
          >
            Monthly
          </span>
          <button 
            type="button"
            role="switch"
            aria-checked={isYearly}
            aria-labelledby="monthly-label yearly-label"
            className={cn(
              "relative w-12 h-6 rounded-full transition-colors cursor-pointer bg-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            )}
            onClick={toggleBillingCycle}
            data-testid="switch-billing-cycle"
          >
            <div
              className={cn(
                "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200",
                isYearly ? "translate-x-7" : "translate-x-1"
              )}
            />
          </button>
          <span
            className={cn(
              "font-medium transition-colors",
              isYearly ? "text-foreground" : "text-muted-foreground"
            )}
            id="yearly-label"
          >
            Yearly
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
          onClick={handleSubmit}
          disabled={!selectedPlan}
          className="px-6"
          data-testid="button-next-step"
        >
          Next Step
        </Button>
      </div>
    </div>
  );
}
