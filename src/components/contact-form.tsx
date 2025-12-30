
"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/schemas";
import { submitWeb3Form } from "@/lib/web3forms";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Loader2, PartyPopper, AlertTriangle } from "lucide-react";

function SubmitButton({ isLoading }: { isLoading: boolean }) {
  return (
    <Button 
        type="submit" 
        size="lg"
        disabled={isLoading} 
        className="bg-primary/90 hover:bg-primary text-primary-foreground rounded-full px-8"
        aria-label="Submit Form"
    >
      {isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        "Submit"
      )}
    </Button>
  );
}

const services = [
  "Individual Therapy",
  "Couples Counseling",
  "Family Therapy",
  "Teen Counseling",
  "Psychological Assessment",
  "Corporate EAP",
];

export function ContactForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [summary, setSummary] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
    },
  });

  const onFormSubmit = async (data: ContactFormValues) => {
    setIsLoading(true);
    
    try {
      // Submit to Web3Forms
      const result = await submitWeb3Form(data);
      
      if (result.success) {
        // Generate a simple summary
        const summaryText = `${data.firstName} ${data.lastName} requested ${data.service} consultation. Email: ${data.email}, Phone: ${data.phone}`;
        setSummary(summaryText);
        
        // Check for urgency
        const urgentKeywords = ["urgent", "emergency", "asap", "immediately", "severe"];
        const isUrgentCheck = urgentKeywords.some(keyword => 
          JSON.stringify(data).toLowerCase().includes(keyword)
        );
        setIsUrgent(isUrgentCheck);
        
        setFormSubmitted(true);
        
        toast({
          title: "Success!",
          description: "Your form has been submitted successfully. We will contact you shortly!",
        });
        
        form.reset();
        formRef.current?.reset();
      } else {
        throw new Error(result.message || 'Form submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  if (formSubmitted) {
    return (
      <Alert variant={isUrgent ? 'destructive' : 'default'} className="bg-card">
        <PartyPopper className="h-4 w-4" />
        <AlertTitle>Thank you!</AlertTitle>
        <AlertDescription>
          Your appointment request has been sent. <strong>We will contact you shortly</strong> to confirm your appointment details.
          <div className="mt-4 text-sm bg-secondary/50 p-3 rounded-md">
            <p className="font-bold text-sm lg:text-base xl:text-lg">Summary of your request:</p>
            <p className="italic text-sm lg:text-base xl:text-lg">"{summary}"</p>
            {isUrgent && (
              <p className="mt-2 font-bold text-destructive flex items-center gap-2 text-sm lg:text-base xl:text-lg">
                <AlertTriangle className="h-4 w-4" /> This has been flagged as urgent.
              </p>
            )}
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="w-full">
      <Form {...form}>
        <form
            ref={formRef}
            onSubmit={form.handleSubmit(onFormSubmit)}
            className="space-y-4"
            noValidate
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                <FormItem>
                    <FormControl>
                    <Input {...field} placeholder="First Name" required className="h-12 rounded-full" />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                <FormItem>
                    <FormControl>
                    <Input {...field} placeholder="Last Name" required className="h-12 rounded-full" />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                  <FormItem>
                      <FormControl>
                      <Input {...field} placeholder="Email" type="email" required className="h-12 rounded-full" />
                      </FormControl>
                      <FormMessage />
                  </FormItem>
                  )}
              />
              <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                  <FormItem>
                      <FormControl>
                      <Input {...field} placeholder="Phone Number" type="tel" required className="h-12 rounded-full" />
                      </FormControl>
                      <FormMessage />
                  </FormItem>
                  )}
              />
            </div>
            
            <FormField
                control={form.control}
                name="service"
                render={({ field }) => (
                <FormItem>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger className="h-12 rounded-full">
                            <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {services.map(service => (
                            <SelectItem key={service} value={service}>{service}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
            
            <div className="flex justify-end">
              <SubmitButton isLoading={isLoading} />
            </div>
        </form>
      </Form>
    </div>
  );
}