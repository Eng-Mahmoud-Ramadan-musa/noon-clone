'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import axios from 'axios';
import { SendOtpInput, sendOtpSchema } from '@/app/validations/auth';
import { Input } from '@/app/components/ui/input';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';

export default function SendOtpPage() {
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SendOtpInput>({
    resolver: zodResolver(sendOtpSchema),
  });

  const onSubmit = async (data: SendOtpInput) => {
    setLoading(true);
    setSuccessMessage('');
    try {
      // ✅ Replace this with your real API endpoint
      await axios.post('/api/auth/send-email', data);
      setSuccessMessage('Email sent successfully!');
      reset();
    } catch (err: any) {
      console.error('Error sending email:', err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
<form
  onSubmit={handleSubmit(onSubmit)}
  className="min-h-80 flex flex-col justify-center items-center gap-6 p-6 bg-[#1c1c1e] border border-[#333] rounded-2xl max-w-[420px] m-auto text-white shadow-xl"
>
  <div className="w-full">
    <Label className="block text-sm font-semibold text-gray-300">Email</Label>
    <Input
      type="email"
      placeholder="user@example.com"
      className="bg-[#2c2c2e] border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500"
      {...register('email')}
    />
    {errors.email && (
      <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
    )}
  </div>

  <div className="w-full">
    <Label className="block text-sm font-semibold text-gray-300">Subject</Label>
    <div className="space-y-2 mt-2">
      <label className="flex items-center space-x-2">
        <input
          type="radio"
          value="confirmEmail"
          className="accent-yellow-500"
          {...register('subject')}
        />
        <span className="text-gray-200">Confirm Email</span>
      </label>
      <label className="flex items-center space-x-2">
        <input
          type="radio"
          value="resetPassword"
          className="accent-yellow-500"
          {...register('subject')}
        />
        <span className="text-gray-200">Reset Password</span>
      </label>
    </div>
    {errors.subject && (
      <p className="text-red-400 text-sm mt-1">{errors.subject.message}</p>
    )}
  </div>

  <Button
    type="submit"
    disabled={loading}
    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-md transition duration-300"
  >
    {loading ? 'Sending...' : 'Send Email'}
  </Button>

  {successMessage && (
    <p className="text-green-400 text-sm text-center mt-2">{successMessage}</p>
  )}
</form>

  );
}
