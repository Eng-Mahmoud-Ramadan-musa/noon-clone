'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/app/components/ui/input';
import { Button } from '@/app/components/ui/button';
import { UserCircle } from 'lucide-react';
import { signInSchema } from '@/app/validations/auth';
import Link from 'next/link';
import GoogleSignIn from '@/app/components/ui/GoogleSignIn';

type SigninFormData = z.infer<typeof signInSchema>;

export default function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: SigninFormData) => {
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-80 flex flex-col justify-center items-center gap-4 p-6 bg-[#1f1f1f] border border-[#d4af37] rounded-lg max-w-[400px] m-auto shadow-2xl"
    >
      <UserCircle size={70} className="text-[#f5c518] mb-2" />
      <h2 className="text-2xl font-bold text-[#f5c518]">Welcome Back</h2>

      <Input
        className="text-white bg-[#2a2a2a] border border-[#f5c518] placeholder:text-[#aaa] focus:border-[#d4af37]"
        type="email"
        placeholder="Email"
        {...register('email')}
      />
      {errors.email && (
        <span className="text-red-400 text-sm">{errors.email.message}</span>
      )}

      <Input
        className="text-white bg-[#2a2a2a] border border-[#f5c518] placeholder:text-[#aaa] focus:border-[#d4af37]"
        type="password"
        placeholder="Password"
        {...register('password')}
      />
      {errors.password && (
        <span className="text-red-400 text-sm">{errors.password.message}</span>
      )}

      <Button
        variant="default"
      >
        Sign In
      </Button>

      <GoogleSignIn />

      <Link href="/auth/signin-step-2fa" className="flex justify-center items-center gap-3 rounded-lg bg-gradient-to-r from-gray-900 via-black to-gray-900 hover:from-gray-800 hover:to-gray-800 transition-colors duration-300 p-3 shadow-lg hover:shadow-xl w-full text-white">
        Sign in with 2FA
      </Link>

      <Link href="/auth/signup" className="text-sm text-gray-300 mt-2">
        Don’t have an account?{' '}
        <span className="text-[#f5c518] hover:underline hover:font-semibold">
          Sign up
        </span>
      </Link>
    </form>
  );
}
