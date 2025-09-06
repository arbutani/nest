/* eslint-disable prettier/prettier */
import { Inject, Injectable } from "@nestjs/common";
import { ErrorMessageService } from "src/shared/services/errormessage.service";
import { genSalt, hash, compare } from 'bcrypt';
import { Sequelize } from "sequelize-typescript";
import { Users } from "../entity/user.entity";
import  { LoginDto } from "../dto/login.dto";
import { JwtPayload } from "src/guard/jwt-payload.interface";
import { sign } from 'jsonwebtoken';
import { UserDto } from "../dto/user.dto";
import  { SignUpDto } from "../dto/signup.dto";
import moment from "moment";
@Injectable()
export class UsersService {
    constructor(
        @Inject('USER_REPOSITORY')
        private readonly userProvider: typeof Users,
        @Inject('SEQUELIZE')
        private readonly sequelize: Sequelize,
        private readonly errorMessageService: ErrorMessageService
    ) {
    }

    /*async getPassword(requestDto:any) {
        try{
            const salt = await genSalt(10);
            return await hash(requestDto.password, salt);
        } catch(err) {
            throw this.errorMessageService.CatchHandler(err);
        }
    }*/

    async login(requestDto: LoginDto) {
        try{
            let findUsers = await this.userProvider.findOne({
            where: {
                mobile: requestDto.mobile
            }
            });
            if(!findUsers) {
                throw this.errorMessageService.GeneralErrorCore("User not found.",200);
            }

            findUsers = findUsers.dataValues ? findUsers.dataValues: findUsers;
            const isMatch = await compare(requestDto.password, findUsers.password);

            if (!isMatch) {
                throw this.errorMessageService.GeneralErrorCore('Invalid mobile number or password.', 200);
            }
            const token = await this.signToken(findUsers);
            findUsers['token'] = token;
            return new UserDto(findUsers);
        } catch(err) {
            this.errorMessageService.CatchHandler(err);
        }
    }

    async signup(requestDto: SignUpDto) {

        try {
            const findOldMobile = await this.userProvider.findOne({
                where: {
                    mobile: requestDto.mobile,
                    type: requestDto.type
                }
            });
            if (findOldMobile) {
                throw this.errorMessageService.GeneralErrorCore("Mobile number already exists.",200);
            }
            const salt = await genSalt(10);
            const password = await hash(requestDto.password, salt);
            let fields = {
                name: requestDto.name,
                email: requestDto.email,
                mobile: requestDto.mobile,
                type: requestDto.type,
                password: password,
                createdAt: moment().format("YYYY-MM-DD HH:mm:ss"),
                updatedAt: moment().format("YYYY-MM-DD HH:mm:ss")
            } as any;

            let user = await this.userProvider.create(fields);
            if(user) {
                user = user.dataValues ? user.dataValues : user;
                const token = await this.signToken(user);
                
                user['token'] = token;
                return new UserDto(user);
            } else {
                throw this.errorMessageService.GeneralErrorCore("We are unable to create user.",200);
            }
        } catch(err) {
            throw this.errorMessageService.CatchHandler(err);
        }

    }
    async signToken(user: any) {
        const payload: JwtPayload = {
            ref_no: user.id,
            //iat: moment().toDate(),
        };

        const privateKey = process.env.JWT_PRIVATE_KEY ?? "";
        return sign(payload, privateKey, {});
    }
}