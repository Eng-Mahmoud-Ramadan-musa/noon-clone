"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { GiSettingsKnobs } from "react-icons/gi";
import { useForm } from "react-hook-form";

interface FilterValues {
  price: string;
  discount: string;
  category: string;
  sort: string;
}

export default function FilterDialog() {
  const { register, handleSubmit, setValue, watch } = useForm<FilterValues>();
  const [open, setOpen] = useState(false);

  const onSubmit = (data: FilterValues) => {
    console.log("Filters Applied:", data);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon" className="bg-transparent cursor-pointer hover:border hover:border-white hover:bg-[#c6a129] hover:text-white rounded-sm overflow-hidden w-10"
        >
          <GiSettingsKnobs className="rotate-90 w-6 h-6" />
        </Button>
      </DialogTrigger>

      <DialogContent className="rounded-xl border border-gray-200 shadow-xl bg-white p-6 space-y-4">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-gray-800">
            Filter Products
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            type="number"
            placeholder="Price"
            {...register("price")}
            className="w-full px-4 py-2 border rounded-md text-sm h-10"
          />

          <Input
            type="number"
            placeholder="Discount (%)"
            {...register("discount")}
            className="w-full px-4 py-2 border rounded-md text-sm h-10"
          />

          <Input
            type="text"
            placeholder="Category"
            {...register("category")}
            className="w-full px-4 py-2 border rounded-md text-sm h-10"
          />

          <Select
            onValueChange={(value) => setValue("sort", value)}
            defaultValue={watch("sort")}
          >
            <SelectTrigger className="w-full px-4 py-2 border rounded-md text-sm">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asc">Ascending (A-Z)</SelectItem>
              <SelectItem value="desc">Descending (Z-A)</SelectItem>
            </SelectContent>
          </Select>

          <DialogFooter>
            <Button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-white font-semibold"
            >
              Apply Filters
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
