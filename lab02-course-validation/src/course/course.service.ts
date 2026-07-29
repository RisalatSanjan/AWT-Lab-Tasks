import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
  create(dto: CreateCourseDto) {
    return { message: 'Course created', data: dto };
  }

  findAll() {
    return { message: 'All courses', data: [] };
  }

  findOne(id: string) {
    return { message: 'One course', id };
  }

  update(id: string, dto: UpdateCourseDto) {
    return { message: 'Course updated', id, data: dto };
  }

  remove(id: string) {
    return { message: 'Course deleted', id };
  }

  uploadFile(file: Express.Multer.File) {
    return { message: 'File uploaded', filename: file.originalname };
  }
}