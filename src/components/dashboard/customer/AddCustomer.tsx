/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddCustomerMutation } from "@/redux/service/customer/customerApi";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AddCustomerForm({ open, onClose }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [ndaAccepted, setNdaAccepted] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyRegNumber, setCompanyRegNumber] = useState("");
  const [vatNumber, setVatNumber] = useState("");
  const [eoriNumber, setEoriNumber] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");

  const [addCustomer, { isLoading }] = useAddCustomerMutation();

  const handleCreateAccount = async () => {
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    const payload = {
      username,
      email,
      description,
      contactNo,
      password,
      customer: {
        location,
        address,
        companyName,
        companyRegistionNumber: companyRegNumber,
        vatNumber,
        eoriNumber,
        companyEmail,
      },
    };

    try {
      const response = await addCustomer(payload).unwrap();
      toast.success(response?.message || "Customer added successfully!");
      onClose();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create customer!");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-gray-900 font-roboto">
            Add Customer
          </DialogTitle>
          <DialogDescription className="font-roboto">
            Fill in company and personal details to create a new customer.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 font-roboto">
          {/* Left Side */}
          <div>
            <Label>Company Name</Label>
            <Input
              placeholder="Company name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
            <Label>Company Email</Label>
            <Input
              placeholder="Company email"
              value={companyEmail}
              onChange={(e) => setCompanyEmail(e.target.value)}
            />
            <Label>Company Number</Label>
            <Input
              placeholder="Company registration number"
              value={companyRegNumber}
              onChange={(e) => setCompanyRegNumber(e.target.value)}
            />
            <Label>Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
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
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <Label>Full Name</Label>
            <Input
              placeholder="Full name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Label>Email</Label>
            <Input
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Label>Phone</Label>
            <Input
              placeholder="Phone number"
              value={contactNo}
              onChange={(e) => setContactNo(e.target.value)}
            />
            <Label>Description</Label>
            <Input
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Label>Location</Label>
            <Input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <Label>Address</Label>
            <Input
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <Label>VAT Number</Label>
            <Input
              placeholder="VAT Number"
              value={vatNumber}
              onChange={(e) => setVatNumber(e.target.value)}
            />
            <Label>EORI Number</Label>
            <Input
              placeholder="EORI Number"
              value={eoriNumber}
              onChange={(e) => setEoriNumber(e.target.value)}
            />
          </div>
        </div>

        {/* Checkboxes */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={termsAccepted}
              onCheckedChange={(v) => setTermsAccepted(v === true)}
            />
            <Label htmlFor="terms">
              I have read and agree to the Terms & Conditions
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="nda"
              checked={ndaAccepted}
              onCheckedChange={(v) => setNdaAccepted(v === true)}
            />
            <Label htmlFor="nda">
              I acknowledge and agree to the Non-Disclosure Agreement (NDA)
            </Label>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6">
          <Button
            disabled={!termsAccepted || !ndaAccepted || isLoading}
            className="w-full"
            onClick={handleCreateAccount}
          >
            {isLoading ? "Creating..." : "Create Account"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
