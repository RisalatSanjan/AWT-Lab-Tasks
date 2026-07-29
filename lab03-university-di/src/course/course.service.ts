import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseService {
  getCourse(id: string) {
    return { id, name: 'NestJS Course' };
  }
}