'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { ProductFormValues, productSchema } from '@/app/validations/product';
import { Trash2, Pencil } from 'lucide-react';
import { cn } from '@/app/utils/cn';

export default function SellerPage() {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState<ProductFormValues[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    if (editIndex !== null) {
      const product = products[editIndex];
      reset(product);
      setPreviewImage(typeof product.image === 'string' ? product.image : null);
      setOpen(true);
    }
  }, [editIndex]);

  const onSubmit = (data: ProductFormValues): void => {
    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = data;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts((prev) => [...prev, data]);
    }
    setOpen(false);
    reset();
    setPreviewImage(null);
  };

  const handleDelete = (index: number) => {
    const updated = [...products];
    updated.splice(index, 1);
    setProducts(updated);
  };

  const handleEdit = (index: number) => {
    setEditIndex(index);
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      reset();
      setEditIndex(null);
      setPreviewImage(null);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button className="bg-primary hover:bg-primary/90">Add Product</Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-foreground">
              {editIndex !== null ? 'Edit Product' : 'Add New Product'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="name">Product Name</Label>
              <Input id="name" {...register('name')} />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>

            <div>
              <Label htmlFor="price">Price</Label>
              <Input id="price" type="number" {...register('price')} />
              {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...register('description')} />
              {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Input id="category" {...register('category')} />
              {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
            </div>

            <div>
              <Label htmlFor="image">Product Image</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                {...register('image')}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setPreviewImage(URL.createObjectURL(file));
                    setValue('image', file);
                  }
                }}
              />
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-24 h-24 mt-2 rounded object-cover border"
                />
              )}
            </div>

            <DialogFooter>
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                {editIndex !== null ? 'Update Product' : 'Save Product'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Product Table */}
      <div className="overflow-x-auto rounded border border-muted shadow-sm">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  No products yet.
                </td>
              </tr>
            ) : (
              products.map((product, index) => (
                <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="p-3">
                    {product.image && (
                      <img
                        src={
                          typeof product.image === 'string'
                            ? product.image
                            : URL.createObjectURL(product.image)
                        }
                        alt="Product"
                        className="w-12 h-12 object-cover rounded"
                      />
                    )}
                  </td>
                  <td className="p-3">{product.name}</td>
                  <td className="p-3">{product.category}</td>
                  <td className="p-3">${product.price}</td>
                  <td className="p-3 flex gap-2">
                    <Button
                      variant="outline"
                      className="text-yellow-600 hover:text-yellow-700"
                      onClick={() => handleEdit(index)}
                    >
                      <Pencil size={16} />
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(index)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
