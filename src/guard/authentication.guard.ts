/* eslint-disable prettier/prettier */
import {
  CanActivate,
  ExecutionContext,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Users } from "src/user/entity/user.entity";
@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor() { }


  async canActivate(context: ExecutionContext): Promise<boolean> {
    const jwtService: JwtService = new JwtService();
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    
    try {
      if (!token) {
        throw new UnauthorizedException(this.getResponse());
      }
      const payload = await jwtService.verifyAsync(token, {
        secret: process.env.JWT_PRIVATE_KEY,
      });
      // 💡 We're assigning the payload to the request object here
      // so that we can access it in our route handlers

      let user = await Users.findOne({
        where: { id: payload.ref_no},
      });

      if (user) {
        user = user.dataValues ? user.dataValues : user;
        
        request["user"] = user;
  
        return true;
      } else {
        throw new UnauthorizedException(this.getResponse());
      }
    } catch (error) {
      throw error;
    }
  }

  getResponse = (
    message: string = "Access denied.",
    statusCode: HttpStatus = 401
  ) => {
    return {
      status: statusCode,
      message: message,
    };
  };

  private extractTokenFromHeader(request: Request): string | undefined {
    if (request.headers && request.headers["authorization"]) {
      const [type, token] = request.headers["authorization"]?.split(" ") ?? [];
      return type === "Bearer" ? token : undefined;
    }
    return undefined;
  }
}
