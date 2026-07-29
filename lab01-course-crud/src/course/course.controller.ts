import { Controller, Get, Post, Put, Delete, Param } from '@nestjs/common';
import { CourseService } from './course.service';

@Controller('course')
export class CourseController {
  constructor(private courseService: CourseService) {}

  @Get()
  getAll() {
    return this.courseService.getAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.courseService.getOne(id);
  }

  @Post()
  create() {
    return this.courseService.create();
  }

  @Put(':id')
  update(@Param('id') id: string) {
    return this.courseService.update(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.courseService.remove(id);
  }
}