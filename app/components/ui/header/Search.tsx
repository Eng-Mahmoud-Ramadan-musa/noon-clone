import { cn } from "@/app/utils/cn";
import { BiSearch } from "react-icons/bi";
import { Input } from "../input";
import { Button } from "../button";
import { GiSettingsKnobs } from "react-icons/gi";
import FilterDialog from "../../layout/FilterDialog";

interface SearchProps {
  className?: string;
}

export default function Search({ className }: SearchProps) {
  return (
    <div className={cn("flex items-center gap-2 bg-white rounded-md shadow h-10 py-1 ps-1", className)}>
      <Input
        type="search"
        placeholder="Search..."
        className="outline-none bg-transparent placeholder:text-neutral-500 text-sm text-neutral-800 font-semibold w-full"
      />
      <div className="flex justify-center items-center bg-[#d4af37] overflow-hidden px-2">
      <Button size="icon" className="bg-transparent cursor-pointer hover:border hover:border-white hover:bg-[#c6a129] hover:text-white rounded-sm overflow-hidden w-10">
        <BiSearch className="text-black hover:bg-[#c6a129] hover:text-white p-1 duration-200 ease-linear w-10 h-10" size={25} />
      </Button>
      <FilterDialog />
      </div>
    </div>
  );
}
