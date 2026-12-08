"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { contactFormSchema, type ContactFormValues } from "@/lib/contact";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const returnToForm = useRef(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      honeypot: "",
    },
  });

  const { setFocus } = form;

  useEffect(() => {
    if (isSuccess) successHeading.current?.focus();
    if (!isSuccess && returnToForm.current) {
      returnToForm.current = false;
      setFocus("name");
    }
  }, [isSuccess, setFocus]);

  async function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true);
    setError(null);

    // Honeypot check - if filled, it's a bot
    // Show fake success but don't send anything
    if (values.honeypot) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
      form.reset();
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const message =
          response.status === 429
            ? "Too many enquiries were sent recently. Please try again later."
            : response.status === 400
              ? "Please check your entries and try again."
              : "Your enquiry couldn’t be sent. Please try again or contact us by email.";
        setError(message);
        return;
      }

      setIsSuccess(true);
      form.reset();
    } catch {
      setError(
        "Your enquiry couldn’t be sent. Please try again or contact us by email.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="contact-card">
      <CardHeader>
        <h2
          className="contact-form-title"
          tabIndex={isSuccess ? -1 : undefined}
          ref={successHeading}
        >
          {isSuccess ? "Enquiry sent" : "Send an enquiry"}
        </h2>
      </CardHeader>
      <CardContent>
        {isSuccess ? (
          <div className="enquiry-success">
            <span className="service-icon">
              <Check size={24} aria-hidden="true" />
            </span>
            <p>Joseph will reply to the email address you provided.</p>
            <Button
              onClick={() => {
                returnToForm.current = true;
                setIsSuccess(false);
              }}
              variant="outline"
            >
              Send another enquiry
            </Button>
          </div>
        ) : (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="contact-form"
              noValidate
            >
              <div className="contact-name-email">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input autoComplete="name" {...field} />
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
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" autoComplete="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="For example, a new website"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea rows={4} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Honeypot field - hidden from users, bots will fill this */}
              <div aria-hidden="true" className="contact-honeypot">
                <FormField
                  control={form.control}
                  name="honeypot"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Leave this field empty</FormLabel>
                      <FormControl>
                        <Input tabIndex={-1} autoComplete="off" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              {error && (
                <div className="enquiry-error" role="alert">
                  {error}
                </div>
              )}

              <Button type="submit" size="lg" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    Send enquiry <Send aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
