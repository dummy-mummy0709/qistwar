import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ShoppingBag, Shield, Star, Users, TrendingUp, CheckCircle } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    description: "Latest gadgets and tech",
    productCount: 1250,
    image: "/electronics-category.png",
  },
  {
    id: 2,
    name: "Fashion",
    slug: "fashion",
    description: "Trendy clothing and accessories",
    productCount: 890,
    image: "/fashion-category.png",
  },
  {
    id: 3,
    name: "Home & Garden",
    slug: "home-garden",
    description: "Everything for your home",
    productCount: 650,
    image: "/home-garden-category.png",
  },
  {
    id: 4,
    name: "Sports",
    slug: "sports",
    description: "Sports and fitness equipment",
    productCount: 420,
    image: "/sports-collage.png",
  },
]

const brands = [
  {
    id: 1,
    name: "TechPro",
    slug: "techpro",
    description: "Premium electronics brand",
    logo: "/abstract-tech-logo.png",
    isVerified: true,
    rating: 4.8,
    productCount: 156,
  },
  {
    id: 2,
    name: "StyleHub",
    slug: "stylehub",
    description: "Fashion forward clothing",
    logo: "/abstract-fashion-logo.png",
    isVerified: true,
    rating: 4.6,
    productCount: 89,
  },
  {
    id: 3,
    name: "HomeComfort",
    slug: "homecomfort",
    description: "Quality home essentials",
    logo: "/home-brand-logo.png",
    isVerified: true,
    rating: 4.7,
    productCount: 234,
  },
  {
    id: 4,
    name: "FitZone",
    slug: "fitzone",
    description: "Sports and fitness gear",
    logo: "/sports-brand-logo.png",
    isVerified: true,
    rating: 4.5,
    productCount: 67,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">MarketPlace</span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/browse" className="text-muted-foreground hover:text-foreground transition-colors">
                Browse
              </Link>
              <Link href="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
                Categories
              </Link>
              <Link href="/brands" className="text-muted-foreground hover:text-foreground transition-colors">
                Brands
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-8 lg:py-32 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">Trusted Marketplace</Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                  Discover Amazing Products from
                  <span className="text-primary"> Verified Sellers</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-lg">
                  Shop with confidence on Pakistan's most trusted marketplace. Find quality products, verified brands,
                  and amazing deals all in one place.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/browse">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Shopping
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    Become a Seller
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">10K+</div>
                  <div className="text-sm text-muted-foreground">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">500+</div>
                  <div className="text-sm text-muted-foreground">Verified Sellers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <img
                    src="/modern-smartphone.png"
                    alt="Featured Product"
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                  <h3 className="font-semibold text-sm">Latest Smartphone</h3>
                  <p className="text-primary font-bold">Rs. 89,999</p>
                </Card>
                <Card className="p-4 mt-8">
                  <img
                    src="/wireless-headphones.png"
                    alt="Featured Product"
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                  <h3 className="font-semibold text-sm">Wireless Headphones</h3>
                  <p className="text-primary font-bold">Rs. 15,999</p>
                </Card>
                <Card className="p-4 -mt-4">
                  <img
                    src="/designer-watch.png"
                    alt="Featured Product"
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                  <h3 className="font-semibold text-sm">Designer Watch</h3>
                  <p className="text-primary font-bold">Rs. 25,999</p>
                </Card>
                <Card className="p-4 mt-4">
                  <img
                    src="/stylish-handbag.png"
                    alt="Featured Product"
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                  <h3 className="font-semibold text-sm">Fashion Bag</h3>
                  <p className="text-primary font-bold">Rs. 8,999</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-4">Shop by Category</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Explore our wide range of categories and find exactly what you're looking for
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/browse?category=${category.slug}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20">
                  <CardContent className="p-6">
                    <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                      <img
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{category.productCount} products</span>
                      <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Verified Sellers</h3>
              <p className="text-muted-foreground">
                All sellers go through our strict verification process to ensure quality and trust
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Quality Products</h3>
              <p className="text-muted-foreground">
                Every product is reviewed and rated by our community to maintain high standards
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Community Driven</h3>
              <p className="text-muted-foreground">
                Join thousands of satisfied customers who trust our marketplace for their needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Brands Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-accent/10 text-accent border-accent/20">For Brands</Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-balance">
                  Grow Your Brand with
                  <span className="text-accent"> Verified Status</span>
                </h2>
                <p className="text-xl text-muted-foreground text-pretty">
                  Join our premium brand program and get access to exclusive features, verified badges, and priority
                  support to boost your sales.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Verified Badge</h4>
                    <p className="text-muted-foreground text-sm">
                      Get a verified badge that builds trust with customers
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Priority Listing</h4>
                    <p className="text-muted-foreground text-sm">Your products appear higher in search results</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Analytics Dashboard</h4>
                    <p className="text-muted-foreground text-sm">
                      Get detailed insights about your sales and customers
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Dedicated Support</h4>
                    <p className="text-muted-foreground text-sm">
                      Get priority customer support for your business needs
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                    Apply for Verification
                    <TrendingUp className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Learn More
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Featured Verified Brands</h3>
              <div className="grid grid-cols-2 gap-4">
                {brands
                  .filter((brand) => brand.isVerified)
                  .map((brand) => (
                    <Link key={brand.id} href={`/brand/${brand.slug}`}>
                      <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-center gap-3 mb-3">
                          <img
                            src={brand.logo || "/placeholder.svg"}
                            alt={brand.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-sm">{brand.name}</h4>
                              <Badge className="bg-primary/10 text-primary text-xs">Verified</Badge>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="h-3 w-3 fill-accent text-accent" />
                              <span className="text-xs text-muted-foreground">{brand.rating}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{brand.description}</p>
                        <p className="text-xs text-muted-foreground">{brand.productCount} products</p>
                      </Card>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">MarketPlace</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Pakistan's most trusted marketplace for quality products and verified sellers.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <div className="space-y-2 text-sm">
                <Link href="/browse" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Browse Products
                </Link>
                <Link
                  href="/categories"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Categories
                </Link>
                <Link href="/brands" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Brands
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Sell</h4>
              <div className="space-y-2 text-sm">
                <Link href="/signup" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Start Selling
                </Link>
                <Link href="/dashboard" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Seller Dashboard
                </Link>
                <Link
                  href="/verification"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Get Verified
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-sm">
                <Link href="/help" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Help Center
                </Link>
                <Link href="/contact" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Contact Us
                </Link>
                <Link href="/terms" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 MarketPlace. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
