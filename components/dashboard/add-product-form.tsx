"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, X, Package, AlertCircle, CheckCircle } from "lucide-react"

interface Category {
  id: string
  name: string
  slug: string
}

interface ProductType {
  id: string
  name: string
  slug: string
}

interface AddProductFormProps {
  onSuccess: () => void
}

export function AddProductForm({ onSuccess }: AddProductFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])
  const [productTypes, setProductTypes] = useState<ProductType[]>([])
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    condition: "NEW",
    brand: "",
    isBranded: false,
    forSale: true,
    categoryId: "",
    productTypeId: "",
    images: [] as string[],
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, typesRes] = await Promise.all([fetch("/api/categories"), fetch("/api/product-types")])

        if (categoriesRes.ok) {
          const { categories } = await categoriesRes.json()
          setCategories(categories)
        }

        if (typesRes.ok) {
          const { productTypes } = await typesRes.json()
          setProductTypes(productTypes)
        }
      } catch (error) {
        console.error("Failed to fetch form data:", error)
      }
    }

    fetchData()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number.parseFloat(formData.price),
        }),
      })

      if (response.ok) {
        setMessage({ type: "success", text: "Product submitted for approval successfully!" })
        resetForm()
        setTimeout(() => {
          onSuccess()
        }, 2000)
      } else {
        const error = await response.json()
        setMessage({ type: "error", text: error.error || "Failed to create product" })
      }
    } catch (error) {
      console.error("Submit error:", error)
      setMessage({ type: "error", text: "Failed to create product" })
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      price: "",
      condition: "NEW",
      brand: "",
      isBranded: false,
      forSale: true,
      categoryId: "",
      productTypeId: "",
      images: [],
    })
    setMessage(null)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    try {
      const form = new FormData()
      files.slice(0, 5 - formData.images.length).forEach((file) => form.append("files", file))
      const res = await fetch("/api/upload", { method: "POST", body: form })
      if (!res.ok) throw new Error("Upload failed")
      const { urls } = await res.json()
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...urls].slice(0, 5),
      }))
    } catch (err) {
      console.error(err)
      setMessage({ type: "error", text: "Image upload failed" })
    }
  }

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const isFormValid = () => {
    return (
      formData.title &&
      formData.description &&
      formData.price &&
      formData.categoryId &&
      formData.productTypeId &&
      formData.images.length > 0
    )
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Add New Product
        </CardTitle>
        <CardDescription>
          Create a new product listing. All products require admin approval before going live.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Basic Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Product Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter product title"
                  value={formData.title}
                  onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price (PKR) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe your product in detail"
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                required
              />
            </div>
          </div>

          {/* Category and Type */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Category & Type</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.categoryId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, categoryId: value }))}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="productType">Product Type *</Label>
                <Select
                  value={formData.productTypeId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, productTypeId: value }))}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select product type" />
                  </SelectTrigger>
                  <SelectContent>
                    {productTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="condition">Condition *</Label>
              <Select
                value={formData.condition}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, condition: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NEW">New</SelectItem>
                  <SelectItem value="LIKE_NEW">Like New</SelectItem>
                  <SelectItem value="GOOD">Good</SelectItem>
                  <SelectItem value="FAIR">Fair</SelectItem>
                  <SelectItem value="POOR">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Brand Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Brand Information</h3>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label>Branded Product</Label>
                <p className="text-sm text-muted-foreground">Is this product from a specific brand?</p>
              </div>
              <Switch
                checked={formData.isBranded}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isBranded: checked, brand: "" }))}
              />
            </div>

            {formData.isBranded && (
              <div className="space-y-2">
                <Label htmlFor="brand">Brand Name</Label>
                <Input
                  id="brand"
                  placeholder="Enter brand name"
                  value={formData.brand}
                  onChange={(e) => setFormData((prev) => ({ ...prev, brand: e.target.value }))}
                />
              </div>
            )}
          </div>

          {/* Sale Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Sale Options</h3>

            <div className="flex items-center space-x-2 p-4 border rounded-lg">
              <Checkbox
                id="forSale"
                checked={formData.forSale}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, forSale: !!checked }))}
              />
              <div className="space-y-0.5">
                <Label htmlFor="forSale" className="cursor-pointer">
                  Available for Sale
                </Label>
                <p className="text-sm text-muted-foreground">
                  Check this if you want to sell this product. Uncheck for display only.
                </p>
              </div>
            </div>
          </div>

          {/* Product Images */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Product Images *</h3>
            <p className="text-sm text-muted-foreground">Upload up to 5 high-quality images of your product</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {formData.images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Product ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => removeImage(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              {formData.images.length < 5 && (
                <Label htmlFor="productImages" className="cursor-pointer">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors h-32 flex flex-col items-center justify-center">
                    <Upload className="h-6 w-6 mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Add Image</p>
                  </div>
                  <Input
                    id="productImages"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </Label>
              )}
            </div>
          </div>

          {message && (
            <Alert className={message.type === "error" ? "border-destructive" : "border-primary"}>
              {message.type === "error" ? <AlertCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
              <AlertDescription className={message.type === "error" ? "text-destructive" : "text-primary"}>
                {message.text}
              </AlertDescription>
            </Alert>
          )}

          <div className="flex items-center justify-end gap-4 pt-6">
            <Button type="button" variant="outline" onClick={resetForm}>
              Reset Form
            </Button>
            <Button type="submit" disabled={!isFormValid() || isLoading}>
              {isLoading ? "Submitting..." : "Submit for Approval"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
