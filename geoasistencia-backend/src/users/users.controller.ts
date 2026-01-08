import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  /**
   * CREATE
   */
  @Post()
  createUser(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  /**
   * LOGIN
   */
  @Post('login')
  async login(@Body() body: any) { // TODO: Create LoginDto
    const user = await this.usersService.login(body.email, body.password);
    if (!user) {
      return { message: 'Credenciales inválidas', statusCode: 401 };
    }
    return user;
  }

  /**
   * READ - LISTADO (LOPDP)
   */
  @Get()
  getPublicUsers() {
    return this.usersService.findAll();
  }

  /**
   * READ - DETALLE (IDENTIDAD OCULTA)
   * Usa idUsuario
   */
  @Get(':idUsuario')
  getUserDetail(@Param('idUsuario') idUsuario: string) {
    return this.usersService.findOne(Number(idUsuario));
  }

  /**
   * UPDATE por idUsuario
   */
  @Put(':idUsuario')
  updateUser(
    @Param('idUsuario') idUsuario: string,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(Number(idUsuario), dto);
  }

  /**
   * DELETE LÓGICO por idUsuario
   */
  @Delete(':idUsuario')
  deleteUser(@Param('idUsuario') idUsuario: string) {
    return this.usersService.remove(Number(idUsuario));
  }
}
