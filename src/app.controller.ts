import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getRoot() {
    return { message: 'API is running' };
  }

  @Get('health')
  getHealth() {
    return { message: 'healthy' };
  }

  @Get('me')
  getMe() {
    return {
      name: 'Nathaniel Joseph',
      email: 'nathancodes05@gmail.com',
      github: 'https://github.com/iamnathan-dev',
    };
  }
}
