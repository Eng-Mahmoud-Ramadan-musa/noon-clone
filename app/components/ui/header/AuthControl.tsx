import { BiUserCircle, BiUserPlus } from "react-icons/bi";
import { Button } from "../button";
import Link from "next/link";

export default function AuthControl() {
  return (
    <div className="flex justify-center items-center gap-1">
      <Link 
        href='/auth/signin' 
        className="flex bg-yellow-400 border px-2 cursor-pointer w-24 gap-1 h-8 rounded-sm hover:border-2 hover:border-white hover:bg-[#fce820] hover:text-white"
        >
        <BiUserCircle className="text-white duration-200 w-full h-full ease-linear" size={20} />
        <span className='hidden sm:block'>
          signin
        </span>
      </Link>
      <Link 
        href='/auth/signup'
        className="flex bg-yellow-400 border px-2 cursor-pointer w-24 gap-1 h-8 rounded-sm hover:border-2 hover:border-white hover:bg-[#fce820] hover:text-white"
  >
      <BiUserPlus className="text-white duration-200 w-full h-full ease-linear" size={20} />
        <span className='hidden sm:block'>
          signup
        </span>
      </Link>
    </div>
  )
}
