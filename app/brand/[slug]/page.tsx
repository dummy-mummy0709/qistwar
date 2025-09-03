"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, ShoppingBag, Grid3X3, List, Heart, Eye, Package, CheckCircle, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"

interface Product {
  id: string
  title: string
  description: string
  price: number
  condition: string
  brand?: string
  isBranded: boolean
  forSale: boolean
  images: string[]
  createdAt: string
  category: { id: string; name: string }
  productType: { id: string; name: string }
  user: { id: string; name: string; isVerified: boolean }
}

interface BrandPageProps {
  params: {
    slug: string
  }
}

export default function BrandPage({ params }: BrandPageProps) {
  const [brandInfo, setBrandInfo] = useState<any>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("newest")

  useEffect(() => {
    const fetchBrandData = async () => {
      setIsLoading(true)
      try {
        const response = await fetch(`/api/products?status=APPROVED&brand=${params.slug}`)
        if (response.ok) {
          const { products } = await response.json()
          setProducts(products)

          // Create brand info from products data
          if (products.length > 0) {
            const firstProduct = products[0]
            setBrandInfo({
              name: firstProduct.brand || params.slug,
              description: `Premium products from ${firstProduct.brand || params.slug}`,
              logo: "/placeholder.svg",
              isVerified: firstProduct.user.isVerified,
              productCount: products.length,
              rating: 4.5,
              createdAt: "2023-01-01T00:00:00Z",
            })
          } else {
            setBrandInfo(null)
          }
        }
      } catch (error) {
        console.error("Failed to fetch brand data:", error)
        setBrandInfo(null)
      } finally {
        setIsLoading(false)
      }
    }

    fetchBrandData()
  }, [params.slug])

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "newest":
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <img
            src={product.images[0] || "/placeholder.svg"}
            alt={product.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
          {product.condition === "NEW" && <Badge className="absolute top-2 left-2 bg-primary">NEW</Badge>}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors mb-2">
            {product.title}
          </h3>
          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">{product.category.name}</span>
            <span className="text-xs text-muted-foreground">{product.condition}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="font-bold text-primary">{formatPrice(product.price)}</div>
            {product.user.isVerified && (
              <Badge className="bg-primary/10 text-primary text-xs">
                <CheckCircle className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const ProductListItem = ({ product }: { product: Product }) => (
    <Card className="group hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <img
            src={product.images[0] || "/placeholder.svg"}
            alt={product.title}
            className="w-24 h-24 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h3 className="font-semibold group-hover:text-primary transition-colors mb-2">{product.title}</h3>
            <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
            <div className="flex items-center gap-4 mb-2 text-sm text-muted-foreground">
              <span>{product.category.name}</span>
              <span>•</span>
              <span>{product.condition}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="font-bold text-lg text-primary">{formatPrice(product.price)}</div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button size="sm">Contact Seller</Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/30">
        <header className="bg-background border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">MarketPlace</span>
              </Link>
            </div>
          </div>
        </header>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground animate-pulse" />
          <p className="text-muted-foreground">Loading brand information...</p>
        </div>
      </div>
    )
  }

  if (!brandInfo) {
    return (
      <div className="min-h-screen bg-muted/30">
        <header className="bg-background border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">MarketPlace</span>
              </Link>
            </div>
          </div>
        </header>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Brand not found</h1>
          <p className="text-muted-foreground mb-6">The brand you're looking for doesn't exist or has been removed.</p>
          <Link href="/browse">
            <Button>Browse All Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">MarketPlace</span>
            </Link>

            <nav className="hidden md:flex items-center gap-4">
              <Link href="/browse" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Browse
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Brand Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar className="w-24 h-24 mx-auto md:mx-0">
                <AvatarImage src={brandInfo.logo || "/placeholder.svg"} />
                <AvatarFallback className="text-2xl">{brandInfo.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <h1 className="text-3xl font-bold">{brandInfo.name}</h1>
                  {brandInfo.isVerified && (
                    <Badge className="bg-primary/10 text-primary">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-muted-foreground mb-4">{brandInfo.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">{brandInfo.productCount}</div>
                    <div className="text-sm text-muted-foreground">Products</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary flex items-center justify-center gap-1">
                      <Star className="h-5 w-5 fill-accent text-accent" />
                      {brandInfo.rating}
                    </div>
                    <div className="text-sm text-muted-foreground">Rating</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary flex items-center justify-center gap-1">
                      <Calendar className="h-5 w-5" />
                      {new Date(brandInfo.createdAt).getFullYear()}
                    </div>
                    <div className="text-sm text-muted-foreground">Since</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary flex items-center justify-center gap-1">
                      <TrendingUp className="h-5 w-5" />
                      Top
                    </div>
                    <div className="text-sm text-muted-foreground">Seller</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Section */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Products</h2>
            <p className="text-muted-foreground">{products.length} products available</p>
          </div>

          <div className="flex items-center gap-3">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-md">
              <Button variant={viewMode === "grid" ? "default" : "ghost"} size="sm" onClick={() => setViewMode("grid")}>
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button variant={viewMode === "list" ? "default" : "ghost"} size="sm" onClick={() => setViewMode("list")}>
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No products available</h3>
              <p className="text-muted-foreground mb-6">This brand hasn't listed any products yet.</p>
              <Link href="/browse">
                <Button>Browse Other Products</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div
            className={
              viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"
            }
          >
            {sortedProducts.map((product) =>
              viewMode === "grid" ? (
                <ProductCard key={product.id} product={product} />
              ) : (
                <ProductListItem key={product.id} product={product} />
              ),
            )}
          </div>
        )}
      </div>
    </div>
  )
}
