import { AvatarImage } from "@radix-ui/react-avatar"
import { Avatar } from "../ui/avatar"
import { useEffect, useState } from "react"
import { RestApi } from "@/app/api/reset-Api"

interface ICategory {
  slug: string
  image: {
    secure_url: string
  }
}

export default function Navbar() {
const restApi = RestApi()
const [categories, setCategories] = useState<ICategory[]>([])
const getCategories = async () => {
  try {
    const res = await restApi.public.getCategories()
    setCategories(res)
  } catch (error) {
    console.log(error)
  }
}

useEffect(() => {
  getCategories()
}, [])

  return (
    <nav className="w-full bg-[#f8f5f0] rounded-lg shadow-sm">
      <ul className="flex justify-center items-center gap-10 py-3 flex-wrap">
        {categories.map((category) => (
          <li key={category.slug} className="text-center">
            <Avatar className="w-20 h-20 border rounded-xl bg-white hover:bg-[#d1b17e] transition-all duration-300 ease-in-out shadow-md">
              <AvatarImage src={category.image.secure_url} alt={category.slug} />
            </Avatar>
            <p className="mt-2 text-sm text-[#4a3f35] font-medium">{category.slug}</p>
          </li>
        ))}
      </ul>
    </nav>
  )
}
