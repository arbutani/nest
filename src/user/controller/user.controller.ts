/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";

import { ErrorMessageService } from "src/shared/services/errormessage.service";
import  { SuccessResponseDto } from "src/shared/dto/successResponse.dto";
import  { LoginDto } from "../dto/login.dto";
import  { SignUpDto } from "../dto/signup.dto";
import { UsersService } from '../service/user.service';


@Controller('auth')
export class UsersController {

 
    constructor(
        private readonly usersService: UsersService,
        private readonly errorMessageService: ErrorMessageService
    ) {
        // Initialization code can go here if needed
    }


   /* @Get("givePassword")
    async getPassword(@Query() requestDto: any): Promise<SuccessResponseDto> {
        try {
            const data = await this.usersService.getPassword(requestDto);
            return this.errorMessageService.success(data, true, "Login successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }*/

    @Get("login")
    async getStudent(@Query() requestDto: LoginDto): Promise<SuccessResponseDto> {
        try {
            const data = await this.usersService.login(requestDto);
            return this.errorMessageService.success(data, true, "Login successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
   
    /*@Get("sign-up")
    async signup(@Query() requestDto: SignUpDto): Promise<SuccessResponseDto> {
        try {
            const data = await this.usersService.signup(requestDto);
            return this.errorMessageService.success(data, true, "Sign up successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }*/


    @Post("sign-up")
    async signup(@Body() requestDto: SignUpDto): Promise<SuccessResponseDto> {
        try {
              const data = await this.usersService.signup(requestDto);
                 return this.errorMessageService.success(data, true, "Sign up successfully", {});
                  } catch (error) {
                   throw this.errorMessageService.error(error);
  }
}
    

}