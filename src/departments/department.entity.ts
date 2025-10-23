import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Employee } from '../employees/employee.entity';

@Entity('Departments') // اسم الجدول في قاعدة البيانات
export class Department {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'nvarchar', length: 100 })
  name: string;

  @Column({ type: 'nvarchar', length: 255, nullable: true })
  description: string;

  // علاقة OneToMany مع Employees
  @OneToMany(() => Employee, (employee) => employee.department)
  employees: Employee[];
}
