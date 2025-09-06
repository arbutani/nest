import { CanActivate, ExecutionContext, HttpStatus } from "@nestjs/common";
export declare class AuthenticationGuard implements CanActivate {
    constructor();
    canActivate(context: ExecutionContext): Promise<boolean>;
    getResponse: (message?: string, statusCode?: HttpStatus) => {
        status: HttpStatus;
        message: string;
    };
    private extractTokenFromHeader;
}
