import { ItemDto } from "src/item/dto/item.dto";
export declare class ItemPriceDto {
    id: string;
    price: number;
    item_id: string;
    description?: string;
    price_date: string;
    createdAt: string;
    updatedAt: string;
    pic: string;
    item: ItemDto;
    constructor(data: any);
}
