"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, XCircle, Shield, FileText, Camera } from "lucide-react"

interface VerificationCenterProps {
  userId: string
  isVerified: boolean
}

export function VerificationCenter({ userId, isVerified }: VerificationCenterProps) {
  const [formData, setFormData] = useState({
    cnicNumber: "",
    cnicImages: [] as string[],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    // Validate CNIC number format
    const cnicRegex = /^\d{5}-\d{7}-\d{1}$/
    if (!cnicRegex.test(formData.cnicNumber)) {
      setMessage({ type: "error", text: "Please enter a valid CNIC number (format: 12345-1234567-1)" })
      setIsLoading(false)
      return
    }

    // Validate images
    if (formData.cnicImages.length < 2) {
      setMessage({ type: "error", text: "Please upload both front and back images of your CNIC" })
      setIsLoading(false)
      return
    }

    // Simulate verification submission
    setTimeout(() => {
      setMessage({
        type: "success",
        text: "Verification documents submitted successfully! We'll review them within 24-48 hours.",
      })
      // Reset form
      setFormData({ cnicNumber: "", cnicImages: [] })
      setIsLoading(false)
    }, 1000)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length > 0) {
      // In a real app, you would upload to cloud storage
      const mockUrls = files.map((file) => URL.createObjectURL(file))
      setFormData((prev) => ({
        ...prev,
        cnicImages: [...prev.cnicImages, ...mockUrls].slice(0, 2), // Max 2 images
      }))
    }
  }

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      cnicImages: prev.cnicImages.filter((_, i) => i !== index),
    }))
  }

  if (isVerified) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Verification Center</h1>
          <Badge className="bg-primary/10 text-primary">
            <CheckCircle className="h-4 w-4 mr-2" />
            Verified
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-primary">Account Verified</CardTitle>
                <CardDescription>Your account has been successfully verified</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Identity verification completed</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Verified seller badge enabled</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Access to premium features unlocked</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Verification Center</h1>
        <Badge variant="secondary">
          <Clock className="h-4 w-4 mr-2" />
          Unverified
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Identity Verification</CardTitle>
          <CardDescription>Submit your CNIC details to get verified and unlock premium features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Benefits */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Verification Benefits
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Verified seller badge</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Higher search ranking</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Increased buyer trust</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Priority customer support</span>
                </div>
              </div>
            </div>

            {/* Verification Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="cnicNumber">CNIC Number</Label>
                <Input
                  id="cnicNumber"
                  type="text"
                  placeholder="12345-1234567-1"
                  value={formData.cnicNumber}
                  onChange={(e) => setFormData((prev) => ({ ...prev, cnicNumber: e.target.value }))}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Enter your 13-digit CNIC number with dashes (e.g., 12345-1234567-1)
                </p>
              </div>

              <div className="space-y-4">
                <Label>CNIC Images</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Front Image */}
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">Front Side</Label>
                    {formData.cnicImages[0] ? (
                      <div className="relative">
                        <img
                          src={formData.cnicImages[0] || "/placeholder.svg"}
                          alt="CNIC Front"
                          className="w-full h-32 object-cover rounded-lg border"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => removeImage(0)}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <Label htmlFor="cnicFront" className="cursor-pointer">
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                          <Camera className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">Upload front side</p>
                        </div>
                        <Input
                          id="cnicFront"
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </Label>
                    )}
                  </div>

                  {/* Back Image */}
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">Back Side</Label>
                    {formData.cnicImages[1] ? (
                      <div className="relative">
                        <img
                          src={formData.cnicImages[1] || "/placeholder.svg"}
                          alt="CNIC Back"
                          className="w-full h-32 object-cover rounded-lg border"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => removeImage(1)}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <Label htmlFor="cnicBack" className="cursor-pointer">
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                          <Camera className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">Upload back side</p>
                        </div>
                        <Input
                          id="cnicBack"
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </Label>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Upload clear, high-quality images of both sides of your CNIC. Make sure all text is readable.
                </p>
              </div>

              {message && (
                <Alert className={message.type === "error" ? "border-destructive" : "border-primary"}>
                  <AlertDescription className={message.type === "error" ? "text-destructive" : "text-primary"}>
                    {message.text}
                  </AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Submitting Verification...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" />
                    Submit for Verification
                  </>
                )}
              </Button>
            </form>

            <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg">
              <strong>Privacy Notice:</strong> Your CNIC information is encrypted and stored securely. We only use this
              information for identity verification purposes and will never share it with third parties.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
