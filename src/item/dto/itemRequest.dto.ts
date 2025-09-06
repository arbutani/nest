/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class ItemRequestDto {

    @IsNotEmpty({message: 'Name is required'})
    @IsString({message: 'Name must be a string'})
    name: string;

    @IsNotEmpty({message: 'Categories is required'})
    @IsString({message: 'Categories must be a string'})
    categories: string;

    @IsNotEmpty({message: 'Price is required'})
    @IsNumber({}, {message: 'Price must be a number'})
    price: number;
}