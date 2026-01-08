import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { SedesService } from './sedes.service';
import { CreateSedeDto } from './dto/create-sede.dto';
import { UpdateSedeDto } from './dto/update-sede.dto';

@Controller('sedes')
export class SedesController {
  constructor(private readonly sedesService: SedesService) {}

  /**
   * CREATE
   * Crear nueva sede
   */
  @Post()
  create(@Body() dto: CreateSedeDto) {
    return this.sedesService.create(dto);
  }

  /**
   * READ - LISTADO
   */
  @Get()
  findAll() {
    return this.sedesService.findAll();
  }

  /**
   * READ - DETALLE
   * Usa idSede (número entero)
   */
  @Get(':idSede')
  findOne(@Param('idSede') idSede: string) {
    return this.sedesService.findOne(Number(idSede));
  }

  /**
   * UPDATE
   */
  @Put(':idSede')
  update(@Param('idSede') idSede: string, @Body() dto: UpdateSedeDto) {
    return this.sedesService.update(Number(idSede), dto);
  }

  /**
   * DELETE LÓGICO
   */
  @Delete(':idSede')
  remove(@Param('idSede') idSede: string) {
    return this.sedesService.remove(Number(idSede));
  }
}
