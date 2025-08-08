'use client'

import * as React from 'react'
import { Button } from '@/app/components/ui/button'
import { Label } from '@/app/components/ui/label'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/app/components/ui/input-otp'

export default function Page() {
  const [otp, setOtp] = React.useState('')

  return (
    <form className="min-h-80 flex flex-col justify-center items-center gap-6 p-6 bg-[#1e1e1e] border border-[#333] rounded-2xl max-w-[420px] m-auto text-white shadow-lg shadow-yellow-500/10">
      <h2 className="text-3xl font-semibold text-yellow-400 tracking-wide">Confirm Your Email</h2>

      <div className="w-full">
        <Label htmlFor="otp" className="text-sm text-gray-300 mb-2 block">
          Enter the 6-digit code sent to your email
        </Label>

        <InputOTP
          maxLength={6}
          value={otp}
          onChange={(value) => setOtp(value)}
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
      </div>

      <Button
        type="submit"
        className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg transition"
      >
        Confirm
      </Button>
    </form>
  )
}
