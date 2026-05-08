import { z } from 'zod';

export const employeeSchema = z.object({
  emp_no: z.string().transform(Number),
  first_name: z.string().min(1, 'Required'),
  last_name: z.string().min(1, 'Required'),
  gender: z.enum(['M', 'F'], { message: 'Must be M or F' }),
  birth_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
  hire_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
});

export const departmentSchema = z.object({
  dept_no: z.string().min(1, 'Required'),
  dept_name: z.string().min(1, 'Required'),
});

export const salarySchema = z.object({
  emp_no: z.string().transform(Number),
  salary: z.string().transform(Number),
  from_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
  to_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
});

export const titleSchema = z.object({
  emp_no: z.string().transform(Number),
  title: z.string().min(1, 'Required'),
  from_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
  to_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
});

export const deptEmpSchema = z.object({
  emp_no: z.string().transform(Number),
  dept_no: z.string().min(1, 'Required'),
  from_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
  to_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
});

export const deptManagerSchema = z.object({
  emp_no: z.string().transform(Number),
  dept_no: z.string().min(1, 'Required'),
  from_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
  to_date: z.string().refine(d => !isNaN(Date.parse(d)), 'Invalid date'),
});

export const schemas: Record<string, z.ZodObject<any>> = {
  employees: employeeSchema,
  departments: departmentSchema,
  salaries: salarySchema,
  titles: titleSchema,
  dept_emp: deptEmpSchema,
  dept_manager: deptManagerSchema,
};
