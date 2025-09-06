/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { userProvider } from "../provider/user.provider";
import { UsersController } from "../controller/user.controller";
import { UsersService } from "../service/user.service";

@Module({
  imports: [],
    controllers: [UsersController],
    providers: [...userProvider, UsersService]
})
export class UsersModule {}