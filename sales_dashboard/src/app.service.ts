import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getMom(): string {
    return 'Hi Mom';
  }
  getHelloWorld(): string {
    return 'Hello World!';
  }
  sayHello(userName:string): string {
    return `Hello to ${userName}!`;
  }
}
