import { useEmployees } from "../hooks/useEmployees";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEmployee, deleteEmployee, updateEmployee } from "../api/employeeService";
import { useForm } from "react-hook-form";
import { useState } from "react";
import type { EmployeeRequest, Employee } from "../models/employeeTypes";
import Header from "../components/Navbar";
import Cookies from "js-cookie";

const AdminDashboard = () => {
  const queryClient = useQueryClient();
  const { data: employees } = useEmployees();

  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const { register, handleSubmit, reset } = useForm<EmployeeRequest>({
    defaultValues: {
      name: "",
      salary: 0,
      department: "",
    },
  });

  const clearForm = () => {
    setEditingEmployee(null);
    reset({
      name: "",
      salary: 0,
      department: "",
    });
  };

  const createMutation = useMutation({
    mutationFn: createEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      clearForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      clearForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  const onSubmit = (data: EmployeeRequest) => {
    if (editingEmployee !== null) 
    {
      updateMutation.mutate({ id: editingEmployee.id, data });
    } 
    else 
    {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    reset({
      name: employee.name,
      salary: employee.salary,
      department: employee.department,
    });
  };

  // const role = localStorage.getItem("role");
  const role = Cookies.get("role");


  return (
    <div className="min-h-screen bg-black text-gray-300 font-light">
      <Header />
      <div className="max-w-6xl mx-auto p-6 md:p-12">

        <div className="flex justify-between items-end border-b border-gray-800 pb-4 mb-12">
          <h1 className="text-white text-3xl font-normal tracking-tight">
            Admin Panel
          </h1>
          <span className="text-gray-200 text-sm tracking-widest uppercase">
            Role: <span className="text-green-600">{role}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          <div className="lg:col-span-4">
            <h2 className="text-xl font-medium mb-8 text-white tracking-wide">
              {editingEmployee ? "Update Employee" : "New Employee"}
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              <input
                placeholder="Name"
                className="w-full py-3 bg-transparent text-white border-b border-gray-800 focus:outline-none focus:border-white transition-colors placeholder-gray-600 rounded-none"
                {...register("name", { required: true })}
              />

              <input
                type="number"
                placeholder="Salary"
                className="w-full py-3 bg-transparent text-white border-b border-gray-800 focus:outline-none focus:border-white transition-colors placeholder-gray-600 rounded-none"
                {...register("salary", { required: true, valueAsNumber: true })}
              />

              <input
                placeholder="Department"
                className="w-full py-3 bg-transparent text-white border-b border-gray-800 focus:outline-none focus:border-white transition-colors placeholder-gray-600 rounded-none"
                {...register("department", { required: true })}
              />

              <div className="flex flex-col gap-3 pt-6">

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-gray-200 text-black py-3 px-6 font-medium tracking-wide transition-colors"
                >
                  {editingEmployee ? "Save" : "Add"}
                </button>

                {editingEmployee && (
                  <button
                    type="button"
                    onClick={clearForm}
                    className="w-full bg-transparent border border-gray-600 hover:border-white text-red-300 hover:text-white py-3 px-6 font-medium tracking-wide transition-colors"
                  >
                    Cancel
                  </button>
                )}

              </div>

            </form>
          </div>

          {employees && employees.length > 0 && (
            <div className="lg:col-span-8">
              <h2 className="text-xl font-medium mb-8 text-white tracking-wide">
                Directory
              </h2>

              <div className="space-y-6 md:hidden">
                {employees.map((employee) => (
                  <div
                    key={employee.id}
                    className="border-b border-gray-800 pb-6"
                  >
                    <h3 className="font-medium text-xl text-white tracking-wide">{employee.name}</h3>

                    <p className="text-gray-400 mt-2 font-mono">
                      ₹{employee.salary}
                    </p>
                    <p className="text-gray-500 text-sm mt-1 uppercase tracking-widest">
                      {employee.department}
                    </p>

                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={() => handleEdit(employee)}
                        className="text-white hover:text-gray-300 uppercase text-sm tracking-widest transition-colors"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteMutation.mutate(employee.id)}
                        className="text-gray-500 hover:text-white uppercase text-sm tracking-widest transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden md:block w-full">
                <table className="w-full text-left">
                  <thead className="text-gray-500 text-xs uppercase tracking-widest">
                    <tr>
                      <th className="pb-4 font-normal border-b border-gray-800 w-1/3">Name</th>
                      <th className="pb-4 font-normal border-b border-gray-800 w-1/4">Salary</th>
                      <th className="pb-4 font-normal border-b border-gray-800 w-1/4">Department</th>
                      <th className="pb-4 font-normal border-b border-gray-800 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="text-gray-300">
                    {employees.map((employee) => (
                      <tr key={employee.id} className="group transition-colors">
                        <td className="py-5 border-b border-gray-900 group-hover:border-gray-700 font-medium text-white">{employee.name}</td>
                        <td className="py-5 border-b border-gray-900 group-hover:border-gray-700 font-mono text-gray-400">₹{employee.salary}</td>
                        <td className="py-5 border-b border-gray-900 group-hover:border-gray-700 uppercase tracking-widest text-xs text-gray-500">
                          {employee.department}
                        </td>
                        <td className="py-5 border-b border-gray-900 group-hover:border-gray-700 text-right">
                          <div className="flex justify-end gap-6">
                            <button
                              onClick={() => handleEdit(employee)}
                              className="text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteMutation.mutate(employee.id)}
                              className="text-gray-600 hover:text-white text-xs uppercase tracking-widest transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;