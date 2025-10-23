import { AttendanceService } from './attendence.service';
import { CreateAttendanceDto } from './DTO/create-attendance.dto';
import { UpdateAttendanceDto } from './DTO/update-attendance.dto';
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    create(createDto: CreateAttendanceDto): Promise<import("./attendance.entity").Attendance>;
    findAll(): Promise<import("./attendance.entity").Attendance[]>;
    findOne(id: number): Promise<import("./attendance.entity").Attendance>;
    update(id: number, updateDto: UpdateAttendanceDto): Promise<import("./attendance.entity").Attendance>;
    remove(id: number): Promise<string>;
}
