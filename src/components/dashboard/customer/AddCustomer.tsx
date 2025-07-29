// components/AddCustomerForm.tsx
"use client"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

interface Props {
    open: boolean
    onClose: () => void
}

export default function AddCustomerForm({ open, onClose }: Props) {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [termsAccepted, setTermsAccepted] = useState(false)
    const [ndaAccepted, setNdaAccepted] = useState(false)

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-semibold text-gray-900 font-roboto">Add Customer</DialogTitle>
                    <DialogDescription className="font-roboto">
                        Fill in company and personal details to create a new customer.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 font-roboto">
                    {/* Left Side */}
                    <div >
                        <div className="mb-2">
                            <Label>Company Name</Label>
                            <Input placeholder="Company name" />
                        </div>
                        <div className="mb-2">
                            <Label>Company Email</Label>
                            <Input placeholder="Company email" />
                        </div>
                        <Label>Company Number</Label>
                        <Input placeholder="Company number" />
                        <Label>Password</Label>
                        <div className="relative">
                            <Input type={showPassword ? "text" : "password"} placeholder="Password" />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        <Label>Confirm Password</Label>
                        <div className="relative">
                            <Input type={showConfirmPassword ? "text" : "password"} placeholder="Confirm password" />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="">
                        <div className="mb-2">
                            <Label>Full Name</Label>
                            <Input placeholder="Full name" />
                        </div>
                        <div className="mb-2">
                            <Label >Email</Label>
                            <Input placeholder="Email address" />
                        </div>
                        <Label>Phone</Label>
                        <Input placeholder="Phone number" />
                        <Label>Legal Agreement</Label>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            By continuing, you accept our <strong>Terms & Conditions</strong> and <strong>NDA</strong>.
                        </p>
                    </div>
                </div>

                {/* Checkboxes */}
                <div className="mt-6 space-y-3">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="terms" checked={termsAccepted} onCheckedChange={(v) => setTermsAccepted(v === true)} />
                        <Label htmlFor="terms">I have read and agree to the Terms & Conditions with Link to T & Cs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="nda" checked={ndaAccepted} onCheckedChange={(v) => setNdaAccepted(v === true)} />
                        <Label htmlFor="nda">I acknowledge and agree to the Non-Disclosure Agreement (NDA) - Link to NDA</Label>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="mt-6">
                    <Button
                        disabled={!termsAccepted || !ndaAccepted}
                        className="w-full"
                        onClick={() => {
                            toast.success("Customer added successfully!");
                            onClose(); // close the modal after success
                        }}
                    >
                        Create Account
                    </Button>

                </div>
            </DialogContent>
        </Dialog>
    )
}
