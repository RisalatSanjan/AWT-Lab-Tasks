import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseService {
  getAll() {
    return 'Get all courses';
  }

  getOne(id: string) {
    return `Get course ${id}`;
  }

  create() {
    return 'Course created';
  }

  update(id: string) {
    return `Course ${id} updated`;
  }

  remove(id: string) {
    return `Course ${id} deleted`;
  }
}