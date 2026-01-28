import { cn } from "@/lib/utils";

interface Step {
  number: number;
  label: string;
}

const steps: Step[] = [
  { number: 1, label: "YOUR INFO" },
  { number: 2, label: "SELECT PLAN" },
  { number: 3, label: "ADD-ONS" },
  { number: 4, label: "SUMMARY" },
];

interface StepIndicatorProps {
  currentStep: number;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div 
      className="relative flex md:flex-col gap-4 md:gap-6 justify-center md:justify-start p-6 md:p-8 md:pt-10"
      data-testid="step-indicator"
    >
      {steps.map((step) => (
        <div
          key={step.number}
          className="flex items-center gap-4"
          data-testid={`step-indicator-${step.number}`}
        >
          <div
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2",
              currentStep === step.number
                ? "bg-secondary border-secondary text-foreground"
                : "bg-transparent border-white/50 text-white"
            )}
          >
            {step.number}
          </div>
          <div className="hidden md:block">
            <p className="text-xs text-white/60 tracking-wide">STEP {step.number}</p>
            <p className="text-sm font-medium text-white tracking-wider">
              {step.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
