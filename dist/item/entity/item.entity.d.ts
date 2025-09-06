import { Model } from "sequelize-typescript";
export declare class Item extends Model<Item> {
    id: string;
    name: string;
    categories: string;
    price: number;
    createdAt: Date;
    updatedAt: Date;
}
