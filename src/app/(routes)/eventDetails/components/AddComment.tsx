"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type FormValues = {
  name: string;
  email: string;
  content: string;
};

export default function AddComment({ eventId }: { eventId: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      content: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL ?? "https://eksam-3-sem.onrender.com";

    try {
      const response = await fetch(
        `${apiUrl}/comments?eventId=${encodeURIComponent(eventId)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            eventId: Number(eventId),
            name: data.name.trim(),
            content: data.content.trim(),
            date: new Date().toISOString(),
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Could not add the comment.");
      }

      reset();
      router.refresh();
    } catch (error) {
      setError("root", {
        message:
          error instanceof Error ? error.message : "Could not add the comment.",
      });
    }
  };

  return (
    <section aria-labelledby="add-comment-heading" className="w-full">
      <h2
        id="add-comment-heading"
        className="mb-5 text-sm font-bold uppercase tracking-[0.04em] text-white"
      >
        Leave a comment
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2.5">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div>
            <input
              id="comment-name"
              type="text"
              autoComplete="name"
              placeholder="Your Name"
              aria-label="Your Name"
              aria-invalid={Boolean(errors.name)}
              className="w-full border border-white/40 bg-transparent px-3 py-2.5 text-[11px] text-white placeholder:text-white/90 outline-none transition-colors focus:border-white"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
                maxLength: {
                  value: 50,
                  message: "Name must be 50 characters or fewer",
                },
                validate: (value) =>
                  value.trim().length >= 2 ||
                  "Name must be at least 2 characters",
              })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <input
              id="comment-email"
              type="email"
              autoComplete="email"
              placeholder="Your Email"
              aria-label="Your Email"
              aria-invalid={Boolean(errors.email)}
              className="w-full border border-white/40 bg-transparent px-3 py-2.5 text-[11px] text-white placeholder:text-white/90 outline-none transition-colors focus:border-white"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <textarea
            id="comment-content"
            rows={6}
            placeholder="Your Comment"
            aria-label="Your Comment"
            aria-invalid={Boolean(errors.content)}
            className="w-full resize-y border border-white/40 bg-transparent px-3 py-3 text-[11px] text-white placeholder:text-white/90 outline-none transition-colors focus:border-white"
            {...register("content", {
              required: "Comment is required",
              minLength: {
                value: 3,
                message: "Comment must be at least 3 characters",
              },
              maxLength: {
                value: 1000,
                message: "Comment must be 1000 characters or fewer",
              },
              validate: (value) =>
                value.trim().length >= 3 ||
                "Comment must be at least 3 characters",
            })}
          />
          {errors.content && (
            <p className="mt-1 text-xs text-red-400" role="alert">
              {errors.content.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p className="text-xs text-red-400" role="alert">
            {errors.root.message}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="
                relative mt-auto flex w-28 cursor-pointer items-center justify-center self-end
                overflow-hidden py-2.5
                text-[11px] font-medium uppercase tracking-wide text-white
                transition-colors duration-300
                hover:text-[#ff2670]

                before:absolute before:inset-x-0 before:top-0 before:h-px
                before:bg-[linear-gradient(to_right,white_50%,#ff2670_50%)]
                before:bg-[length:200%_100%]
                before:bg-left before:transition-[background-position]
                before:duration-300 hover:before:bg-right

                after:absolute after:inset-x-0 after:bottom-0 after:h-px
                after:bg-[linear-gradient(to_left,white_50%,#ff2670_50%)]
                after:bg-[length:200%_100%]
                after:bg-right after:transition-[background-position]
                after:duration-300 hover:after:bg-left

                md:w-40 md:py-3 md:text-sm"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </section>
  );
}
