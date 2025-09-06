/* eslint-disable prettier/prettier */
import { Inject, Injectable } from "@nestjs/common";
import { ErrorMessageService } from "src/shared/services/errormessage.service";
import moment from "moment";
import { ItemPriceRequestDto } from "../dto/itemPriceRequest.dto";
import { ItemPriceDto } from "../dto/itemPrice.dto";
import { Sequelize } from "sequelize-typescript";
import * as path from 'path';
import * as fs from 'fs';
import { ItemPrice } from "../entity/itemPrice.entity";
import { Item } from "src/item/entity/item.entity";

@Injectable()
export class ItemPriceService {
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

    async create(requestDto: ItemPriceRequestDto, uploadPath: string, file: Express.Multer.File) {
        let fileName = "";
        try {

            if(file == null) {
                throw this.errorMessageService.GeneralErrorCore("file not found",200);
            }

            if (file != null && file != undefined) {

                const extension = path.parse(file.originalname).ext;
                const tempPath = file.path;

                fileName = path.basename(file.path) + extension;
                const targetPath = path.join(uploadPath, fileName);
                fs.renameSync(tempPath, targetPath);
            }

            const findItem = await this.itemRepository.findOne({
                where: {
                    id: requestDto.item_id
                }
            });
            if (!findItem) {
                throw this.errorMessageService.GeneralErrorCore("Item not found.", 200);
            }
            let fields = {
                price: requestDto.price,
                price_date: moment(requestDto.price_date, "YYYY-MM-DD").format("YYYY-MM-DD"),
                item_id: requestDto.item_id,
                pic: fileName,
                createdAt: moment().format("YYYY-MM-DD HH:mm:ss"),
                updatedAt: moment().format("YYYY-MM-DD HH:mm:ss")
            } as any;

            if (requestDto.description) {
                fields.description = requestDto.description;
            }

            const item = await this.itemPriceRepository.create(fields);
            if (item) {
                return new ItemPriceDto(item);
            } else {
                throw this.errorMessageService.GeneralErrorCore("Failed to save item price data.", 200);
            }
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }


    async get(id: string) {
        try {
            const item = await this.itemPriceRepository.findByPk(id);
            if (!item) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }
            return new ItemPriceDto(item);
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

    async deleteItem(id: string) {
        try {
            const item = await this.itemPriceRepository.findByPk(id);
            if (!item) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }
            const deleted = await this.itemPriceRepository.destroy({
                where: { id: id }
            });
            if (deleted) {
                return { message: "Item Fee deleted successfully" };
            } else {
                throw this.errorMessageService.GeneralErrorCore("Failed to delete item price", 200);
            }
        } catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }

    async queryBuilder(requestDto: any) {
        try {

            const columns = ["id", "price", "price_date", "description", "id"];

            let where = "";

            if (requestDto.item_id && requestDto.item_id != "") {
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

            if(requestDto.id != null && requestDto.id != "") {
                if (where != "") {
                    where += ` AND `;
                }

                where = " item_id='"+requestDto.id+"' ";
            }

            let query = `SELECT * FROM item_price`;
            let countQuery = `SELECT COUNT(*) FROM item_price`;

            if (where != "") {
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

    /*async getDTItemPrice(requestDto: any) {
        try {

        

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
                results.map(async (student: any) => {
                    Item['price_date'] = moment(Item['price_date'],'YYYY-MM-DD HH:mm:ss').format("DD-MM-YYYY");
                    if (Item['pic'] != null && Item['pic'] != "")
                        Item['pic'] = process.env.PUB_URL + "pic/" + student['pic'];
                    else 
                        Item['pic'] = "";
                    return Item;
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
    }*/

// Corrected code for getDTItemPrice
async getDTItemPrice(requestDto: any) {
    try {
        const { query, count_query } = await this.queryBuilder(requestDto);

        const [count, count_metadata] = await this.sequelize.query(count_query, { raw: true });
        const countRows = count as any;

        const [results, metadata] = await this.sequelize.query(query, { raw: true });

        const listData = await Promise.all(
            // Use a variable name that reflects the data
            results.map(async (item: any) => { 
                if (item['price_date']) {
                    item['price_date'] = moment(item['price_date']).format("DD-MM-YYYY");
                }
                
                if (item['pic'] != null && item['pic'] != "") {
                    item['pic'] = process.env.PUB_URL + "pic/" + item['pic'];
                } else {
                    item['pic'] = "";
                }
                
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


