import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesModule } from './employees/employees.module';
import { DepartmentsModule } from './departments/departments.module';
import { SalariesModule } from './salaries/salaries.module';
import { AttendancesModule } from './attendence/attendence.module';
import { Department } from './departments/department.entity';
import { Employee } from './employees/employee.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: 'DESKTOP-IKE54E2',
      port: 1433,
      username: 'node_hr',
      password: 'node_2003',
      database: 'MiniHRSystem',
      options: {
        trustServerCertificate: true,
      },
      entities: [Department, Employee],
      synchronize: false,
      autoLoadEntities: true,
    }),
    EmployeesModule,
    DepartmentsModule,
    SalariesModule,
    AttendancesModule, // ✅ موجود هنا بس
  ],
})
export class AppModule {}
