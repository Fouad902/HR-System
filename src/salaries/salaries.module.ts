import { Module } from '@nestjs/common';
import { SalaryService } from './salaries.service';
import { SalaryController } from './salaries.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Salary } from './salary.entity';
import { Employee } from 'src/employees/employee.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Salary, Employee])],
  providers: [SalaryService],
  controllers: [SalaryController],
})
export class SalariesModule {}
