import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalInfoSchema, type PersonalInfo } from "@shared/schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

interface PersonalInfoStepProps {
  data: PersonalInfo;
  onNext: (data: PersonalInfo) => void;
}

export function PersonalInfoStep({ data, onNext }: PersonalInfoStepProps) {
  const form = useForm<PersonalInfo>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: data,
  });

  const onSubmit = (values: PersonalInfo) => {
    onNext(values);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Personal info
        </h1>
        <p className="text-muted-foreground mb-6 md:mb-8">
          Please provide your name, email address, and phone number.
        </p>

        <Form {...form}>
          <form
            id="personal-info-form"
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-5"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel className="text-foreground font-medium">Name</FormLabel>
                    <FormMessage className="text-sm font-medium" />
                  </div>
                  <FormControl>
                    <Input
                      placeholder="e.g. Stephen King"
                      className="h-12 px-4 text-base border-input focus:border-primary focus:ring-primary"
                      data-testid="input-name"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel className="text-foreground font-medium">Email Address</FormLabel>
                    <FormMessage className="text-sm font-medium" />
                  </div>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="e.g. stephenking@lorem.com"
                      className="h-12 px-4 text-base border-input focus:border-primary focus:ring-primary"
                      data-testid="input-email"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel className="text-foreground font-medium">Phone Number</FormLabel>
                    <FormMessage className="text-sm font-medium" />
                  </div>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="e.g. +1 234 567 890"
                      className="h-12 px-4 text-base border-input focus:border-primary focus:ring-primary"
                      data-testid="input-phone"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </form>
        </Form>
      </div>

      <div className="flex justify-end pt-6 mt-auto">
        <Button
          type="submit"
          form="personal-info-form"
          className="px-6"
          data-testid="button-next-step"
        >
          Next Step
        </Button>
      </div>
    </div>
  );
}
