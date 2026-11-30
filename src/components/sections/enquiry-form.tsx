"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema, type EnquiryInput } from "@/lib/validations";
import { residences } from "@/data/residences";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const field =
  "w-full border-b border-ink/30 bg-transparent py-3 outline-none focus:border-ink";

export function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({ resolver: zodResolver(enquirySchema) });

  async function onSubmit(data: EnquiryInput) {
    setStatus("idle");
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      setStatus("sent");
      reset();
    } else setStatus("error");
  }

  return (
    <section id="enquire-form" className="bg-white section-y-md">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          <SectionHeading title="Some Properties Need to be Experienced in Person" />
          <p className="max-w-md opacity-70">
            Tell us what you are looking for and we will arrange a private
            viewing.
          </p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >
          <Input label="Name" error={errors.name?.message}>
            <input className={field} {...register("name")} />
          </Input>
          <Input label="Email" error={errors.email?.message}>
            <input type="email" className={field} {...register("email")} />
          </Input>
          <Input label="Phone" error={errors.phone?.message}>
            <input type="tel" className={field} {...register("phone")} />
          </Input>
          <Input label="Interested in" error={errors.interest?.message}>
            <select className={field} defaultValue="" {...register("interest")}>
              <option value="" disabled>
                Select a residence
              </option>
              {residences.map((r) => (
                <option key={r.id} value={r.name}>
                  {r.name}
                </option>
              ))}
            </select>
          </Input>
          <Input label="Message (optional)" error={errors.message?.message}>
            <textarea rows={3} className={field} {...register("message")} />
          </Input>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Enquire Now"}
          </Button>
          {status === "sent" && (
            <p className="text-sm text-green-700">
              Thank you, we will be in touch shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-700">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </Container>
    </section>
  );
}

function Input({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1 text-sm">
      <span className="opacity-60">{label}</span>
      {children}
      {error && <span className="block text-red-700">{error}</span>}
    </label>
  );
}
