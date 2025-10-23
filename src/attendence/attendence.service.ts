import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './attendance.entity';
import { CreateAttendanceDto } from './DTO/create-attendance.dto';
import { UpdateAttendanceDto } from './DTO/update-attendance.dto';
import { Employee } from '../employees/employee.entity';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private attendanceRepository: Repository<Attendance>,
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
  ) {}

  async create(createDto: CreateAttendanceDto): Promise<Attendance> {
    const employee = await this.employeeRepository.findOne({
      where: { id: createDto.employeeId },
    });
    if (!employee) throw new NotFoundException('Employee not found');

    const attendance = this.attendanceRepository.create({
      employee,
      date: createDto.date,
      status: createDto.status,
    });
    return this.attendanceRepository.save(attendance);
  }

  findAll(): Promise<Attendance[]> {
    return this.attendanceRepository.find({ relations: ['employee'] });
  }

  async findOne(id: number): Promise<Attendance> {
    const attendance = await this.attendanceRepository.findOne({
      where: { id },
      relations: ['employee'],
    });
    if (!attendance) throw new NotFoundException('Attendance not found');
    return attendance;
  }

  async update(
    id: number,
    updateDto: UpdateAttendanceDto,
  ): Promise<Attendance> {
    const attendance = await this.findOne(id);
    Object.assign(attendance, updateDto);
    return this.attendanceRepository.save(attendance);
  }

  async remove(id: number): Promise<string> {
    const attendance = await this.findOne(id);
    await this.attendanceRepository.remove(attendance);
    return `Attendance record #${id} deleted successfully`;
  }
}
