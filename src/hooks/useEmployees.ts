import { useEffect, useState } from "react";
import { fetchEmployees } from "../api/employeeService";
import type { Employee } from "../models/employeeTypes";

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const loadEmployees = async () => {
    try {
      setIsLoading(true);
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return { employees, isLoading, isError, reload: loadEmployees };
};