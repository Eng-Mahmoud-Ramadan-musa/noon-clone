import React from 'react'

type Props = {
  params: { id: string }
}

// مثال على جلب البيانات من API وهمي (يمكن تعديله لمصدر حقيقي)
async function getProduct(id: string) {
  const res = await fetch(`https://api.example.com/products/${id}`, {
    cache: 'no-store', // يمنع التخزين المؤقت (يمكن تغييره حسب الحاجة)
  })

  if (!res.ok) throw new Error('Failed to fetch product.')

  return res.json()
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.id)

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
      <p className="text-gray-600 mb-2">{product.description}</p>
      <p className="text-lg font-semibold text-primary">Price: ${product.price}</p>
      <img src={product.image} alt={product.name} className="mt-4 rounded shadow-md w-full max-h-[400px] object-cover" />
    </div>
  )
}
