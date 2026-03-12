import api from "./axios";
import type { Employee, EmployeeRequest } from "../models/employeeTypes";

export const fetchEmployees = async (): Promise<Employee[]> => {
  try {
    const response = await api.get("/employees");
    return response.data;
  }
  catch (error) {
    console.error("Error fetching employees:", error);
    throw error;
  }
};

export const createEmployee = async (data: EmployeeRequest) => {
  try {
    const response = await api.post("/employees", data);
    return response.data;
  }
  catch (error) {
    console.error("Error creating employee:", error);
    throw error;
  }
};

export const updateEmployee = async ({ id, data, }: { id: number; data: EmployeeRequest; }) => {
  try {
    const response = await api.put(`/employees/${id}`, data);
    return response.data;
  }
  catch (error) {
    console.error("Error updating employee:", error);
    throw error;
  }
};

export const deleteEmployee = async (id: number) => {
  try {
    const response = await api.delete(`/employees/${id}`);
    return response.data;
  }
  catch (error) {
    console.error("Error deleting employee:", error);
    throw error;
  }
};