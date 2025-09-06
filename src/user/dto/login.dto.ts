/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsString } from "class-validator";

export class LoginDto {
    @IsNotEmpty({message: "Mobile no. required."})
    @IsString({message: "Mobil must be string."})
    mobile: string;

    @IsNotEmpty({ message: "Password required." })
    @IsString({ message: "Password must be string." })
    password: string;
}