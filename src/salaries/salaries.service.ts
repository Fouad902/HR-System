import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Salary } from './salary.entity';
import { Employee } from '../employees/employee.entity';
import { CreateSalaryDto } from './DTO/create-salary.dto';

@Injectable()
export class SalaryService {
  constructor(
    @InjectRepository(Salary)
    private salaryRepository: Repository<Salary>,
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
  ) {}

  async create(createSalaryDto: CreateSalaryDto): Promise<Salary | null> {
    const employee = await this.employeeRepository.findOne({
      where: { id: createSalaryDto.employeeId },
    });
    if (!employee) throw new Error('Employee not found');

    const salary = this.salaryRepository.create({
      month: createSalaryDto.month,
      totalSalary: createSalaryDto.totalSalary,
      employee,
    });

    return this.salaryRepository.save(salary);
  }

  async findAll(): Promise<Salary[]> {
    return this.salaryRepository.find({ relations: ['employee'] });
  }

  async findOne(id: number): Promise<Salary | null> {
    return this.salaryRepository.findOne({
      where: { id },
      relations: ['employee'],
    });
  }

  async remove(id: number): Promise<void> {
    const salary = await this.salaryRepository.findOne({ where: { id } });
    if (!salary) {
      throw new Error(`Salary not found with ID: ${id}`);
    }
    await this.salaryRepository.remove(salary);
  }
}
