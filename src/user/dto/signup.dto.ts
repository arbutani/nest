/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsString } from "class-validator";

export class SignUpDto {
     
    @IsNotEmpty({ message: "Name required." })
    @IsString({ message: "Name must be string." })
    name: string;

    @IsNotEmpty({ message: "Email required." })
    @IsString({ message: "Email must be string." })
    email: string;

    @IsNotEmpty({ message: "Mobile required." })
    @IsString({ message: "Mobile must be string." })
    mobile: string;

    @IsNotEmpty({ message: "Password required." })
    @IsString({ message: "Password must be string." })
    password: string;

    @IsNotEmpty({message: "Type required."})
    @IsString({message: "Type must be string."})
    type: string;
}