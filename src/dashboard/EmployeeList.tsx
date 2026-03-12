import { useEmployees } from "../hooks/useEmployees";
import Header from "../components/Navbar";
import Cookies from "js-cookie";

const Employees = () => {
  const { data: employees, isLoading, isError } = useEmployees();

  if (isLoading) 
  {
    return <p className="text-center mt-10">Loading employees...</p>;
  }

  if (isError) 
  {
    return <p className="text-center mt-10 text-red-500">Error loading employees</p>;
  }

  if (!employees?.length) 
  {
    return <p className="text-center mt-10 text-red-500">No employees found</p>
  }

  // const role = localStorage.getItem("role");
  const role = Cookies.get("role");


  return (
    <div className="min-h-screen bg-black text-gray-300 font-light">
      <Header />
      <div className="max-w-5xl mx-auto p-6 md:p-12">

        <div className="flex justify-between items-end border-b border-gray-800 pb-4 mb-8">
          <h1 className="text-white text-3xl font-normal tracking-tight">
            Employees
          </h1>
          <span className="text-gray-500 text-sm tracking-widest uppercase">
            Role: {role}
          </span>
        </div>

        <div className="flex flex-col">

          {employees?.map((employee) => (
            <div
              key={employee.id}
              className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-gray-900 hover:border-gray-700 transition-colors"
            >
              <div>
                <h2 className="text-xl font-medium text-white tracking-wide">
                  {employee.name}
                </h2>
                <p className="text-gray-500 text-sm mt-1 uppercase tracking-widest">
                  {employee.department}
                </p>
              </div>
              <div className="mt-4 sm:mt-0 text-gray-400 font-mono">
                ₹{employee.salary}
              </div>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Employees;