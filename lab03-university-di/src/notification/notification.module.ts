import { Module, forwardRef } from '@nestjs/common';
import { EnrollmentModule } from '../enrollment/enrollment.module';
import { NotificationService } from './notification.service';

@Module({
  imports: [forwardRef(() => EnrollmentModule)],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class NotificationModule {}