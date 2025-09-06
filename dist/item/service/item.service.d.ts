import { ErrorMessageService } from "src/shared/services/errormessage.service";
import { ItemDto } from "../dto/item.dto";
import { Sequelize } from "sequelize-typescript";
import { Item } from "../entity/item.entity";
import { ItemRequestDto } from "../dto/itemRequest.dto";
import { ItemPrice } from "src/itemprice/entity/itemPrice.entity";
export declare class ItemService {
    private readonly itemPriceRepository;
    private readonly itemRepository;
    private readonly sequelize;
    private readonly errorMessageService;
    constructor(itemPriceRepository: typeof ItemPrice, itemRepository: typeof Item, sequelize: Sequelize, errorMessageService: ErrorMessageService);
    createItem(requestDto: ItemRequestDto): Promise<ItemDto>;
    updateItem(id: string, requestDto: ItemRequestDto): Promise<ItemDto>;
    getItem(id: string): Promise<ItemDto>;
    getAllItems(): Promise<ItemDto[]>;
    deleteItem(id: string): Promise<{
        message: string;
    }>;
    queryBuilder(requestDto: any): Promise<{
        query: string;
        count_query: string;
    }>;
    getDTItem(requestDto: any): Promise<{
        recordsTotal: number;
        recordsFiltered: number;
        data: any[];
    }>;
}
