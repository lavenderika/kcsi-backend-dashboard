import { Controller, Get } from '@nestjs/common';


@Controller('api')
export class AppController {

@Get('hello')
getHello() {
return {
success: true,
message: 'Halo! Ini API NestJS pertama saya!',
developer: 'Backend Developer'
};
}

}


// import { Controller, Get } from '@nestjs/common';
// import { AppService } from './app.service.js';

// @Controller()
// export class AppController {
//   constructor(private readonly appService: AppService) {}

//   @Get()
//   getHello(): string {
//     return this.appService.getHello();
//   }
// }

