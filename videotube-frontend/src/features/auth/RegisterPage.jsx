import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { Button, Input } from "../../components/ui";
import PasswordInput from "../../components/ui/PasswordInput";
import { registerUser } from "./userApi";
import VideoTubeLogo from "../../components/VideoTubeLogo";

export default function RegisterPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      navigate("/login", { replace: true });
    } catch (error) {
      setError("root", {
        type: "server",
        message:
          error.response?.data?.message || "Registration failed. Please try again.",
      });
      console.error(error.message, error.response?.status, error.response?.data);
    }
  };

  return (
    <div className="flex w-full justify-center px-3 py-2">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1B1A27] p-5 sm:p-6">
        <div className="mb-3 text-center">
          <div className="mb-2 flex justify-center">
            <VideoTubeLogo size={44} textsize={30} />
          </div>
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
          <p className="mt-1 text-sm text-gray-400">Join VideoTube and start sharing videos.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
          <Input
            label="Full Name"
            autoComplete="name"
            placeholder="Enter your full name"
            error={errors.fullName?.message}
            {...register("fullName", { required: "Full name is required" })}
          />

          <Input
            label="Username"
            autoComplete="username"
            placeholder="Choose a username"
            error={errors.username?.message}
            {...register("username", {
              required: "Username is required",
              minLength: { value: 3, message: "Username must be at least 3 characters" },
              maxLength: { value: 20, message: "Username cannot exceed 20 characters" },
              pattern: {
                value: /^[a-z0-9_]+$/,
                message: "Use only lowercase letters, numbers and underscores",
              },
            })}
          />

          <Input
            label="Email Address"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            error={errors.email?.message}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
          />

          <PasswordInput
            label="Password"
            autoComplete="new-password"
            placeholder="Create a password"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
            })}
          />

          {errors.root && (
            <p className="text-sm text-[#E5484D]" role="alert">
              {errors.root.message}
            </p>
          )}

          <Button type="submit" variant="primary" isLoading={isSubmitting} className="mt-2 w-full">
            Create Account
          </Button>
        </form>

        <p className="mt-3 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-[#6D4AFF] transition-colors hover:text-[#8B75FF]">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}