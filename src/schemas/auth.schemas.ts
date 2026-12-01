import { minLength, z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .pipe(
    z.email({
      error: "Please enter a valid email address.",
    }),
  );

export const passwordSchema = z
  .string()
  .min(8, {
    error: "Use 8 or more characters",
  })
  .regex(/\p{Ll}/u, {
    error: "One lowercase character",
  })
  .regex(/\p{Lu}/u, {
    error: "One Uppercase character",
  })
  .regex(/\p{N}/u, {
    error: "One number",
  })
  .regex(/[\p{P}\p{S}]/u, {
    error: "One special character",
  });

export const validatePassword = (password: string) => {
  const result = passwordSchema.safeParse(password);

  const errors = result.success
    ? []
    : result.error.issues.map((issue) => issue.message);

  return {
    minLength: !errors.includes("Use 8 or more characters"),
    lowercase: !errors.includes("One lowercase character"),
    uppercase: !errors.includes("One Uppercase character"),
    number: !errors.includes("One number"),
    special: !errors.includes("One special character"),
  };
};

export const usernameSchema = z
  .string()
  .trim()
  .min(3, {
    error: "Username must be at least 3 characters.",
  })
  .max(20, {
    error: "Username must not exceed 20 characters.",
  })
  .regex(/^[a-zA-Z0-9](?:[a-zA-Z0-9_-]*[a-zA-Z0-9])?$/, {
    error: "Username can only contain letters, numbers, _ and -.",
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, {
    error: "Please enter your password.",
  }),
});

export const signUpSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  username: usernameSchema,
});
