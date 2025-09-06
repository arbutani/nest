/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post, Query, UploadedFile, UseInterceptors } from "@nestjs/common";
import { ErrorMessageService } from "src/shared/services/errormessage.service";
import  { SuccessResponseDto } from "src/shared/dto/successResponse.dto";
import { ItemPriceRequestDto } from "../dto/itemPriceRequest.dto";
import { ItemPriceService } from "../service/itemPrice.services";
import { FileInterceptor } from "@nestjs/platform-express";
import * as path from "path";
@Controller('item-price')
export class ItemPriceController {
    private readonly uploadPath = path.join(
        __dirname,
        '..',
        '..',
        '..',
        'uploads/pricepic',
    );

    constructor(
        private readonly itemPriceService: ItemPriceService,
        private readonly errorMessageService: ErrorMessageService
    ) {
        // Initialization code can go here if needed
    }

    @Post()
    @UseInterceptors(FileInterceptor('photo'))
    async createItem(@Body() requestDto: ItemPriceRequestDto, @UploadedFile()
    file: Express.Multer.File,) : Promise<SuccessResponseDto> {
        try {

            
         
            const data = await this.itemPriceService.create(requestDto, this.uploadPath, file);
            return this.errorMessageService.success(data, true, "price collected successfully", {});
            //throw this.errorMessageService.GeneralErrorCore("wait",200);
        } catch (error) {
           throw this.errorMessageService.error(error);
        }
    }


    @Get(":id")
    async getItem(@Param("id") id: string): Promise<SuccessResponseDto> {
        try {
            const data = await this.itemPriceService.get(id);
            return this.errorMessageService.success(data, true, "item Price retrieved successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    @Get()
    async getDTItem(@Query() requestDto:any): Promise<any> {
        try {
            return await this.itemPriceService.getDTItemPrice(requestDto);
            //return this.errorMessageService.success(data, true, "Student retrieved successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    @Delete(":id")
    async deleteItem(@Param("id") id: string): Promise<SuccessResponseDto> {
        try {
            const data = await this.itemPriceService.deleteItem(id);
            return this.errorMessageService.success(data, true, "Item Price deleted successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
}