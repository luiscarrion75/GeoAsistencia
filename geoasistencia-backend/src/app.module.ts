import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { FirebaseModule } from './firebase/firebase.module';
import { UsersModule } from './users/users.module';
import { SedesModule } from './sedes/sedes.module';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [FirebaseModule, UsersModule, SedesModule, AttendanceModule],
  controllers: [],
  providers: [AppService],
})
export class AppModule { }
