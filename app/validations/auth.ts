import { z } from 'zod'

// Sign In
export const signInSchema = z.object({
  email: z.string().email().or(z.literal("")).refine(val => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {message: 'Invalid email',}),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type SignInFormData = z.infer<typeof signInSchema>

// sign up
export const registerSchema = z
  .object({
    userName: z.string().min(1, 'Username is required'),
    email: z.string().email().or(z.literal("")).refine(val => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {message: 'Invalid email',}),      
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Confirm Password is required'),
    phone: z.string().min(8, 'Phone number is required'),
    dob: z.string().min(1, 'Date of birth is required'),
    gender: z.enum(["male", "female"], {message: "Gender is required",}),
    image: z
      .any()
      .refine((files) => files?.length === 1, 'Image is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

export type RegisterFormData = z.infer<typeof registerSchema>

// send otp
export const sendOtpSchema = z.object({
  email: z.string().email().or(z.literal("")).refine(val => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {message: 'Invalid email',}),      
  subject: z.enum(['confirmEmail', 'resetPassword']),
});

export type SendOtpInput = z.infer<typeof sendOtpSchema>;

// confirm email
export const confirmEmailSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  otp: z.string().min(6, 'OTP must be 6 digits'),
});

export type ConfirmEmailInput = z.infer<typeof confirmEmailSchema>;

// reset password
export const resetPasswordSchema = z
  .object({
    email: z.string().email().or(z.literal("")).refine(val => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {message: 'Invalid email',}),
    otp: z.string().length(6, 'OTP must be 6 digits'),
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>

// sign in step 2fa
export const signInStep2faSchema = z.object({
  email: z.string().email().or(z.literal("")).refine(val => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {message: 'Invalid email',}),
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export type SignInStep2faSchema = z.infer<typeof signInStep2faSchema>
