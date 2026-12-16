import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateRegistration } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle2, FileText, RefreshCw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const formSchema = z.object({
  // Company Information
  company_name: z.string().min(1, "Company Name is required"),
  company_office_number: z.string().min(1, "Company Office Number is required"),
  company_address: z.string().min(1, "Company Address is required"),
  company_email: z.string().email("Invalid company email address"),
  industry: z.string().min(1, "Industry is required"),

  // Your Information
  full_name: z.string().min(2, "Full Name is required"),
  job_title: z.string().min(1, "Designation / Job Title is required"),
  mobile_number: z.string().min(7, "Mobile Number is required"),
  email: z.string().email("Invalid email address"),
  registration_type: z.enum(["sponsor", "exhibitor", "speaker", "delegate"], {
    required_error: "Please select a registration type",
  }),
  promo_code: z.string().optional(),

  // Survey Questions
  re_usage: z.string().min(1, "Please select an answer"),
  re_solutions: z.string().min(1, "This field is required"),
  re_recommendations: z.string().min(1, "This field is required"),

  // Captcha & Verification
  recaptcha: z.boolean().refine((val) => val === true, {
    message: "Please complete the reCAPTCHA verification",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function Registration() {
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);

  const createRegistration = useCreateRegistration();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      company_name: "",
      company_office_number: "",
      company_address: "",
      company_email: "",
      industry: "",
      full_name: "",
      job_title: "",
      mobile_number: "",
      email: "",
      registration_type: undefined,
      promo_code: "",
      re_usage: "",
      re_solutions: "",
      re_recommendations: "",
      recaptcha: false,
    },
  });
  const registrationType = form.watch("registration_type");

  const onSubmit = (data: FormValues) => {
    const { recaptcha, ...submitData } = data;

    createRegistration.mutate(
      { data: { ...submitData, edition: 2027 } },
      {
        onSuccess: () => {
          trackEvent("registration_completed", {
            edition: 2027,
            registration_type: data.registration_type,
          });
          setIsSuccess(true);
        },
        onError: (error: any) => {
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
      className="py-16 bg-[#002b49] text-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-wider text-white uppercase">
              REGISTRATION FORM
            </h2>
          </div>

          {isSuccess ? (
            <div className="bg-white text-foreground rounded-2xl p-8 md:p-12 text-center max-w-lg mx-auto shadow-2xl">
              <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">
                Registration Received
              </h3>
              <p className="text-muted-foreground mb-8">
                Your registration has been successfully received and is
                currently under review. Upon completion of the review process,
                you will receive a confirmation via email. Please ensure that
                the email address provided during registration is accurate and
                accessible.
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
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                {/* COMPANY INFORMATION */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold tracking-wide text-white uppercase border-b border-white/20 pb-2">
                    COMPANY INFORMATION
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="company_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Company Name *
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white text-foreground h-11"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company_office_number"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Company Office Number *
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white text-foreground h-11"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="company_address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Company Address *
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white text-foreground h-11"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company_email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Company Email *
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              className="bg-white text-foreground h-11"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="industry"
                      render={({ field }) => (
                        <FormItem className="sm:col-span-2">
                          <FormLabel className="text-white">
                            Industry *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. Food Manufacturing, Steel, Data Center, Logistics"
                              className="bg-white text-foreground h-11"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* YOUR INFORMATION */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold tracking-wide text-white uppercase border-b border-white/20 pb-2">
                    YOUR INFORMATION
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="full_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Full Name *
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white text-foreground h-11"
                              {...field}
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
                          <FormLabel className="text-white">
                            Designation / Job Title *
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white text-foreground h-11"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="mobile_number"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Mobile Number *
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              className="bg-white text-foreground h-11"
                              {...field}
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
                          <FormLabel className="text-white">
                            Email Address *
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              className="bg-white text-foreground h-11"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="registration_type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">
                          Registration Type *
                        </FormLabel>
                        <p className="text-xs text-white/70 italic -mt-1">
                          (Disclaimer: Registration fees may apply)
                        </p>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="bg-white text-foreground h-11">
                              <SelectValue placeholder="Please select an option" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="sponsor">Sponsor</SelectItem>
                            <SelectItem value="exhibitor">Exhibitor</SelectItem>
                            <SelectItem value="speaker">Speaker</SelectItem>
                            <SelectItem value="delegate">Delegate</SelectItem>
                          </SelectContent>
                        </Select>
                        {registrationType === "delegate" && (
                          <div className="rounded-lg border border-gold/50 bg-gold/10 px-4 py-3 text-sm leading-6 text-white">
                            Disclaimer: The Delegate Pass is not free of charge.
                            A separate email will be sent to confirm the
                            registered attendee and provide further details
                            regarding the event.
                          </div>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="promo_code"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">
                          Access Code / Promo Code
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter code if provided, otherwise put N/A"
                            className="bg-white text-foreground h-11"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* SURVEY SECTION */}
                <div className="space-y-6 pt-4">
                  <p className="text-sm text-white/90 font-medium">
                    To help us provide you with the best conference experience,
                    kindly answer the short survey below:
                  </p>

                  <FormField
                    control={form.control}
                    name="re_usage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">
                          Are you currently using Renewable Energy Technology in
                          your buildings/facilities? *
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="bg-white text-foreground h-11">
                              <SelectValue placeholder="Select Answer" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Yes">Yes</SelectItem>
                            <SelectItem value="No">No</SelectItem>
                            <SelectItem value="Planning">Planning</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="re_solutions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">
                          Which other Renewable Energy Solutions would you
                          require or recommend to use? (Kindly indicate
                          recommended solutions or brands) *
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            className="bg-white text-foreground min-h-[85px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="re_recommendations"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">
                          Who else would you recommend to participate in the
                          event? (Kindly indicate recommended company/government
                          authority) *
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            className="bg-white text-foreground min-h-[85px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* TERMS & CONDITIONS LINK (CENTERED) */}
                <div className="flex justify-center text-center pt-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className="text-white font-bold underline hover:text-white/80 transition-colors inline-flex items-center justify-center gap-1.5 text-sm"
                      >
                        <FileText className="w-4 h-4" />
                        Terms &amp; Conditions, Governing Law, Data Privacy Act
                        (click to read)
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto text-foreground">
                      <DialogHeader>
                        <DialogTitle className="text-xl font-display font-bold mb-2">
                          Terms &amp; Conditions, Governing Law &amp; Data
                          Privacy Act
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 text-sm text-muted-foreground leading-relaxed pt-2">
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">
                            Terms &amp; Conditions
                          </h4>
                          <p>
                            All intellectual property rights in all materials
                            produced or distributed by E-VENTS in connection
                            with this event is expressly reserved and any
                            unauthorized duplication, publication or
                            distribution is prohibited.
                          </p>
                          <p className="mt-2">
                            <strong>Important note:</strong> While every
                            reasonable effort will be made to adhere to the
                            advertised package, E-VENTS reserves the right to
                            change the event dates, sites or location or omit
                            event features, or merge the event with another
                            event, as it deems necessary without penalty and in
                            such situations no refunds, part refunds or
                            alternative offers shall be made.
                          </p>
                          <p className="mt-2">
                            In the event that E-VENTS permanently cancels for
                            any reason whatsoever, (including, but not limited
                            to force majeure occurrence) and provided that the
                            event is not postponed to a later date nor is merged
                            with another event, the client shall receive a
                            credit note for the amount that the client has paid
                            to such permanently canceled event, valid up to one
                            (1) year to be used at another E-VENTS event. No
                            refunds, part refunds or alternative offers shall be
                            made.
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-foreground mb-1">
                            Governing Law
                          </h4>
                          <p>
                            This agreement shall be governed and construed in
                            accordance with the law of the Philippines and the
                            parties submit to the exclusive jurisdiction of
                            courts in the Philippines.
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-foreground mb-1">
                            Data Privacy Act
                          </h4>
                          <p>
                            By clicking on the official registration link below,
                            you agree/give to consent for the organizer to
                            collect, use and process your personal information
                            set out on this form for the purpose of your
                            registration to their event. The information being
                            provided will be protected in accordance with
                            Republic Act No. 10173, otherwise known as the Data
                            Privacy Act. Your contact information will be shared
                            only with the sponsors and attendees of the event.
                          </p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* RECAPTCHA BOX (CENTERED) */}
                <FormField
                  control={form.control}
                  name="recaptcha"
                  render={({ field }) => (
                    <FormItem className="flex flex-col items-center">
                      <div className="flex items-center justify-between p-4 bg-white text-foreground rounded-lg w-full max-w-sm shadow-md">
                        <div className="flex items-center space-x-3">
                          <FormControl>
                            <Checkbox
                              id="recaptcha-confirm"
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              className="w-6 h-6 border-2"
                            />
                          </FormControl>
                          <label
                            htmlFor="recaptcha-confirm"
                            className="text-sm font-medium cursor-pointer"
                          >
                            I'm not a robot
                          </label>
                        </div>
                        <div className="flex flex-col items-center justify-center pl-4 border-l border-border">
                          <RefreshCw className="w-6 h-6 text-blue-500 animate-spin-slow" />
                          <span className="text-[10px] text-muted-foreground mt-0.5">
                            reCAPTCHA
                          </span>
                        </div>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* SUBMIT BUTTON (THEMED COLOR) */}
                <Button
                  type="submit"
                  className="w-full h-12 text-lg font-bold bg-[#387787] hover:bg-[#2C5E6B] text-white shadow-lg transition-colors"
                  disabled={createRegistration.isPending}
                >
                  {createRegistration.isPending
                    ? "Submitting..."
                    : "Submit Registration"}
                </Button>
              </form>
            </Form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
