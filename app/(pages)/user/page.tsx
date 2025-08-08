'use client'

import { Button } from '@/app/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog'
import { Input } from '@/app/components/ui/input'
import { Label } from '@/app/components/ui/label'
import { Switch } from '@/app/components/ui/switch'
import { useState } from 'react'

export default function ProfilePage() {
  const [twoFAEnabled, setTwoFAEnabled] = useState(false)
  const [user, setUser] = useState({
    name: 'Mahmoud Ramadan',
    email: 'mahmoud@example.com',
    phone: '+20123456789',
    profilePic: 'https://i.pravatar.cc/100?img=3',
    createdAt: '2024-01-01',
    updatedAt: '2025-07-29',
  })

  const [formData, setFormData] = useState(user)

  const handleArchive = () => alert('User archived')
  const handleDelete = () => confirm('Are you sure you want to delete this profile?') && alert('User deleted')
  const handleUpdate = () => {
    setUser({
      ...formData,
      updatedAt: new Date().toISOString().split('T')[0], // تحديث التاريخ
    })
    alert('Profile updated')
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 bg-gradient-to-tr from-gray-100 to-white shadow-xl rounded-xl mt-10 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800">Profile Details</h2>

      <div className="flex items-center gap-4">
        <img
          src={user.profilePic}
          alt="Profile Picture"
          className="w-20 h-20 rounded-full border border-gray-400 shadow-md"
        />
        <div className="text-gray-700">
          <p><span className="font-semibold">Name:</span> {user.name}</p>
          <p><span className="font-semibold">Email:</span> {user.email}</p>
          <p><span className="font-semibold">Phone:</span> {user.phone}</p>
          <p><span className="font-semibold">Joined:</span> {user.createdAt}</p>
          <p><span className="font-semibold">Last Updated:</span> {user.updatedAt}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-300">
        {/* تعديل */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">Edit Profile</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[420px]">
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
            </DialogHeader>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                handleUpdate()
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profilePic">Profile Picture URL</Label>
                <Input
                  id="profilePic"
                  value={formData.profilePic}
                  onChange={(e) => setFormData({ ...formData, profilePic: e.target.value })}
                />
              </div>
              <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white w-full">
                Save Changes
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* حذف */}
        <Button
          variant="destructive"
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 text-white shadow-sm"
        >
          Delete Profile
        </Button>

        {/* أرشفة */}
        <Button
          onClick={handleArchive}
          className="bg-yellow-500 hover:bg-yellow-600 text-white shadow-sm"
        >
          Archive Profile
        </Button>

        {/* 2FA */}
        <div className="flex items-center gap-2">
          <Switch id="2fa" checked={twoFAEnabled} onCheckedChange={setTwoFAEnabled} className='border cursor-pointer' />
          <Label htmlFor="2fa">Enable 2FA</Label>
        </div>
      </div>
    </div>
  )
}
