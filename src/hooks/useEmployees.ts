import { useQuery } from "@tanstack/react-query";
import { fetchEmployees } from "../api/employeeService";
import type { Employee } from "../models/employeeTypes";

export const useEmployees = () => {
  return useQuery<Employee[]>({
    queryKey: ["employees"],
    queryFn: fetchEmployees,
  });
};