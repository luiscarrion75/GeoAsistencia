import { Module } from '@nestjs/common';
import { AttendanceController } from './attendance.controller';
import { AttendanceService } from './attendance.service';
import { FirebaseModule } from '../firebase/firebase.module';
import { UsersModule } from '../users/users.module';

@Module({
    imports: [FirebaseModule, UsersModule],
    controllers: [AttendanceController],
    providers: [AttendanceService],
})
export class AttendanceModule { }
