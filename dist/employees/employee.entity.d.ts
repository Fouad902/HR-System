import { Department } from '../departments/department.entity';
import { Attendance } from 'src/attendence/attendance.entity';
export declare class Employee {
    id: number;
    name: string;
    age: number;
    salary: number;
    department: Department;
    attendances: Attendance[];
}
