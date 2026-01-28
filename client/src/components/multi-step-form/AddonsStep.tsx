import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { addons, formatPrice } from "@/lib/formData";
import { Check } from "lucide-react";

interface AddonsStepProps {
  selectedAddons: string[];
  isYearly: boolean;
  onNext: (addons: string[]) => void;
  onBack: () => void;
}

export function AddonsStep({ selectedAddons, isYearly, onNext, onBack }: AddonsStepProps) {
  const [selected, setSelected] = useState<string[]>(selectedAddons);

  const toggleAddon = (addonId: string) => {
    setSelected((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleSubmit = () => {
    onNext(selected);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Pick add-ons
        </h1>
        <p className="text-muted-foreground mb-6 md:mb-8">
          Add-ons help enhance your gaming experience.
        </p>

        <div className="space-y-3 md:space-y-4" role="group" aria-label="Select add-ons">
          {addons.map((addon) => {
            const isSelected = selected.includes(addon.id);
            return (
              <div
                key={addon.id}
                role="checkbox"
                aria-checked={isSelected}
                tabIndex={0}
                onClick={() => toggleAddon(addon.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleAddon(addon.id);
                  }
                }}
                className={cn(
                  "w-full flex items-center gap-4 md:gap-6 p-4 md:p-5 rounded-lg border-2 transition-all duration-200 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  isSelected
                    ? "border-primary bg-muted"
                    : "border-input bg-card hover:border-primary/50"
                )}
                data-testid={`addon-${addon.id}`}
              >
                <div
                  className={cn(
                    "w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors pointer-events-none",
                    isSelected
                      ? "bg-primary"
                      : "border-2 border-input"
                  )}
                  aria-hidden="true"
                >
                  {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
                <div className="flex-1 pointer-events-none">
                  <h3 className="font-bold text-foreground">{addon.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {addon.description}
                  </p>
                </div>
                <span className="text-primary font-medium text-sm pointer-events-none">
                  +{formatPrice(isYearly ? addon.yearlyPrice : addon.monthlyPrice, isYearly)}
                </span>
              </div>
            );
          })}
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
          className="px-6"
          data-testid="button-next-step"
        >
          Next Step
        </Button>
      </div>
    </div>
  );
}
