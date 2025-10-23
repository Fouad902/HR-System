import { CreateDepartmentDto } from './create-department.dto';
import { PartialType } from '@nestjs/mapped-types';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export class UpdateDepartmentDto extends PartialType(CreateDepartmentDto) {}
