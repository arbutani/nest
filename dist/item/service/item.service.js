"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemService = void 0;
const common_1 = require("@nestjs/common");
const errormessage_service_1 = require("../../shared/services/errormessage.service");
const moment_1 = __importDefault(require("moment"));
const item_dto_1 = require("../dto/item.dto");
const sequelize_1 = require("sequelize");
const sequelize_typescript_1 = require("sequelize-typescript");
let ItemService = class ItemService {
    itemPriceRepository;
    itemRepository;
    sequelize;
    errorMessageService;
    constructor(itemPriceRepository, itemRepository, sequelize, errorMessageService) {
        this.itemPriceRepository = itemPriceRepository;
        this.itemRepository = itemRepository;
        this.sequelize = sequelize;
        this.errorMessageService = errorMessageService;
    }
    async createItem(requestDto) {
        try {
            const findItem = await this.itemRepository.findOne({
                where: {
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
                createdAt: (0, moment_1.default)().format("YYYY-MM-DD HH:mm:ss"),
                updatedAt: (0, moment_1.default)().format("YYYY-MM-DD HH:mm:ss")
            };
            const item = await this.itemRepository.create(fields);
            if (item) {
                return new item_dto_1.ItemDto(item);
            }
            else {
                throw this.errorMessageService.GeneralErrorCore("Failed to create item", 200);
            }
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async updateItem(id, requestDto) {
        try {
            const oldItem = await this.itemRepository.findByPk(id);
            if (!oldItem) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }
            const findItem = await this.itemRepository.findOne({
                where: {
                    categories: requestDto.categories,
                    id: { [sequelize_1.Op.ne]: id }
                }
            });
            if (findItem) {
                throw this.errorMessageService.GeneralErrorCore("Item with this catagory already exists", 200);
            }
            const fields = {
                name: requestDto.name,
                categories: requestDto.categories,
                price: requestDto.price,
                updatedAt: (0, moment_1.default)().format("YYYY-MM-DD HH:mm:ss")
            };
            const item = await this.itemRepository.update(fields, {
                where: { id },
                returning: true
            });
            if (item && item.length > 1) {
                return new item_dto_1.ItemDto(item[1][0]);
            }
            else {
                throw this.errorMessageService.GeneralErrorCore("Failed to update item", 200);
            }
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async getItem(id) {
        try {
            const item = await this.itemRepository.findByPk(id);
            if (!item) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }
            return new item_dto_1.ItemDto(item);
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async getAllItems() {
        try {
            const items = await this.itemRepository.findAll();
            if (!items || items.length === 0) {
                throw this.errorMessageService.GeneralErrorCore("NO Items found", 404);
            }
            return items.map(item => new item_dto_1.ItemDto(item));
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async deleteItem(id) {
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
            }
            else {
                throw this.errorMessageService.GeneralErrorCore("Failed to delete item", 200);
            }
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async queryBuilder(requestDto) {
        try {
            const columns = ["name", "categories", "price", "id", "created_at"];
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
            let query = `SELECT * FROM item`;
            let countQuery = `SELECT COUNT(*) FROM item`;
            if (where != "") {
                query += ` WHERE ${where}`;
                countQuery += ` WHERE ${where}`;
            }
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
            }
            else {
                query += ` LIMIT 10 OFFSET 0`;
            }
            return { query: query, count_query: countQuery };
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async getDTItem(requestDto) {
        try {
            console.log("Request DTO:", requestDto);
            const { query, count_query } = await this.queryBuilder(requestDto);
            const [count, count_metadata] = await this.sequelize.query(count_query, {
                raw: true,
            });
            const countRows = count;
            const [results, metadata] = await this.sequelize.query(query, {
                raw: true,
            });
            const listData = await Promise.all(results.map(async (item) => {
                let lastPrice = await this.itemPriceRepository.findOne({
                    attributes: ["price"],
                    where: {
                        item_id: item["id"]
                    }
                });
                let price = 0;
                if (lastPrice) {
                    lastPrice = lastPrice.dataValues ? lastPrice.dataValues : lastPrice;
                    price = lastPrice.price;
                }
                item['price'] = price;
                return item;
            }));
            return {
                recordsTotal: Number(countRows.length > 0 && countRows[0]['count'] != '' ? countRows[0]['count'] : 0),
                recordsFiltered: listData.length,
                data: listData
            };
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
};
exports.ItemService = ItemService;
exports.ItemService = ItemService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ITEM_PRICE_REPOSITORY')),
    __param(1, (0, common_1.Inject)('ITEM_REPOSITORY')),
    __param(2, (0, common_1.Inject)('SEQUELIZE')),
    __metadata("design:paramtypes", [Object, Object, sequelize_typescript_1.Sequelize,
        errormessage_service_1.ErrorMessageService])
], ItemService);
//# sourceMappingURL=item.service.js.map