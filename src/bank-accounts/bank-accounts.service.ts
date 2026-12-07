// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class BankAccountsService {}

// import { Injectable } from '@nestjs/common';
// import { PrismaService } from '../prisma/prisma.service.js';

// @Injectable()
// export class BankAccountsService {
//   constructor(private readonly prisma: PrismaService) {}

//   async findAll() {
//     const accounts = await this.prisma.tbl_info_akun_bank.findMany({
//       orderBy: {
//         id: 'desc',
//       },
//     });

//     return accounts.map((account) => ({
//       ...account,
//       id: account.id.toString(),
//       saldo: account.saldo.toString(),
//     }));
//   }
// }


import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBankAccountDto } from './dto/create-bank-account.dto.js';
import { UpdateBankAccountDto } from './dto/update-bank-account.dto.js';

@Injectable()
export class BankAccountsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const accounts = await this.prisma.tbl_info_akun_bank.findMany({
      orderBy: {
        id: 'desc',
      },
    });

    return accounts.map((account) => ({
      ...account,
      id: account.id.toString(),
      saldo: account.saldo.toString(),
    }));
  }

  async create(dto: CreateBankAccountDto) {
    try {
      const account = await this.prisma.tbl_info_akun_bank.create({
        data: {
          nama: dto.nama,
          alamat: dto.alamat,
          nama_bank: dto.nama_bank,
          nomor_rekening: dto.nomor_rekening,
          saldo: dto.saldo ?? 0,
          created_by: 'SYSTEM',
          updated_by: 'SYSTEM',
        },
      });

      return {
        message: 'Rekening bank berhasil ditambahkan',
        data: {
          ...account,
          id: account.id.toString(),
          saldo: account.saldo.toString(),
        },
      };
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Kombinasi nama bank dan nomor rekening sudah terdaftar',
        );
      }

      throw error;
    }
  }

  async update(id: number, dto: UpdateBankAccountDto) {
    if (id <= 0) {
        throw new BadRequestException('ID rekening tidak valid');
    }

    if (Object.keys(dto).length === 0) {
        throw new BadRequestException('Tidak ada data yang diubah');
    }

    try {
        const account = await this.prisma.tbl_info_akun_bank.update({
        where: {
            id: BigInt(id),
        },
        data: {
            nama: dto.nama,
            alamat: dto.alamat,
            nama_bank: dto.nama_bank,
            nomor_rekening: dto.nomor_rekening,
            saldo: dto.saldo,
            updated_by: 'SYSTEM',
            updated_at: new Date(),
        },
        });

        return {
        message: 'Rekening bank berhasil diperbarui',
        data: {
            ...account,
            id: account.id.toString(),
            saldo: account.saldo.toString(),
        },
        };
    } catch (error) {
        if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error
        ) {
        if (error.code === 'P2025') {
            throw new NotFoundException('Rekening bank tidak ditemukan');
        }

        if (error.code === 'P2002') {
            throw new ConflictException(
            'Kombinasi nama bank dan nomor rekening sudah terdaftar',
            );
        }
        }

        throw error;
    }
    }


    async remove(id: number) {
    if (id <= 0) {
        throw new BadRequestException('ID rekening tidak valid');
    }

    try {
        const account = await this.prisma.tbl_info_akun_bank.delete({
        where: {
            id: BigInt(id),
        },
        });

        return {
        message: 'Rekening bank berhasil dihapus',
        data: {
            id: account.id.toString(),
            nama: account.nama,
            nama_bank: account.nama_bank,
            nomor_rekening: account.nomor_rekening,
        },
        };
    } catch (error) {
        if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2025'
        ) {
        throw new NotFoundException('Rekening bank tidak ditemukan');
        }

        throw error;
    }
    }

}
