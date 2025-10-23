import { Repository } from 'typeorm';
import { Attendance } from './attendance.entity';
import { CreateAttendanceDto } from './DTO/create-attendance.dto';
import { UpdateAttendanceDto } from './DTO/update-attendance.dto';
import { Employee } from '../employees/employee.entity';
export declare class AttendanceService {
    private attendanceRepository;
    private employeeRepository;
    constructor(attendanceRepository: Repository<Attendance>, employeeRepository: Repository<Employee>);
    create(createDto: CreateAttendanceDto): Promise<Attendance>;
    findAll(): Promise<Attendance[]>;
    findOne(id: number): Promise<Attendance>;
    update(id: number, updateDto: UpdateAttendanceDto): Promise<Attendance>;
    remove(id: number): Promise<string>;
}
