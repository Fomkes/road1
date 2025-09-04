"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Send, Check, Mail, MessageSquare } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  consent?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject) {
      newErrors.subject = "Please select a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    if (!formData.consent) {
      newErrors.consent = "You must agree to the privacy policy";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please correct the errors in the form");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate random success/failure for demo
      if (Math.random() > 0.2) {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          consent: false,
        });
        setErrors({});
        setIsSubmitted(true);
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="bg-card">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left Column - Contact Form and Details */}
        <div className="space-y-8">
          {/* Contact Form */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-3">
                Get in Touch
              </h2>
              <p className="text-muted-foreground">
                Have questions about Dubai's road infrastructure? We'd love to hear from you.
              </p>
            </div>

            {isSubmitted && (
              <div className="mb-6 p-4 bg-success-soft border border-success/20 rounded-lg flex items-center gap-3">
                <Check className="h-5 w-5 text-success flex-shrink-0" />
                <p className="text-success font-medium">
                  Thank you! Your message has been sent successfully.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-colors ${
                    errors.name ? "border-destructive" : "border-input"
                  }`}
                  placeholder="Enter your full name"
                  aria-describedby={errors.name ? "name-error" : undefined}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-destructive" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-colors ${
                    errors.email ? "border-destructive" : "border-input"
                  }`}
                  placeholder="Enter your email address"
                  aria-describedby={errors.email ? "email-error" : undefined}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-destructive" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-colors ${
                    errors.subject ? "border-destructive" : "border-input"
                  }`}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  aria-invalid={!!errors.subject}
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="road-conditions">Road Conditions Report</option>
                  <option value="infrastructure">Infrastructure Questions</option>
                  <option value="collaboration">Collaboration Opportunity</option>
                  <option value="press">Press & Media</option>
                  <option value="other">Other</option>
                </select>
                {errors.subject && (
                  <p id="subject-error" className="mt-1 text-sm text-destructive" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-colors resize-vertical ${
                    errors.message ? "border-destructive" : "border-input"
                  }`}
                  placeholder="Tell us more about your inquiry..."
                  aria-describedby={errors.message ? "message-error" : undefined}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-destructive" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Consent Checkbox */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleInputChange}
                    className="mt-1 h-4 w-4 text-primary focus:ring-ring border-input rounded"
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    aria-invalid={!!errors.consent}
                  />
                  <span className="text-sm text-muted-foreground">
                    I agree to the{" "}
                    <a href="/privacy-policy" className="text-primary hover:underline">
                      privacy policy
                    </a>{" "}
                    and consent to the processing of my personal data. *
                  </span>
                </label>
                {errors.consent && (
                  <p id="consent-error" className="mt-1 text-sm text-destructive" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Office Details */}
          <div className="space-y-6 pt-8 border-t border-border">
            <h3 className="text-xl font-display font-semibold text-foreground">
              Editorial Office
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a 
                    href="mailto:info@dubairoadquality.com" 
                    className="text-primary hover:underline"
                  >
                    info@dubairoadquality.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Address</p>
                  <p className="text-muted-foreground">
                    Dubai Internet City<br />
                    Building 17, Office 142<br />
                    Dubai, United Arab Emirates
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our editorial team is dedicated to providing accurate, up-to-date information 
                about Dubai's road infrastructure and transportation systems. We work closely 
                with local authorities and transportation experts to ensure our content serves 
                the community with reliable insights and analysis.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Map, Hours, and Social Links */}
        <div className="space-y-8">
          {/* Map Embed */}
          <div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-4">
              Location
            </h3>
            <div className="relative rounded-lg overflow-hidden border border-border bg-muted aspect-[4/3]">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/8217ad29-eda9-4af8-9d0d-8ffaba36d594/generated_images/professional-aerial-view-of-dubai%27s-mo-f934a254-20250904123111.jpg"
                alt="Dubai Internet City location map showing modern office buildings and road infrastructure"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-sm font-medium">Dubai Internet City</p>
                <p className="text-white/80 text-xs">Modern business district with excellent road connectivity</p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-4">
              Contact Hours
            </h3>
            <div className="space-y-3 bg-muted/50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Monday - Thursday</span>
                <span className="text-muted-foreground">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Friday</span>
                <span className="text-muted-foreground">9:00 AM - 1:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Saturday - Sunday</span>
                <span className="text-muted-foreground">Closed</span>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Response time: We typically respond to emails within 24-48 hours during business days.
                </p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-4">
              Follow Us
            </h3>
            <div className="space-y-3">
              <a
                href="https://twitter.com/dubaipulse"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-xs font-bold">T</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Twitter</p>
                  <p className="text-sm text-muted-foreground">Latest updates and road alerts</p>
                </div>
              </a>
              
              <a
                href="https://www.linkedin.com/company/dubai-municipality"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-xs font-bold">L</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">LinkedIn</p>
                  <p className="text-sm text-muted-foreground">Professional insights and analysis</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}