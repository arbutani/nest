/* eslint-disable prettier/prettier */
import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from "class-validator";

export class ItemPriceRequestDto {
    @IsNotEmpty({ message: 'Item ID is required' })
    @IsString({ message: 'Item ID must be a string' })
    item_id: string;

    
    @IsNotEmpty({ message: 'Price cannot be empty.' })
    @Type(() => Number)
    @IsNumber({}, { message: 'Price must be a valid number.' })
    @IsPositive({ message: 'Price must be a positive number.' })
    price: number;

    @IsNotEmpty({ message: 'Price date is required' })
    @IsString({ message: 'Price date must be a valid date string' })
    price_date: string;

    @IsOptional()
    @IsString({ message: 'Description must be string.' })
    description: string;
}