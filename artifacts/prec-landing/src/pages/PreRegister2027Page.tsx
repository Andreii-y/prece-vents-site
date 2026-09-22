import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2 } from "lucide-react";
import { StandalonePageLayout } from "@/components/layout/StandalonePageLayout";
import { ROUTE_METADATA } from "@/lib/seo";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

const formSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  mobile_number: z.string().trim().min(1, "Please enter your mobile number"),
  registrant_type: z.enum(["speaker", "sponsor", "exhibitor", "delegate"], {
    required_error: "Please select how you are interested in participating",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function PreRegister2027Page() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: "",
      email: "",
      mobile_number: "",
      registrant_type: undefined,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/preregister-2027", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(
          payload?.error || "We couldn't save your interest. Please try again.",
        );
      }

      trackEvent("preregistration_completed", {
        edition: 2027,
        registrant_type: data.registrant_type,
      });
      setIsSuccess(true);
      form.reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We couldn't save your interest. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <StandalonePageLayout metadata={ROUTE_METADATA["/pre-register-2027"]}>
      <section className="py-20 bg-muted/30 min-h-[calc(100vh-5rem)]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-10">
              <div className="h-1 w-[200px] bg-[#002b49] mx-auto mb-6" />
              <h1 className="text-center whitespace-nowrap text-[clamp(1.1rem,4.2vw,2.25rem)] font-display font-bold text-foreground">
                THE 5TH EDITION — PRE-REGISTRATION
              </h1>
              <p className="mt-5 text-lg text-muted-foreground leading-8">
                Planning for the 2027 edition is underway. Register your
                interest now and we&apos;ll notify you first when registration
                officially opens.
              </p>
            </div>

            {isSuccess ? (
              <div className="bg-white rounded-2xl border border-border p-8 md:p-12 text-center shadow-lg">
                <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-display font-bold mb-4">
                  Thanks — you&apos;re on the list!
                </h2>
                <p className="text-muted-foreground mb-8">
                  We&apos;ll be in touch as soon as registration opens for the
                  5th conference.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsSuccess(false);
                    setSubmitError(null);
                  }}
                >
                  Submit Another Interest
                </Button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-border p-6 md:p-10 shadow-lg">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <FormField
                      control={form.control}
                      name="full_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              autoComplete="name"
                              placeholder="Your full name"
                              className="h-11"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="email"
                              autoComplete="email"
                              placeholder="you@company.com"
                              className="h-11"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="mobile_number"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mobile Number *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel"
                              placeholder="+63 912 345 6789 or international number"
                              className="h-11"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="registrant_type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>I&apos;m interested as a: *</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="h-11">
                                <SelectValue placeholder="Select one option" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="speaker">Speaker</SelectItem>
                              <SelectItem value="sponsor">Sponsor</SelectItem>
                              <SelectItem value="exhibitor">
                                Exhibitor
                              </SelectItem>
                              <SelectItem value="delegate">Delegate</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {submitError && (
                      <p
                        role="alert"
                        className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive"
                      >
                        {submitError}
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-[#387787] hover:bg-[#2C5E6B] text-white font-bold"
                    >
                      {isSubmitting ? "Submitting..." : "Notify Me"}
                    </Button>
                  </form>
                </Form>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </StandalonePageLayout>
  );
}
