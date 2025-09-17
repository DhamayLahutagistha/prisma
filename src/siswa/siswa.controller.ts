import { Controller, Get, Post, Body, Param, Delete, Put, ValidationPipe, UsePipes } from '@nestjs/common';
import { SiswaService } from './siswa.service';
import { CreateSiswaDto } from './dto/cretae-siswa.dto';

@Controller('siswa')
export class SiswaController {
  constructor(private readonly siswaService: SiswaService) {}

  @Post()
  @UsePipes(new ValidationPipe)
  create(@Body() createSiswaDto: CreateSiswaDto) {
    return this.siswaService.create(createSiswaDto);
  }

  @Get()
  findAll() {
    return this.siswaService.findAll();
  }

  @Get(':nisn')
  findOne(@Param('nisn') nisn: string) {
    return this.siswaService.findOne(nisn);
  }

  @Put(':nisn')
  update(@Param('nisn') nisn: string, @Body() createSiswaDto: CreateSiswaDto) {
    return this.siswaService.update(nisn, createSiswaDto);
  }

  @Delete(':nisn')
  remove(@Param('nisn') nisn: string) {
    return this.siswaService.remove(nisn);
  }
}