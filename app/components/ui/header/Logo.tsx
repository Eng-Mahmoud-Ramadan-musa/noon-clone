import Link from "next/link";
import { Avatar, AvatarImage } from "../avatar";

export default function Logo() {
  return (
    <div>
      <Link href='/' className="text-white font-bold rounded-sm w-24 h-8 inline-block overflow-hidden">
        <Avatar className="rounded-sm w-full h-full overflow-hidden">
          <AvatarImage
            src='https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Noon_Website_Logo.svg/1200px-Noon_Website_Logo.svg.png'
            alt="logo"
            className="w-full h-full"
          />
        </Avatar>
      </Link>
    </div>
  )
}
