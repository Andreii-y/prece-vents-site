import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  useCreateRegistration,
  useGetRegistrationStats,
  getGetRegistrationStatsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

// Relative import to access the poster asset
import RegistrationPoster from "../../../../../attached_assets/generated_images/PHR (with date).png";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  prescreen_answer: z.enum(["yes", "no", "planning"], {
    required_error: "Please select an option",
  }),
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  job_title: z.string().min(1, "Job title is required"),
  company_name: z.string().min(1, "Company name is required"),
  email: z.string().email("Invalid email address"),
  mobile_number: z
    .string()
    .min(7, "Mobile number must be at least 7 characters"),
  inquiry_type: z.enum(["attendee", "sponsor", "exhibitor", "speaker"], {
    required_error: "Please select an inquiry type",
  }),
});

type FormValues = z.infer<typeof formSchema>;

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Target date: Oct 28, 2026 08:00 AM PHT (UTC+8)
    const targetDate = new Date("2026-10-28T08:00:00+08:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-4">
      {timeBlocks.map((block) => (
        <div key={block.label} className="flex flex-col items-center">
          <div className="w-24 h-28 md:w-28 md:h-32 bg-white rounded-lg shadow-sm border border-border flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-border/50 pointer-events-none" />
            <span className="text-5xl md:text-6xl font-display font-bold text-dark-teal tabular-nums">
              {block.value.toString().padStart(2, "0")}
            </span>
          </div>
          <span className="text-sm font-medium text-muted-foreground mt-2 uppercase tracking-wider">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Registration() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSuccess, setIsSuccess] = useState(false);

  const { data: stats } = useGetRegistrationStats();
  const createRegistration = useCreateRegistration();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: "",
      job_title: "",
      company_name: "",
      email: "",
      mobile_number: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    createRegistration.mutate(
      { data },
      {
        onSuccess: () => {
          setIsSuccess(true);
          queryClient.invalidateQueries({
            queryKey: getGetRegistrationStatsQueryKey(),
          });
        },
        onError: (error) => {
          toast({
            title: "Registration failed",
            description:
              error?.error?.error ||
              "There was an error submitting your registration. Please try again.",
            variant: "destructive",
          });
        },
      },
    );
  };

  return (
    <section
      id="register"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Decorative hex grid in background */}
      <div className="absolute top-0 left-0 w-1/2 h-full opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'103.92304845413263\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 103.92304845413263L0 86.60254037844386L0 51.96152422706631L30 34.64101615137755L60 51.96152422706631L60 86.60254037844386Z\' fill=\'none\' stroke=\'%231B4B5C\' stroke-width=\'2\'/%3E%3Cpath d=\'M30 51.96152422706631L0 34.64101615137755L0 0L30 -17.32050807568877L60 0L60 34.64101615137755Z\' fill=\'none\' stroke=\'%231B4B5C\' stroke-width=\'2\'/%3E%3C/svg%3E')] text-dark-teal" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Column: Heading, Poster Image & Countdown */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Upcoming Event
            </h2>

            {/* Poster Image */}
            <div className="w-full overflow-hidden rounded-2xl shadow-lg border border-border mb-8">
              <img
                src={RegistrationPoster}
                alt="Philippine Renewable Energy Conference Poster"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="pt-8 border-t border-border">
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2 text-center">
                Starts In
              </h3>
              <CountdownTimer />
            </div>

            {stats && stats.total > 0 && (
              <div className="mt-8 pt-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-border">
                  <div className="flex -space-x-2">
                    {[...Array(Math.min(3, stats.total))].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-muted border-2 border-white flex items-center justify-center overflow-hidden"
                      >
                        <Users className="w-4 h-4 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-medium ml-2">
                    Join{" "}
                    <span className="text-primary font-bold">
                      {stats.total}+
                    </span>{" "}
                    professionals registered
                  </span>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Registration Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-xl border border-border p-6 md:p-8 lg:p-10 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full pointer-events-none" />

              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-16 text-center h-full">
                  <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                    Registration Submitted!
                  </h3>
                  <p className="text-muted-foreground mb-8 max-w-[280px]">
                    Thank you for registering for PREC 2026. We'll be in touch
                    with further details shortly.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsSuccess(false);
                      form.reset();
                    }}
                  >
                    Register Another Person
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="text-2xl font-display font-bold text-foreground">
                      Register Now
                    </h3>
                    <p className="text-muted-foreground mt-1 text-sm">
                      Fill in the details below to secure your attendance.
                    </p>
                  </div>

                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-6"
                    >
                      <FormField
                        control={form.control}
                        name="prescreen_answer"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel className="text-base font-semibold text-foreground">
                              Does your company currently use renewable energy?
                            </FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex flex-col sm:flex-row gap-4"
                              >
                                <FormItem className="flex items-center space-x-3 space-y-0 bg-muted/30 p-3 rounded-lg border border-border flex-1 cursor-pointer hover:bg-muted/50 transition-colors">
                                  <FormControl>
                                    <RadioGroupItem value="yes" />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer flex-1">
                                    Yes
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0 bg-muted/30 p-3 rounded-lg border border-border flex-1 cursor-pointer hover:bg-muted/50 transition-colors">
                                  <FormControl>
                                    <RadioGroupItem value="no" />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer flex-1">
                                    No
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0 bg-muted/30 p-3 rounded-lg border border-border flex-1 cursor-pointer hover:bg-muted/50 transition-colors">
                                  <FormControl>
                                    <RadioGroupItem value="planning" />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer flex-1">
                                    Planning
                                  </FormLabel>
                                </FormItem>
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="full_name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Jane Doe"
                                  {...field}
                                  className="h-11"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="job_title"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Job Title</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Director of Operations"
                                  {...field}
                                  className="h-11"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="company_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Energy Solutions Corp"
                                {...field}
                                className="h-11"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="jane@example.com"
                                  {...field}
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
                              <FormLabel>Mobile Number</FormLabel>
                              <FormControl>
                                <Input
                                  type="tel"
                                  placeholder="+63 912 345 6789"
                                  {...field}
                                  className="h-11"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="inquiry_type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Type of Inquiry</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="h-11">
                                  <SelectValue placeholder="Select how you want to participate" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="attendee">
                                  Attendee
                                </SelectItem>
                                <SelectItem value="sponsor">Sponsor</SelectItem>
                                <SelectItem value="exhibitor">
                                  Exhibitor
                                </SelectItem>
                                <SelectItem value="speaker">Speaker</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                        disabled={createRegistration.isPending}
                      >
                        {createRegistration.isPending
                          ? "Submitting..."
                          : "Register Now"}
                      </Button>
                    </form>
                  </Form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
