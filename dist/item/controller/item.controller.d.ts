import { ErrorMessageService } from "src/shared/services/errormessage.service";
import { SuccessResponseDto } from "src/shared/dto/successResponse.dto";
import { ItemRequestDto } from "../dto/itemRequest.dto";
import { ItemService } from "../service/item.service";
export declare class ItemController {
    private readonly itemService;
    private readonly errorMessageService;
    constructor(itemService: ItemService, errorMessageService: ErrorMessageService);
    createItem(requestDto: ItemRequestDto): Promise<SuccessResponseDto>;
    updateItem(id: string, requestDto: ItemRequestDto): Promise<SuccessResponseDto>;
    getItem(id: string): Promise<SuccessResponseDto>;
    getAllItems(requestDto: any): Promise<any>;
    deleteItem(id: string): Promise<SuccessResponseDto>;
}
