import { Controller, Get, Post, Body } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';

@Controller('enrollment')
export class EnrollmentController {
  constructor(private enrollmentService: EnrollmentService) {}

  @Get()
  getAll() {
    return this.enrollmentService.getAll();
  }

  @Post()
  enroll(@Body() body: { student: string; courseId: string }) {
    return this.enrollmentService.enroll(body.student, body.courseId);
  }
}