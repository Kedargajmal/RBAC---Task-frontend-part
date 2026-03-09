import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../auth/authService";
import type { RegisterRequest } from "../models/authTypes";

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterRequest>();

  const onSubmit = async (data: RegisterRequest) => {
    try {
      await registerUser(data);
      alert("Registration successful");
      navigate("/");
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black p-6 font-light">
      <div className="mb-12 text-center w-full max-w-sm">
        <h1 className="text-white text-3xl tracking-widest uppercase mb-4">
          Workspace
        </h1>
        <p className="text-gray-500 text-sm tracking-widest uppercase">Enrollment</p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm"
      >

        <div className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Name"
              className="w-full py-4 bg-transparent text-white border-b border-gray-800 focus:outline-none focus:border-white transition-colors placeholder-gray-600 rounded-none text-lg"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-2 uppercase tracking-widest">{errors.name.message}</p>
            )}
          </div>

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

          <select
            className="w-full py-4 bg-black text-gray-400 border-b border-gray-800 focus:outline-none focus:border-white transition-colors rounded-none text-lg appearance-none uppercase tracking-widest text-sm"
            {...register("role", { required: true })}
          >
            <option value="USER">Standard User</option>
            <option value="ADMIN">Administrator</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-white hover:bg-gray-200 text-black py-4 mt-12 font-medium tracking-widest uppercase text-sm transition-colors"
        >
          {isSubmitting ? "Processing..." : "Submit"}
        </button>

        <p className="text-center mt-8 text-gray-500 text-xs tracking-widest uppercase">
          Have an account? <Link to="/" className="text-white hover:text-gray-300 transition-colors ml-2">Sign in</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;