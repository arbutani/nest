/* eslint-disable prettier/prettier */
import moment from "moment";
import { ItemDto } from "src/item/dto/item.dto"; 

export class ItemPriceDto {

    id: string;
    price: number;
    item_id: string;
    description?: string;
    price_date: string;
    createdAt: string;
    updatedAt: string;
    pic: string;
    item: ItemDto;

    constructor(data: any) {
        data = data.dataValues ? data.dataValues : data;
        this.id = data.id;
        this.price = data.price;
        this.item_id = data.item_id;
        this.description = data.description;
        this.price_date = data.price_date ? moment(data.fee_date, "YYYY-MM-DD").format("DD-MM-YYYY") : "";
        if (data.item)
            this.item = new ItemDto(data.item);

        if (data.pic != null && data.pic != "") {
            this.pic = process.env.PUB_URL +"pic/"+data.pic;
        } else {
            this.pic = "";
        }

        const createdAt = data.createdAt ? data.createdAt : data.created_at ? data.created_at : "";
        const updatedAt = data.updatedAt ? data.updatedAt : data.updated_at ? data.updated_at : "";
        if (createdAt) {
            this.createdAt = moment(createdAt, "YYYY-MM-DD HH:mm:ss").format("DD-MM-YYYY hh:mm A");
        }
        if (updatedAt) {
            this.updatedAt = moment(updatedAt, "YYYY-MM-DD HH:mm:ss").format("DD-MM-YYYY hh:mm A");
        }
    }
}