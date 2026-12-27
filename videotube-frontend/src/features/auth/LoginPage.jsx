import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";

import { Button, Input } from "../../components/ui";
import PasswordInput from "../../components/ui/PasswordInput";
import { setCredentials } from "./authSlice";
import { loginUser } from "./userApi";
import VideoTubeLogo from "../../components/VideoTubeLogo";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await loginUser(data);
      dispatch(setCredentials(response.data.user));
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (error) {
      setError("root", {
        type: "server",
        message:
          error.response?.data?.message ||
          "Login failed. Please check your credentials.",
      });
    }
  };

  return (
    <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#1B1A27] shadow-2xl md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-[#171625] p-8 md:flex md:p-10">
        <VideoTubeLogo size={72} textsize={52} />

        <div className="my-8">
          <h2 className="text-4xl font-bold leading-tight text-white lg:text-5xl">
            Share your
            <span className="block text-[#6D4AFF]">World</span>
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-gray-400">
            Upload, subscribe, discuss. Your world of videos starts here.
          </p>
        </div>

        <p className="text-sm text-gray-500">© 2026 VideoTube. All rights reserved.</p>
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-10">
        <div className="mb-8">
          <div className="mb-6 md:hidden">
            <VideoTubeLogo size={52} textsize={32} />
          </div>
          <h2 className="text-3xl font-bold text-white">Welcome back</h2>
          <p className="mt-2 text-gray-400">Log in with email or username</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <Input
            label="Username or Email"
            type="text"
            autoComplete="username"
            placeholder="Enter your username or email"
            {...register("username", { required: "Username or email is required" })}
            error={errors.username?.message}
            className="bg-[#2A2840] border-white/10 text-white placeholder:text-gray-500 focus:border-[#6D4AFF]"
          />

          <PasswordInput
            label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            {...register("password", { required: "Password is required" })}
            error={errors.password?.message}
          />

          {errors.root && (
            <p className="text-sm text-[#E5484D]" role="alert">
              {errors.root.message}
            </p>
          )}

          <Button type="submit" variant="primary" isLoading={isSubmitting} className="mt-2 w-full py-3">
            Log in
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-400">
          New here?{" "}
          <Link to="/register" className="font-semibold text-[#FF4D8D] transition-colors hover:text-[#ff75a8]">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}