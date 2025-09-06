/* eslint-disable prettier/prettier */
/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { ErrorMessageService } from "src/shared/services/errormessage.service";
import  { SuccessResponseDto } from "src/shared/dto/successResponse.dto";
import { ItemRequestDto } from "../dto/itemRequest.dto";
import { ItemService } from "../service/item.service";
//import { AuthenticationGuard } from "src/guard/authentication.guard";

@Controller('item')
//@UseGuards(AuthenticationGuard)
export class ItemController {

 
    constructor(
        private readonly itemService: ItemService,
        private readonly errorMessageService: ErrorMessageService
    ) {
        // Initialization code can go here if needed
    }

    @Post()
    async createItem(@Body() requestDto: ItemRequestDto) : Promise<SuccessResponseDto> {
        try {
            const data = await this.itemService.createItem(requestDto);
            return this.errorMessageService.success(data, true, "Item created successfully", {});
        } catch (error) {
           throw this.errorMessageService.error(error);
        }
    }

    @Put(":id")
    async updateItem(@Param("id") id: string,@Body() requestDto: ItemRequestDto): Promise<SuccessResponseDto> {
        try {
            const data = await this.itemService.updateItem(id, requestDto);
            return this.errorMessageService.success(data, true, "Item updated successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }

    @Get(":id")
    async getItem(@Param("id") id: string): Promise<SuccessResponseDto> {
        try {
            const data = await this.itemService.getItem(id);
            return this.errorMessageService.success(data, true, "Item retrieved successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    @Get()
    async getAllItems(@Query() requestDto:any): Promise<any> {
        try {
            return await this.itemService.getAllItems();
            //return await this.itemService.getAllItems(requestDto);
            //return this.errorMessageService.success(data, true, "Item retrieved successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    @Delete(":id")
    async deleteItem(@Param("id") id: string): Promise<SuccessResponseDto> {
        try {
            const data = await this.itemService.deleteItem(id);
            return this.errorMessageService.success(data, true, "Item deleted successfully", {});
        } catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
}