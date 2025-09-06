"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const errormessage_service_1 = require("../../shared/services/errormessage.service");
const bcrypt_1 = require("bcrypt");
const sequelize_typescript_1 = require("sequelize-typescript");
const jsonwebtoken_1 = require("jsonwebtoken");
const user_dto_1 = require("../dto/user.dto");
const moment_1 = __importDefault(require("moment"));
let UsersService = class UsersService {
    userProvider;
    sequelize;
    errorMessageService;
    constructor(userProvider, sequelize, errorMessageService) {
        this.userProvider = userProvider;
        this.sequelize = sequelize;
        this.errorMessageService = errorMessageService;
    }
    async login(requestDto) {
        try {
            let findUsers = await this.userProvider.findOne({
                where: {
                    mobile: requestDto.mobile
                }
            });
            if (!findUsers) {
                throw this.errorMessageService.GeneralErrorCore("User not found.", 200);
            }
            findUsers = findUsers.dataValues ? findUsers.dataValues : findUsers;
            const isMatch = await (0, bcrypt_1.compare)(requestDto.password, findUsers.password);
            if (!isMatch) {
                throw this.errorMessageService.GeneralErrorCore('Invalid mobile number or password.', 200);
            }
            const token = await this.signToken(findUsers);
            findUsers['token'] = token;
            return new user_dto_1.UserDto(findUsers);
        }
        catch (err) {
            this.errorMessageService.CatchHandler(err);
        }
    }
    async signup(requestDto) {
        try {
            const findOldMobile = await this.userProvider.findOne({
                where: {
                    mobile: requestDto.mobile,
                    type: requestDto.type
                }
            });
            if (findOldMobile) {
                throw this.errorMessageService.GeneralErrorCore("Mobile number already exists.", 200);
            }
            const salt = await (0, bcrypt_1.genSalt)(10);
            const password = await (0, bcrypt_1.hash)(requestDto.password, salt);
            let fields = {
                name: requestDto.name,
                email: requestDto.email,
                mobile: requestDto.mobile,
                type: requestDto.type,
                password: password,
                createdAt: (0, moment_1.default)().format("YYYY-MM-DD HH:mm:ss"),
                updatedAt: (0, moment_1.default)().format("YYYY-MM-DD HH:mm:ss")
            };
            let user = await this.userProvider.create(fields);
            if (user) {
                user = user.dataValues ? user.dataValues : user;
                const token = await this.signToken(user);
                user['token'] = token;
                return new user_dto_1.UserDto(user);
            }
            else {
                throw this.errorMessageService.GeneralErrorCore("We are unable to create user.", 200);
            }
        }
        catch (err) {
            throw this.errorMessageService.CatchHandler(err);
        }
    }
    async signToken(user) {
        const payload = {
            ref_no: user.id,
        };
        const privateKey = process.env.JWT_PRIVATE_KEY ?? "";
        return (0, jsonwebtoken_1.sign)(payload, privateKey, {});
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('USER_REPOSITORY')),
    __param(1, (0, common_1.Inject)('SEQUELIZE')),
    __metadata("design:paramtypes", [Object, sequelize_typescript_1.Sequelize,
        errormessage_service_1.ErrorMessageService])
], UsersService);
//# sourceMappingURL=user.service.js.map