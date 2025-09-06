import { ErrorMessageService } from "src/shared/services/errormessage.service";
import { SuccessResponseDto } from "src/shared/dto/successResponse.dto";
import { ItemPriceRequestDto } from "../dto/itemPriceRequest.dto";
import { ItemPriceService } from "../service/itemPrice.services";
export declare class ItemPriceController {
    private readonly itemPriceService;
    private readonly errorMessageService;
    private readonly uploadPath;
    constructor(itemPriceService: ItemPriceService, errorMessageService: ErrorMessageService);
    createItem(requestDto: ItemPriceRequestDto, file: Express.Multer.File): Promise<SuccessResponseDto>;
    getItem(id: string): Promise<SuccessResponseDto>;
    getDTItem(requestDto: any): Promise<any>;
    deleteItem(id: string): Promise<SuccessResponseDto>;
}
