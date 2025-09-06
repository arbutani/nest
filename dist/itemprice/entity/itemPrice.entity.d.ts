import { Model } from "sequelize-typescript";
export declare class ItemPrice extends Model<ItemPrice> {
    id: string;
    price: number;
    item_id: string;
    description: string;
    pic: string;
    price_date: Date;
    createdAt: Date;
    updatedAt: Date;
}
