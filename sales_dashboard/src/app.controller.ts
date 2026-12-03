import {
  Controller,
  Get,
  Post,
  Delete,
  Query,
  Put,
  BadRequestException,
  Body,
  Param,
  Req,
  Res
} from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller() //decorator that marks the class as a controller and allows it to handle incoming HTTP requests
export class AppController {
  constructor(private readonly appService: AppService) {}
  @Get('/hello') //decorator that marks the method as a route handler for GET requests
  getHello(): string {
    return this.appService.getMom();
  }
  @Get('/helloWorld') //decorator that marks the method as a route handler for GET requests
  getHelloWorld(): string {
    return this.appService.getHelloWorld();
  }
  @Get('/sayHello') //decorator that marks the method as a route handler for GET requests
  sayHello(@Query('name') userName: string | undefined): string {
    if (!userName) {
      //falsey values in JavaScript are: false, 0, -0, 0n, "", null, undefined, and NaN
      throw new BadRequestException('Missing name query parameter');
    } else {
      return this.appService.sayHello(userName);
    }
  }
  // Example: read a route parameter from `/users/123`.
  @Get('/users/:id')
  getUser(@Param('id') id: string): string {
    return `User ID: ${id}`;
  }

  // Example: read a JSON request body, such as `{ "name": "Ada" }`.
  @Post('/users')
  createUser(@Body() body: { name: string }): { name: string } {
    return body;
  }

}

//decorators are a special kind of declaration
//most used decorators are:
// @Controller() - marks a class as a controller and allows it to handle incoming HTTP requests
// @Get() - marks a method as a route handler for GET requests
// @Post() - marks a method as a route handler for POST requests
// @Put() - marks a method as a route handler for PUT requests
// @Delete() - marks a method as a route handler for DELETE requests
// @Patch() - marks a method as a route handler for PATCH requests
// @Param() - extracts parameters from the request URL
// @Query() - extracts query parameters from the request URL
