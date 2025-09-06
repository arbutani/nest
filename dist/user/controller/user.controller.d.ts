import { ErrorMessageService } from "src/shared/services/errormessage.service";
import { SuccessResponseDto } from "src/shared/dto/successResponse.dto";
import { LoginDto } from "../dto/login.dto";
import { SignUpDto } from "../dto/signup.dto";
import { UsersService } from '../service/user.service';
export declare class UsersController {
    private readonly usersService;
    private readonly errorMessageService;
    constructor(usersService: UsersService, errorMessageService: ErrorMessageService);
    getStudent(requestDto: LoginDto): Promise<SuccessResponseDto>;
    signup(requestDto: SignUpDto): Promise<SuccessResponseDto>;
}
