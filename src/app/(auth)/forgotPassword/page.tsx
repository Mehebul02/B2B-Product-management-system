/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm, Controller } from "react-hook-form";
import { Input, Button } from "antd";
import Image from "next/image";
import { toast } from "sonner";
import { useForgatPasswordMutation } from "@/redux/service/auth/authApi";
import image1 from "@/assets/logo/MM Engineering Services logo EDIT 2.png";

interface ForgotPasswordFormData {
  email: string;
}

export default function ForgotPasswordForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    defaultValues: {
      email: "",
    },
  });

  const [forgatPassword, { isLoading }] = useForgatPasswordMutation();

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      const response = await forgatPassword(data).unwrap();
      toast.success(response?.message || "Reset link sent successfully!");
      console.log("Forgot Password response:", response);

      // ✅ Optional: Redirect user manually (instead of backend redirect)
      // router.push("/"); 
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to send reset link!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Header */}
        <div className="mb-4 text-center">
          <h1 className="text-3xl font-bold text-[#001F5B] mb-4 font-roboto">
            MMCONNECT
          </h1>
          <Image src={image1} alt="Company Logo" width={160} height={60} />
        </div>

        {/* Forgot Password Card */}
        <div className="bg-gray-800 rounded-lg p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-6 font-roboto">
            <h2 className="text-2xl font-semibold text-white mb-2">
              Forgot Password
            </h2>
            <p className="text-gray-400 text-sm">
              Enter your email to receive a password reset link
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault(); // ✅ Prevents any default redirect behavior
              handleSubmit(onSubmit)();
            }}
            className="space-y-6"
          >
            {/* Email Field */}
            <div className="font-roboto">
              <label className="block text-white text-sm font-medium mb-2">
                Email Address
              </label>
              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter your email"
                    size="large"
                    className="w-full"
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                    }}
                  />
                )}
              />
              {errors.email && (
                <span className="text-red-400 text-xs mt-1 block">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isLoading}
                block
                className="h-12 text-base font-semibold rounded-lg"
                style={{
                  backgroundColor: "#fbbf24",
                  borderColor: "#fbbf24",
                  color: "#1f2937",
                  fontFamily: "Roboto",
                }}
              >
                Send Reset Link
              </Button>
            </div>
          </form>
        </div>

        {/* Diagonal Footer */}
        <div
          className="absolute bottom-0 w-full h-80 bg-[#1D232A] z-0"
          style={{
            clipPath: "polygon(0 100%, 100% 40%, 100% 100%)",
          }}
        ></div>
      </div>
    </div>
  );
}
