"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ShoppingBag, UserIcon, Package, Shield, Plus, Settings, Bell, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { VerificationCenter } from "@/components/dashboard/verification-center"
import { MyListings } from "@/components/dashboard/my-listings"
import { AddProductForm } from "@/components/dashboard/add-product-form"
import { LogoutButton } from "@/components/logout-button"

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { getSession } = await import("next-auth/react")
        const session = await getSession()
        if (session?.user) {
          setCurrentUser({
            id: (session.user as any).id,
            name: session.user.name,
            email: session.user.email,
            isVerified: false,
            role: (session.user as any).isAdmin ? "ADMIN" : "USER",
          } as any)
        } else {
          router.push("/login")
        }
      } catch (error) {
        console.error("Failed to fetch session:", error)
        router.push("/login")
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!currentUser) {
    return null
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">MarketPlace</span>
              </Link>
              <nav className="hidden md:flex items-center gap-4">
                <Link href="/browse" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Browse
                </Link>
                <Link href="/dashboard" className="text-sm font-medium text-primary">
                  Dashboard
                </Link>
                {currentUser.role === "ADMIN" && (
                  <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Admin Panel
                  </Link>
                )}
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>
                    <UserIcon className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden sm:block">{currentUser.name}</span>
              </div>
              <LogoutButton variant="ghost" size="sm" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showAddProduct ? (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => setShowAddProduct(false)}>
                ← Back to Dashboard
              </Button>
              <h1 className="text-2xl font-bold">Add New Product</h1>
            </div>
            <AddProductForm
              onSuccess={() => {
                setShowAddProduct(false)
                setActiveTab("listings")
              }}
            />
          </div>
        ) : (
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback>
                        <UserIcon className="h-6 w-6" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{currentUser.name}</h3>
                      <div className="flex items-center gap-2">
                        {currentUser.isVerified ? (
                          <Badge className="bg-primary/10 text-primary text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">
                            <Clock className="h-3 w-3 mr-1" />
                            Unverified
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <nav className="space-y-2">
                    <Button
                      variant={activeTab === "overview" ? "secondary" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => setActiveTab("overview")}
                    >
                      <UserIcon className="h-4 w-4 mr-2" />
                      Overview
                    </Button>
                    <Button
                      variant={activeTab === "listings" ? "secondary" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => setActiveTab("listings")}
                    >
                      <Package className="h-4 w-4 mr-2" />
                      My Listings
                    </Button>
                    <Button
                      variant={activeTab === "verification" ? "secondary" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => setActiveTab("verification")}
                    >
                      <Shield className="h-4 w-4 mr-2" />
                      Verification
                    </Button>
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                {/* Overview Tab */}
                <TabsContent value="overview" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                    <Button onClick={() => setShowAddProduct(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Product
                    </Button>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">-</div>
                        <p className="text-xs text-muted-foreground">Loading...</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Approved Products</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">-</div>
                        <p className="text-xs text-muted-foreground">Live on marketplace</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Verification Status</CardTitle>
                        <Shield className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {currentUser.isVerified ? (
                            <span className="text-primary">Verified</span>
                          ) : (
                            <span className="text-muted-foreground">Pending</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {currentUser.isVerified ? "Account verified" : "Submit documents to verify"}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                      <CardDescription>Manage your account and listings</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Button
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent"
                        onClick={() => setShowAddProduct(true)}
                      >
                        <Plus className="h-5 w-5 text-primary" />
                        <div className="text-left">
                          <div className="font-medium">Add New Product</div>
                          <div className="text-sm text-muted-foreground">List a new item for sale</div>
                        </div>
                      </Button>

                      <Button
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent"
                        onClick={() => setActiveTab("verification")}
                      >
                        <Shield className="h-5 w-5 text-accent" />
                        <div className="text-left">
                          <div className="font-medium">Get Verified</div>
                          <div className="text-sm text-muted-foreground">Submit verification documents</div>
                        </div>
                      </Button>

                      <Button
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent"
                        onClick={() => setActiveTab("listings")}
                      >
                        <Package className="h-5 w-5 text-primary" />
                        <div className="text-left">
                          <div className="font-medium">Manage Listings</div>
                          <div className="text-sm text-muted-foreground">View and edit your products</div>
                        </div>
                      </Button>

                      <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent">
                        <Settings className="h-5 w-5 text-muted-foreground" />
                        <div className="text-left">
                          <div className="font-medium">Account Settings</div>
                          <div className="text-sm text-muted-foreground">Update your profile</div>
                        </div>
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* My Listings Tab */}
                <TabsContent value="listings">
                  <MyListings userId={currentUser.id} onAddProduct={() => setShowAddProduct(true)} />
                </TabsContent>

                {/* Verification Tab */}
                <TabsContent value="verification">
                  <VerificationCenter userId={currentUser.id} isVerified={currentUser.isVerified} />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
