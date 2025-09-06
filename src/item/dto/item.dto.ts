/* eslint-disable prettier/prettier */

import moment from "moment";
//import * as moment from 'moment';

export class ItemDto {
    id: string;
    name: string;
    categories: string;
    price: number;
    createdAt: string;
    updatedAt: string;

    constructor(data: any) {
        data = data.dataValues ? data.dataValues : data;
        this.id = data.id;
        this.name = data.name;
        this.categories = data.categories;
        this.price = data.price;
        const createdAt = data.createdAt ? data.createdAt : data.created_at ? data.created_at : "";
        const updatedAt = data.updatedAt ? data.updatedAt : data.updated_at ? data.updated_at : "";
        if(createdAt) {
            this.createdAt = moment(createdAt, "YYYY-MM-DD HH:mm:ss").format("DD-MM-YYYY hh:mm A");
        }
        if(updatedAt) {
            this.updatedAt = moment(updatedAt, "YYYY-MM-DD HH:mm:ss").format("DD-MM-YYYY hh:mm A");
        }
      
    }
}