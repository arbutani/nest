/* eslint-disable prettier/prettier */
import { Inject, Injectable } from "@nestjs/common";
import { ErrorMessageService } from "src/shared/services/errormessage.service";
import moment from "moment";
import { ItemDto } from "../dto/item.dto"; 
import { Op } from "sequelize";
import { Sequelize } from "sequelize-typescript";
import { Item } from "../entity/item.entity";
import { ItemRequestDto } from "../dto/itemRequest.dto";
import { ItemPrice } from "src/itemprice/entity/itemPrice.entity";

@Injectable()
export class ItemService {
    constructor(
        @Inject('ITEM_PRICE_REPOSITORY')
        private readonly itemPriceRepository: typeof ItemPrice,
        @Inject('ITEM_REPOSITORY')
        private readonly itemRepository: typeof Item,
        @Inject('SEQUELIZE')
        private readonly sequelize: Sequelize,
        private readonly errorMessageService: ErrorMessageService
    ) {
    }

    async createItem(requestDto: ItemRequestDto) {
        try {
            const findItem = await this.itemRepository.findOne({
                where: {
                    //categories: requestDto.categories
                    name: requestDto.name
                }
            });
            if (findItem) {
                throw this.errorMessageService.GeneralErrorCore("Item with this email already exists", 200);
            }
            const fields = {
                name: requestDto.name,
                categories: requestDto.categories,
                price: requestDto.price,
                createdAt: moment().format("YYYY-MM-DD HH:mm:ss"),
                updatedAt: moment().format("YYYY-MM-DD HH:mm:ss")
            } as any;

            const item = await this.itemRepository.create(fields);
            if (item) {
                return new ItemDto(item);
            } else {
                throw this.errorMessageService.GeneralErrorCore("Failed to create item", 200);
            }
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

    async updateItem(id: string, requestDto: ItemRequestDto) {
        try {
            const oldItem = await this.itemRepository.findByPk(id);

            if (!oldItem) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }

            const findItem = await this.itemRepository.findOne({
                where: {
                    //email: requestDto.email,
                    categories: requestDto.categories,
                    id: { [Op.ne]: id }
                }
            });
            if (findItem) {
                throw this.errorMessageService.GeneralErrorCore("Item with this catagory already exists", 200);
            }

            const fields = {
                name: requestDto.name,
                categories: requestDto.categories,
                price: requestDto.price,
                updatedAt: moment().format("YYYY-MM-DD HH:mm:ss")
            } as any;

            const item = await this.itemRepository.update(fields, {
                where: { id },
                returning: true
            });
            if (item && item.length > 1) {
                return new ItemDto(item[1][0]);
            } else {
                throw this.errorMessageService.GeneralErrorCore("Failed to update item", 200);
            }
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

    async getItem(id: string) {
        try {
            const item = await this.itemRepository.findByPk(id);
            if (!item) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }
            return new ItemDto(item);
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

    async getAllItems() {
        try {
            const items = await this.itemRepository.findAll();
            if (!items || items.length === 0) {
                throw this.errorMessageService.GeneralErrorCore("NO Items found", 404);
            }
            return items.map(item => new ItemDto(item));
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

  

    async deleteItem(id: string) {
        try {
            const item = await this.itemRepository.findByPk(id);
            if (!item) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }
            await this.itemPriceRepository.destroy({
               where: { item_id: id }
            });
            const deleted = await this.itemRepository.destroy({
                where: { id: id }
            });
            if (deleted) {
                return { message: "Item deleted successfully" };
            } else {
                throw this.errorMessageService.GeneralErrorCore("Failed to delete item", 200);
            }
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

    async queryBuilder(requestDto: any) {
        try {

            const columns = ["name", "categories", "price", "id", "created_at"];

            let where = "";

            if(requestDto.item_id && requestDto.item_id != ""){
                if (where != "") {
                    where += ` AND `;
                }
                where += ` id=${requestDto.item_id} `;
            }

            if (requestDto.search && requestDto.search.value) {
                const search = requestDto.search.value;
                if (search != "") {
                    for (const column of requestDto.columns) {
                        if (column.searchable != null && column.searchable == "true") {
                            if (where != "") {
                                where += ` AND `;
                            }
                            where += ` ${columns[column.data]} ILIKE '%${search}%' `;
                        }
                    }
                }
            }

            let query = `SELECT * FROM item`;
            let countQuery = `SELECT COUNT(*) FROM item`;

            if(where != ""){
                query += ` WHERE ${where}`;
                countQuery += ` WHERE ${where}`;
            }

            // orderby
            let orderBy = "";
            if (requestDto.order && requestDto.order.length > 0) {

                for (const order of requestDto.order) {
                    if (orderBy != "") {
                        orderBy += ",";
                    }
                    orderBy += `${order.column} ${order.dir}`;
                }
                const order = requestDto.order[0];
                orderBy = `${columns[order.column]} ${order.dir}`;

            }

            if (orderBy == "") {
                orderBy = "created_at DESC";
            }

            query += ` ORDER BY ${orderBy}`;

            if (requestDto.length && requestDto.start) {
                if (requestDto.length != -1) {
                    query += ` LIMIT ${requestDto.length} OFFSET ${requestDto.start}`;
                }
            } else {
                query += ` LIMIT 10 OFFSET 0`;
            }

            return { query: query, count_query: countQuery };
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

    async getDTItem(requestDto: any) {
        try {

        console.log("Request DTO:", requestDto);
    
            const { query, count_query } = await this.queryBuilder(requestDto);

            const [count, count_metadata] = await this.sequelize.query(
                count_query,
                {
                    raw: true,
                }
            );
            const countRows = count as any;
         
            const [results, metadata] = await this.sequelize.query(
                query,
                {
                    raw: true,
                }
            );


            const listData = await Promise.all(
                results.map(async (item: any)=>{
                    
                    let lastPrice = await this.itemPriceRepository.findOne({
                        attributes: ["price"],
                        where: {
                            item_id: item["id"]
                        }
                    });
                    let price = 0;
                    if(lastPrice) {
                        lastPrice = lastPrice.dataValues ? lastPrice.dataValues :lastPrice;
                        price = lastPrice.price;
                    }

                    item['price'] = price;
                    return item;
                })
            );

            return {
                
                recordsTotal: Number(countRows.length > 0 && countRows[0]['count'] != '' ? countRows[0]['count'] : 0),
                recordsFiltered: listData.length,
                data: listData
            };
            
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
}