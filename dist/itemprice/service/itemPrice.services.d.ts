import { ErrorMessageService } from "src/shared/services/errormessage.service";
import { ItemPriceRequestDto } from "../dto/itemPriceRequest.dto";
import { ItemPriceDto } from "../dto/itemPrice.dto";
import { Sequelize } from "sequelize-typescript";
import { ItemPrice } from "../entity/itemPrice.entity";
import { Item } from "src/item/entity/item.entity";
export declare class ItemPriceService {
    private readonly itemPriceRepository;
    private readonly itemRepository;
    private readonly sequelize;
    private readonly errorMessageService;
    constructor(itemPriceRepository: typeof ItemPrice, itemRepository: typeof Item, sequelize: Sequelize, errorMessageService: ErrorMessageService);
    create(requestDto: ItemPriceRequestDto, uploadPath: string, file: Express.Multer.File): Promise<ItemPriceDto>;
    get(id: string): Promise<ItemPriceDto>;
    deleteItem(id: string): Promise<{
        message: string;
    }>;
    queryBuilder(requestDto: any): Promise<{
        query: string;
        count_query: string;
    }>;
    getDTItemPrice(requestDto: any): Promise<{
        recordsTotal: number;
        recordsFiltered: number;
        data: any[];
    }>;
}
