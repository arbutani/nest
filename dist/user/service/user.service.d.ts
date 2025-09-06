import { ErrorMessageService } from "src/shared/services/errormessage.service";
import { Sequelize } from "sequelize-typescript";
import { Users } from "../entity/user.entity";
import { LoginDto } from "../dto/login.dto";
import { UserDto } from "../dto/user.dto";
import { SignUpDto } from "../dto/signup.dto";
export declare class UsersService {
    private readonly userProvider;
    private readonly sequelize;
    private readonly errorMessageService;
    constructor(userProvider: typeof Users, sequelize: Sequelize, errorMessageService: ErrorMessageService);
    login(requestDto: LoginDto): Promise<UserDto | undefined>;
    signup(requestDto: SignUpDto): Promise<UserDto>;
    signToken(user: any): Promise<string>;
}
