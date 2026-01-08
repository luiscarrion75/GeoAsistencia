import { Controller, Post, Get, Body, Param, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
export class AttendanceController {
    constructor(private readonly attendanceService: AttendanceService) { }

    @Post()
    create(@Body() body: { idUsuario: number; tipo: 'entrada' | 'salida'; latitud: number; longitud: number }) {
        return this.attendanceService.create(body);
    }

    @Get('history/:idUsuario')
    findAll(@Param('idUsuario') idUsuario: string) {
        return this.attendanceService.findAll(Number(idUsuario));
    }

    @Get('status/:idUsuario')
    getTodayStatus(@Param('idUsuario') idUsuario: string) {
        return this.attendanceService.getTodayStatus(Number(idUsuario));
    }

    @Get('stats')
    getDashboardStats() {
        return this.attendanceService.getDashboardStats();
    }

    @Get('today-statuses')
    getTodayStatusAll() {
        return this.attendanceService.getTodayStatusAll();
    }
}
