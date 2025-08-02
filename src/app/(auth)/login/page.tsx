/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm } from "react-hook-form";
import { Input, Button } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import image1 from "@/assets/logo/MM Engineering Services logo EDIT 2.png";
import { useLoginUserMutation } from "@/redux/service/auth/authApi";

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginFormData>();

  const router = useRouter();
  const [loginUser, { isLoading }] = useLoginUserMutation();

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await loginUser(data).unwrap();

      // ✅ Show success toast
      toast.success(response?.message || "Login successful!");

      // ✅ Save token if provided
      if (response?.token) {
        localStorage.setItem("token", response.token);
      }

      // ✅ Navigate to home page
      router.push("/");
    } catch (error: any) {
      toast.error(error?.data?.message || "Login failed!");
    }
  };

  return (
    <div className="bg-[#f8f8f8] relative overflow-hidden font-roboto">
      {/* Diagonal Footer */}
      <div
        className="absolute bottom-0 w-full h-80 bg-[#1D232A] z-0"
        style={{
          clipPath: "polygon(0 100%, 100% 40%, 100% 100%)",
        }}
      ></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Title and Logo */}
        <div className="mb-4 text-center">
          <h1 className="text-3xl font-bold text-[#001F5B] mb-4 font-roboto">
            MMCONNECT
          </h1>
          <Image src={image1} alt="Company Logo" width={160} height={60} />
        </div>

        {/* Login Box */}
        <div className="bg-[#1D232A] rounded-md shadow-xl p-8 w-full max-w-md font-roboto">
          <h2 className="text-white text-3xl font-semibold text-center mb-8">
            Login
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email
              </label>
              <Input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                placeholder="Enter your mail"
                size="large"
                className="w-full"
                style={{
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
                onChange={(e) => setValue("email", e.target.value)}
              />
              {errors.email && (
                <span className="text-yellow-400 text-xs mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <Input.Password
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                placeholder="••••••••••••••••••"
                size="large"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
                className="w-full"
                style={{
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
                onChange={(e) => setValue("password", e.target.value)}
              />
              {errors.password && (
                <span className="text-yellow-400 text-xs mt-1">
                  {errors.password.message}
                </span>
              )}

              {/* Forgot Password */}
              <div className="text-right mt-2">
                <a
                  href="forgotPassword"
                  className="text-yellow-400 text-sm hover:underline"
                >
                  Forget Password?
                </a>
              </div>
            </div>

            {/* Login Button */}
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={isLoading}
              className="w-full mt-4"
              style={{
                backgroundColor: "#FFD02C",
                borderColor: "#FFD02C",
                color: "#000",
                borderRadius: "6px",
                height: "48px",
                fontSize: "16px",
                fontWeight: "600",
                fontFamily: "Roboto",
              }}
            >
              Login Now
            </Button>
          </form>

          {/* Register */}
          <div className="flex flex-row text-center mt-8 text-sm text-white gap-1">
            <span>Didn’t have any account?</span>
            <a href="/signup" className="text-yellow-400 hover:underline">
              Register Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
