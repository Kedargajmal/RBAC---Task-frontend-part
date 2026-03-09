import api from "./axios";
import type { Employee, EmployeeRequest } from "../models/employeeTypes";

export const fetchEmployees = async (): Promise<Employee[]> => {
  const response = await api.get("/employees");
  return response.data;
};

export const createEmployee = async (data: EmployeeRequest) => {
  const response = await api.post("/employees", data);
  return response.data;
};

export const updateEmployee = async ({
  id,
  data,
}: {
  id: number;
  data: EmployeeRequest;
}) => {
  const response = await api.put(`/employees/${id}`, data);
  return response.data;
};

export const deleteEmployee = async (id: number) => {
  const response = await api.delete(`/employees/${id}`);
  return response.data;
};