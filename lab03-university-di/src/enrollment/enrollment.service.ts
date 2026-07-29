import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { CourseService } from '../course/course.service';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class EnrollmentService {
  constructor(
    private courseService: CourseService,
    @Inject(forwardRef(() => NotificationService))
    private notificationService: NotificationService,
  ) {}

  enroll(student: string, courseId: string) {
    const course = this.courseService.getCourse(courseId);
    const note = this.notificationService.notify(student);
    return { message: 'Enrolled', student, course, note };
  }

  getAll() {
    return { message: 'All enrollments', data: [] };
  }
}