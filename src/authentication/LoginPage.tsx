import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../auth/authService";
import type { LoginRequest } from "../models/authTypes";
import Cookies from "js-cookie";

const Login = () => {
  const navigate = useNavigate();

const {
  register,
  handleSubmit,
  formState: { errors, isSubmitting },
} = useForm<LoginRequest>();

  const onSubmit = async (data: LoginRequest) => {
    try 
    {
      const response = await loginUser(data);

      // localStorage.setItem("token", response.token);
      // localStorage.setItem("role", response.role);

      Cookies.set("token", response.token, { expires: 1 });
      Cookies.set("role", response.role, { expires: 1 });

      if (response.role === "ADMIN") 
      {
        navigate("/admin");
      }
      else 
      {
        navigate("/employees");
      }
    } 
    catch 
    {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black p-6 font-light">
      <div className="mb-12 text-center w-full max-w-sm">
        <h1 className="text-white text-2xl tracking-widest uppercase mb-4">
          Welcome to our service
        </h1>
        <p className="text-gray-500 text-sm tracking-widest uppercase">Login to your account</p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm"
      >

        <div className="space-y-6">
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full py-4 bg-transparent text-white border-b border-gray-800 focus:outline-none focus:border-white transition-colors placeholder-gray-600 rounded-none text-lg"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-2 uppercase tracking-widest">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full py-4 bg-transparent text-white border-b border-gray-800 focus:outline-none focus:border-white transition-colors placeholder-gray-600 rounded-none text-lg"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-2 uppercase tracking-widest">{errors.password.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-white hover:bg-gray-200 text-black py-4 mt-12 font-medium tracking-widest uppercase text-sm transition-colors"
        >
          {isSubmitting ? "Authenticating..." : "Continue"}
        </button>

        <p className="text-center mt-8 text-gray-500 text-xs tracking-widest uppercase">
          No account? 
          <Link to="/register" 
          className="text-white hover:text-gray-300 transition-colors ml-2">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;