"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { CheckCircle, XCircle, Clock, Search, Package, Users, TrendingUp, Shield, Eye, Loader2 } from "lucide-react"
import { LogoutButton } from "@/components/logout-button"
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
  status: "PENDING" | "APPROVED" | "REJECTED" | "NEEDS_CHANGES"
  images: string[]
  createdAt: string
  category: { name: string }
  productType: { name: string }
  user: { id: string; name: string; email: string }
}

interface User {
  id: string
  name: string
  email: string
  role: string
  isVerified: boolean
  createdAt: string
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [productsRes, usersRes] = await Promise.all([fetch("/api/admin/products"), fetch("/api/admin/users")])

      if (productsRes.ok) {
        const { products } = await productsRes.json()
        setProducts(products)
      }

      if (usersRes.ok) {
        const { users } = await usersRes.json()
        setUsers(users)
      }
    } catch (error) {
      console.error("Failed to fetch admin data:", error)
      setMessage({ type: "error", text: "Failed to load admin data" })
    } finally {
      setLoading(false)
    }
  }

  const handleProductAction = async (
    productId: string,
    action: "APPROVED" | "REJECTED" | "NEEDS_CHANGES",
    moderationNote?: string,
  ) => {
    setActionLoading(productId)
    setMessage(null)

    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: action, moderationNote }),
      })

      if (response.ok) {
        setMessage({
          type: "success",
          text: `Product ${action.toLowerCase()} successfully!`,
        })
        fetchData() // Refresh data
      } else {
        const error = await response.json()
        setMessage({ type: "error", text: error.error || "Action failed" })
      }
    } catch (error) {
      console.error("Action error:", error)
      setMessage({ type: "error", text: "Network error" })
    } finally {
      setActionLoading(null)
    }
  }

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const pendingProducts = filteredProducts.filter((p) => p.status === "PENDING")
  const approvedProducts = filteredProducts.filter((p) => p.status === "APPROVED")
  const rejectedProducts = filteredProducts.filter((p) => p.status === "REJECTED")

  const stats = {
    totalProducts: products.length,
    pendingProducts: products.filter((p) => p.status === "PENDING").length,
    totalUsers: users.length,
    verifiedUsers: users.filter((u) => u.isVerified).length,
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <Package className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">MarketPlace Admin</span>
              </Link>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                <Shield className="h-3 w-3 mr-1" />
                Admin Panel
              </Badge>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                  <p className="text-2xl font-bold">{stats.totalProducts}</p>
                </div>
                <Package className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending Approval</p>
                  <p className="text-2xl font-bold text-amber-600">{stats.pendingProducts}</p>
                </div>
                <Clock className="h-8 w-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{stats.totalUsers}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Verified Users</p>
                  <p className="text-2xl font-bold text-green-600">{stats.verifiedUsers}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products by title, seller, or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {message && (
          <Alert className={`mb-6 ${message.type === "error" ? "border-destructive" : "border-primary"}`}>
            <AlertDescription className={message.type === "error" ? "text-destructive" : "text-primary"}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}

        {/* Product Management Tabs */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Pending ({pendingProducts.length})
            </TabsTrigger>
            <TabsTrigger value="approved" className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Approved ({approvedProducts.length})
            </TabsTrigger>
            <TabsTrigger value="rejected" className="flex items-center gap-2">
              <XCircle className="h-4 w-4" />
              Rejected ({rejectedProducts.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <ProductList
              products={pendingProducts}
              onAction={handleProductAction}
              actionLoading={actionLoading}
              showActions={true}
            />
          </TabsContent>

          <TabsContent value="approved">
            <ProductList
              products={approvedProducts}
              onAction={handleProductAction}
              actionLoading={actionLoading}
              showActions={false}
            />
          </TabsContent>

          <TabsContent value="rejected">
            <ProductList
              products={rejectedProducts}
              onAction={handleProductAction}
              actionLoading={actionLoading}
              showActions={false}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

interface ProductListProps {
  products: Product[]
  onAction: (productId: string, action: "APPROVED" | "REJECTED") => void
  actionLoading: string | null
  showActions: boolean
}

function ProductList({ products, onAction, actionLoading, showActions }: ProductListProps) {
  if (products.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No products found</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6">
      {products.map((product) => (
        <Card key={product.id}>
          <CardContent className="p-6">
            <div className="flex gap-6">
              {/* Product Image */}
              <div className="flex-shrink-0">
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.title}
                  className="w-24 h-24 object-cover rounded-lg border"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{product.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                  </div>
                  <Badge
                    variant={
                      product.status === "APPROVED"
                        ? "default"
                        : product.status === "REJECTED"
                          ? "destructive"
                          : "secondary"
                    }
                  >
                    {product.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>PKR {product.price.toLocaleString()}</span>
                  <span>•</span>
                  <span>{product.condition}</span>
                  <span>•</span>
                  <span>{product.category.name}</span>
                  <span>•</span>
                  <span>{product.productType.name}</span>
                  {product.isBranded && product.brand && (
                    <>
                      <span>•</span>
                      <span className="font-medium">{product.brand}</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">Seller:</span>
                  <span className="font-medium">{product.user.name}</span>
                  <span className="text-muted-foreground">({product.user.email})</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{new Date(product.createdAt).toLocaleDateString()}</span>
                </div>

                {showActions && (
                  <div className="flex items-center gap-3 pt-2">
                    <Button
                      size="sm"
                      onClick={() => onAction(product.id, "APPROVED")}
                      disabled={actionLoading === product.id}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {actionLoading === product.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle className="h-4 w-4" />
                      )}
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onAction(product.id, "REJECTED")}
                      disabled={actionLoading === product.id}
                    >
                      {actionLoading === product.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const note = window.prompt("Enter feedback for the author") || undefined
                        if (note) onAction(product.id, "NEEDS_CHANGES", note)
                      }}
                    >
                      Request changes
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
