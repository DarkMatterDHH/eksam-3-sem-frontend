"use client";

import { useForm } from "react-hook-form";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    mode: "onTouched",
    defaultValues: { firstName: "", email: "", comment: "" },
  });

  const fieldStyles = `
    w-full border border-white/40 bg-transparent
    px-2 py-2.5 text-[11px] text-white
    placeholder:text-white/90
    outline-none transition-colors
    focus:border-white
    md:px-4 md:py-3 md:text-sm
  `;

  const onSubmit = async (data) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) reset();
  };

  return (
    <section className="min-h-screen bg-black text-white">
      <div
        className="relative flex h-11 items-center justify-center bg-cover bg-center md:h-28"
        style={{ backgroundImage: "url('/Rectangle%2031.svg')" }}
      >
        <h1 className="relative z-10 text-xl font-semibold uppercase tracking-[0.08em] md:text-4xl">
          Contact Us
        </h1>
      </div>

      <div className="mx-auto w-full max-w-full px-2.5 pt-6 pb-8 sm:max-w-md sm:px-5 md:max-w-2xl md:pt-14 md:pb-20">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-4"
        >
          <div>
            <input
              className={fieldStyles}
              placeholder="First Name"
              autoComplete="given-name"
              aria-label="First name"
              aria-invalid={!!errors.firstName}
              {...register("firstName", {
                required: "First name is required",
                minLength: { value: 2, message: "Min length is 2" },
              })}
            />
            {errors.firstName && (
              <p role="alert" className="mt-1 text-xs text-red-400">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div>
            <input
              type="email"
              className={fieldStyles}
              placeholder="Email"
              autoComplete="email"
              aria-label="Email"
              aria-invalid={!!errors.email}
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
              })}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <textarea
              rows={5}
              className={fieldStyles}
              placeholder="Comment here"
              aria-label="Comment"
              aria-invalid={!!errors.comment}
              {...register("comment", {
                required: "Comment is required",
                minLength: { value: 2, message: "Min length is 2" },
              })}
            />
            {errors.comment && (
              <p role="alert" className="mt-1 text-xs text-red-400">
                {errors.comment.message}
              </p>
            )}
          </div>

          {isSubmitSuccessful && (
            <p role="status" className="text-sm text-green-400">
              Thanks, your message has been sent.
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-28 flex-col items-center border-y border-white py-2.5 text-[11px] font-medium uppercase tracking-wide transition-colors duration-200 hover:bg-white hover:text-black disabled:opacity-50 md:w-40 md:py-3 md:text-sm"
            >
              {isSubmitting ? "Sending..." : "Send"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
