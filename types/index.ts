export interface Employee {
  emp_no: number;
  birth_date: string;
  first_name: string;
  last_name: string;
  gender: string;
  hire_date: string;
}

export interface Department {
  dept_no: string;
  dept_name: string;
}

export interface Salary {
  emp_no: number;
  salary: number;
  from_date: string;
  to_date: string;
}

export interface Title {
  emp_no: number;
  title: string;
  from_date: string;
  to_date: string;
}

export interface DeptEmp {
  emp_no: number;
  dept_no: string;
  from_date: string;
  to_date: string;
}

export interface DeptManager {
  emp_no: number;
  dept_no: string;
  from_date: string;
  to_date: string;
}

export type EntityType = 'employees' | 'departments' | 'salaries' | 'titles' | 'dept_emp' | 'dept_manager';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
