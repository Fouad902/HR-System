import { DepartmentsService } from './departments.service';
import { CreateDepartmentDto } from './DTO/create-department.dto';
import { UpdateDepartmentDto } from './DTO/update-department.dto';
export declare class DepartmentController {
    private readonly departmentService;
    constructor(departmentService: DepartmentsService);
    create(createDepartmentDto: CreateDepartmentDto): Promise<import("./department.entity").Department>;
    findAll(): Promise<import("./department.entity").Department[]>;
    findOne(id: number): Promise<import("./department.entity").Department>;
    update(id: number, updateDepartmentDto: UpdateDepartmentDto): Promise<import("./department.entity").Department>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
