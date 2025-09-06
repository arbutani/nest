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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenticationGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const user_entity_1 = require("../user/entity/user.entity");
let AuthenticationGuard = class AuthenticationGuard {
    constructor() { }
    async canActivate(context) {
        const jwtService = new jwt_1.JwtService();
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);
        try {
            if (!token) {
                throw new common_1.UnauthorizedException(this.getResponse());
            }
            const payload = await jwtService.verifyAsync(token, {
                secret: process.env.JWT_PRIVATE_KEY,
            });
            let user = await user_entity_1.Users.findOne({
                where: { id: payload.ref_no },
            });
            if (user) {
                user = user.dataValues ? user.dataValues : user;
                request["user"] = user;
                return true;
            }
            else {
                throw new common_1.UnauthorizedException(this.getResponse());
            }
        }
        catch (error) {
            throw error;
        }
    }
    getResponse = (message = "Access denied.", statusCode = 401) => {
        return {
            status: statusCode,
            message: message,
        };
    };
    extractTokenFromHeader(request) {
        if (request.headers && request.headers["authorization"]) {
            const [type, token] = request.headers["authorization"]?.split(" ") ?? [];
            return type === "Bearer" ? token : undefined;
        }
        return undefined;
    }
};
exports.AuthenticationGuard = AuthenticationGuard;
exports.AuthenticationGuard = AuthenticationGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AuthenticationGuard);
//# sourceMappingURL=authentication.guard.js.map