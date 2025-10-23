import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { SalaryService } from './salaries.service';
import { CreateSalaryDto } from './DTO/create-salary.dto';

@Controller('salaries')
export class SalaryController {
  constructor(private readonly salaryService: SalaryService) {}

  @Post()
  create(@Body() createSalaryDto: CreateSalaryDto) {
    return this.salaryService.create(createSalaryDto);
  }

  @Get()
  findAll() {
    return this.salaryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.salaryService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.salaryService.remove(id);
  }
}
