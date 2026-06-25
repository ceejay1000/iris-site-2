"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const formSchema = zod.object({
  name: zod.string().min(2, { message: "Name must be at least 2 characters." }),
  email: zod.string().email({ message: "Please enter a valid email address." }),
  phone: zod.string().min(8, { message: "Please enter a valid phone number." }),
  company: zod.string().optional(),
  service: zod.string().min(1, { message: "Please select a service." }),
  message: zod.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormValues = zod.infer<typeof formSchema>;

export default function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
  };

  if (isSuccess) {
    return (
      <div className="bg-tactical-navy/80 border border-success/30 rounded-lg p-8 text-center space-y-4 shadow-card-shadow backdrop-blur-md">
        <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center border border-success/30">
          <ShieldCheck className="w-8 h-8 text-success" />
        </div>
        <h3 className="font-heading font-bold text-2xl text-white">Consultation Request Received</h3>
        <p className="text-metallic-silver/80 text-sm max-w-sm mx-auto">
          Thank you for reaching out to IRIS 337. A security coordinator has been assigned to your request and will contact you within 2 hours.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          className="bg-transparent border border-white/10 hover:bg-white/5 text-white mt-4"
        >
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-tactical-navy/80 border border-white/5 rounded-xl p-8 space-y-6 shadow-card-shadow backdrop-blur-md"
    >
      <div className="space-y-2">
        <h3 className="font-heading font-bold text-xl text-white">Request Security Assessment</h3>
        <p className="text-xs text-metallic-silver/60">
          Fill out the form below to book a consultation or site vulnerability assessment.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-metallic-silver/70">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            {...register("name")}
            type="text"
            placeholder="John Doe"
            className="w-full bg-tactical-midnight border border-white/10 rounded-md px-3 py-2.5 text-sm text-white placeholder-metallic-silver/30 focus:border-electric-blue focus:outline-none transition-colors"
          />
          {errors.name && (
            <p className="text-xs text-destructive">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-metallic-silver/70">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="johndoe@company.com"
            className="w-full bg-tactical-midnight border border-white/10 rounded-md px-3 py-2.5 text-sm text-white placeholder-metallic-silver/30 focus:border-electric-blue focus:outline-none transition-colors"
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Phone */}
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-metallic-silver/70">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="0595325864"
            className="w-full bg-tactical-midnight border border-white/10 rounded-md px-3 py-2.5 text-sm text-white placeholder-metallic-silver/30 focus:border-electric-blue focus:outline-none transition-colors"
          />
          {errors.phone && (
            <p className="text-xs text-destructive">{errors.phone.message}</p>
          )}
        </div>

        {/* Company */}
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-metallic-silver/70">
            Company Name
          </label>
          <input
            {...register("company")}
            type="text"
            placeholder="Optional"
            className="w-full bg-tactical-midnight border border-white/10 rounded-md px-3 py-2.5 text-sm text-white placeholder-metallic-silver/30 focus:border-electric-blue focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Service Selection */}
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-metallic-silver/70">
          Required Service <span className="text-destructive">*</span>
        </label>
        <select
          {...register("service")}
          className="w-full bg-tactical-midnight border border-white/10 rounded-md px-3 py-2.5 text-sm text-white placeholder-metallic-silver/30 focus:border-electric-blue focus:outline-none transition-colors"
        >
          <option value="" disabled>Select a Security Service...</option>
          <option value="guards">Physical Security Guards</option>
          <option value="cctv-surveillance">24/7 CCTV Remote Monitoring</option>
          <option value="cctv-installation">CCTV System Installation</option>
          <option value="patrol">Mobile Patrol Patrols</option>
          <option value="alarm">Emergency Alarm Response</option>
          <option value="protection">Escort & Close Protection</option>
          <option value="event">Event Security Management</option>
          <option value="audit">Site Risk Assessment</option>
        </select>
        {errors.service && (
          <p className="text-xs text-destructive">{errors.service.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-metallic-silver/70">
          Describe Your Requirements <span className="text-destructive">*</span>
        </label>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="Briefly describe your property size, specific security concerns, or operational details..."
          className="w-full bg-tactical-midnight border border-white/10 rounded-md px-3 py-2.5 text-sm text-white placeholder-metallic-silver/30 focus:border-electric-blue focus:outline-none transition-colors resize-none"
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-security-blue text-white hover:bg-electric-blue font-bold py-6 text-base tracking-wide shadow-blue-glow transition-all"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Analyzing Request...
          </>
        ) : (
          "Submit Assessment Request"
        )}
      </Button>
    </form>
  );
}
