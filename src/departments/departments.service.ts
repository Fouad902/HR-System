import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Department } from './department.entity';
import { CreateDepartmentDto } from './DTO/create-department.dto';
import { UpdateDepartmentDto } from './DTO/update-department.dto';

@Injectable()
export class DepartmentsService {
  constructor(
    @InjectRepository(Department)
    private departmentRepository: Repository<Department>,
  ) {}

  // 🟢 1. إنشاء قسم جديد
  async create(createDepartmentDto: CreateDepartmentDto): Promise<Department> {
    const department = this.departmentRepository.create(createDepartmentDto);
    return this.departmentRepository.save(department);
  }

  // 🔵 2. عرض جميع الأقسام
  async findAll(): Promise<Department[]> {
    return this.departmentRepository.find();
  }

  // 🟠 3. عرض قسم واحد حسب الـ id
  async findOne(id: number): Promise<Department> {
    const department = await this.departmentRepository.findOne({
      where: { id },
    });
    if (!department) {
      throw new NotFoundException(`Department with ID ${id} not found`);
    }
    return department;
  }

  // 🟣 4. تحديث قسم موجود
  async update(
    id: number,
    updateDepartmentDto: UpdateDepartmentDto,
  ): Promise<Department> {
    const department = await this.findOne(id);
    Object.assign(department, updateDepartmentDto);
    return this.departmentRepository.save(department);
  }

  // 🔴 5. حذف قسم
  async remove(id: number): Promise<{ message: string }> {
    const department = await this.findOne(id);
    if (!department) {
      return { message: `Department with ID ${id} not found.` };
    }
    await this.departmentRepository.remove(department);
    return {
      message: `Department with ID ${id} has been deleted successfully.`,
    };
  }
}
