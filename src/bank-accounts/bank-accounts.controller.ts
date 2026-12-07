// import { Controller } from '@nestjs/common';

// @Controller('bank-accounts')
// export class BankAccountsController {}



// import { Controller, Get } from '@nestjs/common';
// import { BankAccountsService } from './bank-accounts.service.js';

// @Controller('api/bank-accounts')
// export class BankAccountsController {
//   constructor(
//     private readonly bankAccountsService: BankAccountsService,
//   ) {}

//   @Get()
//   findAll() {
//     return this.bankAccountsService.findAll();
//   }
// }




import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  ParseIntPipe,
  Delete,
} from '@nestjs/common';

import { BankAccountsService } from './bank-accounts.service.js';
import { CreateBankAccountDto } from './dto/create-bank-account.dto.js';
import { UpdateBankAccountDto } from './dto/update-bank-account.dto.js';

@Controller('api/bank-accounts')
export class BankAccountsController {
  constructor(
    private readonly bankAccountsService: BankAccountsService,
  ) {}

  @Get()
  findAll() {
    return this.bankAccountsService.findAll();
  }

  @Post()
  create(@Body() dto: CreateBankAccountDto) {
    return this.bankAccountsService.create(dto);
  }
//   @Post()
//     create(@Body() dto: CreateBankAccountDto) {
//     console.log('DATA DITERIMA:', dto);

//     return this.bankAccountsService.create(dto);
//     }

    @Patch(':id')
    update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBankAccountDto,
    ) {
    return this.bankAccountsService.update(id, dto);
    }


    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
    return this.bankAccountsService.remove(id);
    }


}
