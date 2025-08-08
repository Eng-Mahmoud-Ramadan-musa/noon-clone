'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { resetPasswordSchema, ResetPasswordSchema } from '@/app/validations/auth'

import { Input } from '@/app/components/ui/input'
import { Button } from '@/app/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/app/components/ui/input-otp'
import { toast } from 'react-hot-toast'
import { useEffect } from 'react'

export default function ResetPasswordPage() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
  })

  const otp = watch('otp') || ''

  const onSubmit = async (data: ResetPasswordSchema) => {
    try {
      console.log(data)
      toast.success('Password reset successfully!')
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-80 flex flex-col justify-center items-center gap-4 p-6 bg-[#1e1e1e] border border-[#333] rounded-2xl max-w-[400px] m-auto text-gray-100 shadow-xl"
    >
      <h2 className="text-2xl font-bold text-yellow-400">Reset Password</h2>

      <Input
        {...register('email')}
        type="email"
        placeholder="Enter your email"
        className="bg-[#2b2b2b] border border-gray-600 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-400"
      />
      {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}

      <InputOTP
        maxLength={6}
        value={otp}
        onChange={(value) => setValue('otp', value)}
        className="justify-center"
      >
        <InputOTPGroup>
          {[...Array(6)].map((_, i) => (
            <InputOTPSlot
              key={i}
              index={i}
              className="w-12 h-12 text-lg text-white bg-[#2c2c2c] border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 transition mr-2"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      {errors.otp && <p className="text-red-400 text-sm">{errors.otp.message}</p>}

      <Input
        {...register('newPassword')}
        type="password"
        placeholder="New password"
        className="bg-[#2b2b2b] border border-gray-600 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-400"
      />
      {errors.newPassword && <p className="text-red-400 text-sm">{errors.newPassword.message}</p>}

      <Input
        {...register('confirmPassword')}
        type="password"
        placeholder="Confirm password"
        className="bg-[#2b2b2b] border border-gray-600 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-400"
      />
      {errors.confirmPassword && <p className="text-red-400 text-sm">{errors.confirmPassword.message}</p>}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded-md transition duration-200 disabled:opacity-50 w-full"
      >
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </Button>
    </form>
  )
}
