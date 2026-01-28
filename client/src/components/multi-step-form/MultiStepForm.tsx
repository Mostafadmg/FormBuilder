import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { StepIndicator } from "./StepIndicator";
import { PersonalInfoStep } from "./PersonalInfoStep";
import { PlanSelectionStep } from "./PlanSelectionStep";
import { AddonsStep } from "./AddonsStep";
import { SummaryStep } from "./SummaryStep";
import { ThankYouStep } from "./ThankYouStep";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { calculateTotal } from "@/lib/formData";
import type { PersonalInfo, PlanSelection, FormData, InsertFormSubmission } from "@shared/schema";

export function MultiStepForm() {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    personalInfo: { name: "", email: "", phone: "" },
    planSelection: { planType: "arcade", billingCycle: "monthly" },
    addons: [],
  });

  const submitMutation = useMutation({
    mutationFn: async (data: InsertFormSubmission) => {
      const response = await apiRequest("POST", "/api/submissions", data);
      return response.json();
    },
    onSuccess: () => {
      setIsComplete(true);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit form. Please try again.",
        variant: "destructive",
      });
    },
  });

  const goToStep = (step: number) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
  };

  const handlePersonalInfoNext = (data: PersonalInfo) => {
    setFormData((prev) => ({ ...prev, personalInfo: data }));
    goToStep(2);
  };

  const handlePlanNext = (data: PlanSelection) => {
    setFormData((prev) => ({ ...prev, planSelection: data }));
    goToStep(3);
  };

  const handleAddonsNext = (addons: string[]) => {
    setFormData((prev) => ({ ...prev, addons }));
    goToStep(4);
  };

  const handleConfirm = () => {
    const isYearly = formData.planSelection.billingCycle === "yearly";
    const total = calculateTotal(
      formData.planSelection.planType,
      formData.addons,
      isYearly
    );

    const submission: InsertFormSubmission = {
      name: formData.personalInfo.name,
      email: formData.personalInfo.email,
      phone: formData.personalInfo.phone,
      planType: formData.planSelection.planType,
      billingCycle: formData.planSelection.billingCycle,
      addons: formData.addons,
      totalPrice: total,
    };

    submitMutation.mutate(submission);
  };

  const handleBack = () => {
    goToStep(currentStep - 1);
  };

  const handleChangePlan = () => {
    goToStep(2);
  };

  const renderStep = () => {
    if (isComplete) {
      return <ThankYouStep />;
    }

    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            data={formData.personalInfo}
            onNext={handlePersonalInfoNext}
          />
        );
      case 2:
        return (
          <PlanSelectionStep
            data={formData.planSelection}
            onNext={handlePlanNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <AddonsStep
            selectedAddons={formData.addons}
            isYearly={formData.planSelection.billingCycle === "yearly"}
            onNext={handleAddonsNext}
            onBack={handleBack}
          />
        );
      case 4:
        return (
          <SummaryStep
            formData={formData}
            onConfirm={handleConfirm}
            onBack={handleBack}
            onChangePlan={handleChangePlan}
            isSubmitting={submitMutation.isPending}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-6 bg-background">
      <div className="w-full max-w-4xl">
        <div className="bg-card rounded-xl md:rounded-2xl shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div 
              className="md:w-72 bg-primary rounded-t-xl md:rounded-l-xl md:rounded-tr-none relative overflow-hidden"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='350' cy='350' r='200' fill='%23ffffff' fill-opacity='0.05'/%3E%3Ccircle cx='100' cy='100' r='100' fill='%23ffffff' fill-opacity='0.03'/%3E%3Ccircle cx='400' cy='50' r='80' fill='%23ffffff' fill-opacity='0.04'/%3E%3C/svg%3E")`,
                backgroundSize: "cover",
              }}
            >
              <StepIndicator currentStep={isComplete ? 4 : currentStep} />
            </div>

            <div className="flex-1 p-6 md:p-10 md:pl-14 md:pr-16 min-h-[500px] md:min-h-[550px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isComplete ? "complete" : currentStep}
                  initial={{ opacity: 0, x: direction > 0 ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction < 0 ? 20 : -20 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
