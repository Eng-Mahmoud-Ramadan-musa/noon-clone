'use client'

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInStep2faSchema, signInStep2faSchema } from "@/app/validations/auth";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/app/components/ui/input-otp";

export default function SignInStep2faPage() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignInStep2faSchema>({
    resolver: zodResolver(signInStep2faSchema),
  });

  const otp = watch("otp");

  const onSubmit = (data: SignInStep2faSchema) => {
    console.log("Submitted:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-80 flex flex-col justify-center items-center gap-6 p-6 bg-neutral-950 border border-yellow-500 rounded-2xl max-w-[420px] m-auto text-gray-100 shadow-xl"
    >
      <h2 className="text-3xl font-bold text-yellow-400 mb-2">Two-Factor Verification</h2>

      <Input
        id="email"
        type="email"
        placeholder="Enter your email"
        {...register("email")}
        className="w-full bg-neutral-900 border border-neutral-700 text-white placeholder-neutral-500 focus:ring-yellow-500 focus:border-yellow-500 rounded-lg"
      />
      {errors.email && (
        <p className="text-red-400 text-sm">{errors.email.message}</p>
      )}

      <InputOTP
        maxLength={6}
        value={otp || ""}
        onChange={(value) => setValue("otp", value)}
        className="justify-center"
      >
        <InputOTPGroup>
          {[...Array(6)].map((_, i) => (
            <InputOTPSlot
              key={i}
              index={i}
              className="w-12 h-12 text-lg text-white bg-neutral-800 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 transition mr-1"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      {errors.otp && <p className="text-red-400 text-sm">{errors.otp.message}</p>}

      <Button
        type="submit"
        className="w-full bg-yellow-500 text-black font-semibold hover:bg-yellow-600 transition-colors duration-200 rounded-lg"
      >
        Submit
      </Button>
    </form>
  );
}
