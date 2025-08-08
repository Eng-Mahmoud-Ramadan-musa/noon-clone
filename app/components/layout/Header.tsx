import AuthControl from "../ui/header/AuthControl";
import Logo from "../ui/header/Logo";
import ProfileControl from "../ui/header/ProfileControl";
import Search from "../ui/header/Search";

export default function Header() {
  const user = true;
  return (
<header className="flex flex-col justify-center items-start w-full fixed top-0 left-0 border-b border-gray-700 z-50 bg-[#1f2937] text-white py-1">
  <div className="flex justify-between items-center w-full px-4 py-1">
    <Logo />
    <Search className="hidden w-1/2 sm:flex" />
    {user ? <ProfileControl /> : <AuthControl />}
  </div>
  <Search className="sm:hidden w-2/3 mx-auto overflow-hidden" />
</header>

  )
}
