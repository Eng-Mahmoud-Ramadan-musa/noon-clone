'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/app/components/ui/input'
import { Button } from '@/app/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group'
import { Label } from '@/app/components/ui/label'
import { RegisterFormData, registerSchema } from '@/app/validations/auth'
import Link from 'next/link'

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { gender: 'male' },
  })

  const onSubmit = (data: RegisterFormData) => {
    const formData = new FormData()
    for (const key in data) {
      if (key === 'image') {
        formData.append('image', data.image[0])
      } else {
        formData.append(key, (data as any)[key])
      }
    }
    console.log('FormData:', Object.fromEntries(formData.entries()))
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-80 flex flex-col justify-center items-center gap-4 p-6 bg-zinc-900 border border-yellow-500 rounded-2xl max-w-[450px] m-auto text-gray-100 shadow-lg"
    >
      <h2 className="text-3xl font-bold text-yellow-500 mb-2">Create Account</h2>

      <div className="w-full">
        <Input
          placeholder="Username"
          className="bg-white/10 border border-gray-600 placeholder-gray-400 text-white rounded-md"
          {...register('userName')}
        />
        {errors.userName && <p className="text-red-500">{errors.userName.message}</p>}
      </div>

      <div className="w-full">
        <Input
          type="email"
          placeholder="Email"
          className="bg-white/10 border border-gray-600 placeholder-gray-400 text-white rounded-md"
          {...register('email')}
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </div>

      <div className="w-full">
        <Input
          type="password"
          placeholder="Password"
          className="bg-white/10 border border-gray-600 placeholder-gray-400 text-white rounded-md"
          {...register('password')}
        />
        {errors.password && <p className="text-red-500">{errors.password.message}</p>}
      </div>

      <div className="w-full">
        <Input
          type="password"
          placeholder="Confirm Password"
          className="bg-white/10 border border-gray-600 placeholder-gray-400 text-white rounded-md"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}
      </div>

      <div className="w-full">
        <Input
          type="text"
          placeholder="Phone"
          className="bg-white/10 border border-gray-600 placeholder-gray-400 text-white rounded-md"
          {...register('phone')}
        />
        {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
      </div>

      <div className="w-full">
        <Input
          type="date"
          className="bg-white/10 border border-gray-600 text-white rounded-md"
          {...register('dob')}
        />
        {errors.dob && <p className="text-red-500">{errors.dob.message}</p>}
      </div>

      <div className="w-full">
        <RadioGroup
          defaultValue="male"
          onValueChange={(value) => setValue('gender', value as 'male' | 'female')}
        >
          <div className="w-full flex items-center gap-6">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="male" id="male" />
              <Label htmlFor="male" className="text-gray-200">Male</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="female" id="female" />
              <Label htmlFor="female" className="text-gray-200">Female</Label>
            </div>
          </div>
        </RadioGroup>
        {errors.gender && <p className="text-red-500">{errors.gender.message}</p>}
      </div>

      <div className="w-full">
        <Input
          type="file"
          className="bg-white/10 border border-gray-600 text-white rounded-md"
          {...register('image')}
        />
        {errors.image && <p className="text-red-500">{errors.image.message as string}</p>}
      </div>

      <Button
        type="submit"
        className="w-full bg-yellow-500 text-black font-semibold hover:bg-yellow-600 transition-colors rounded-md"
      >
        Register
      </Button>

      <Link href="/auth/signin" className="text-sm text-gray-300 mt-2">
        Already have an account?{' '}
        <span className="text-yellow-400 hover:text-white font-semibold underline">
          Sign In
        </span>
      </Link>
    </form>
  )
}
