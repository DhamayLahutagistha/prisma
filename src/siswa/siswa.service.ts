import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSiswaDto } from './dto/cretae-siswa.dto';

@Injectable()
export class SiswaService {
  private readonly siswa:CreateSiswaDto[] = [];
  create(createSiswaDto:CreateSiswaDto) {
    this.siswa.push(createSiswaDto)
    return 'This action adds a new siswa';
  }
  findAll():CreateSiswaDto[] {
    return this.siswa;
  }
  // private siswa = [
  //   { nisn: '001', nama: 'Budi', alamat: 'Malang', umur: 16 },
  //   { nisn: '002', nama: 'Siti', alamat: 'Surabaya', umur: 17 },
  // ];

  // create(data: any) {
  //   const exist = this.siswa.find((s) => s.nisn === data.nisn);
  //   if (exist) throw new Error('NISN sudah ada');
  //   this.siswa.push(data);
  //   return { message: 'Siswa berhasil ditambahkan', data };
  // }

  // findAll() {
  //   return this.siswa;
  // }

  findOne(nisn: string) {
    return this.siswa.find((siswa) => siswa.nisn ===nisn);
  //   const data = this.siswa.find((s) => s.nisn === nisn);
  //   if (!data) throw new NotFoundException('Siswa tidak ditemukan');
  //   return data;
  }

  update(nisn: string, data: any) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) throw new NotFoundException('Siswa tidak ditemukan');

    this.siswa[index] = { ...this.siswa[index], ...data };
    return { message: 'Siswa berhasil diperbarui', data: this.siswa[index] };
  }

  remove(nisn: string) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) throw new NotFoundException('Siswa tidak ditemukan');

    const deleted = this.siswa.splice(index, 1);
    return { message: 'Siswa berhasil dihapus', data: deleted[0] };
  }
}