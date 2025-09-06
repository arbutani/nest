"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
exports.ItemPriceService = void 0;
const common_1 = require("@nestjs/common");
const errormessage_service_1 = require("../../shared/services/errormessage.service");
const moment_1 = __importDefault(require("moment"));
const itemPrice_dto_1 = require("../dto/itemPrice.dto");
const sequelize_typescript_1 = require("sequelize-typescript");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
let ItemPriceService = class ItemPriceService {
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
    async create(requestDto, uploadPath, file) {
        let fileName = "";
        try {
            if (file == null) {
                throw this.errorMessageService.GeneralErrorCore("file not found", 200);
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
                price_date: (0, moment_1.default)(requestDto.price_date, "YYYY-MM-DD").format("YYYY-MM-DD"),
                item_id: requestDto.item_id,
                pic: fileName,
                createdAt: (0, moment_1.default)().format("YYYY-MM-DD HH:mm:ss"),
                updatedAt: (0, moment_1.default)().format("YYYY-MM-DD HH:mm:ss")
            };
            if (requestDto.description) {
                fields.description = requestDto.description;
            }
            const item = await this.itemPriceRepository.create(fields);
            if (item) {
                return new itemPrice_dto_1.ItemPriceDto(item);
            }
            else {
                throw this.errorMessageService.GeneralErrorCore("Failed to save item price data.", 200);
            }
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async get(id) {
        try {
            const item = await this.itemPriceRepository.findByPk(id);
            if (!item) {
                throw this.errorMessageService.GeneralErrorCore("Item not found", 404);
            }
            return new itemPrice_dto_1.ItemPriceDto(item);
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async deleteItem(id) {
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
            }
            else {
                throw this.errorMessageService.GeneralErrorCore("Failed to delete item price", 200);
            }
        }
        catch (error) {
            throw this.errorMessageService.CatchHandler(error);
        }
    }
    async queryBuilder(requestDto) {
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
            if (requestDto.id != null && requestDto.id != "") {
                if (where != "") {
                    where += ` AND `;
                }
                where = " item_id='" + requestDto.id + "' ";
            }
            let query = `SELECT * FROM item_price`;
            let countQuery = `SELECT COUNT(*) FROM item_price`;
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
    async getDTItemPrice(requestDto) {
        try {
            const { query, count_query } = await this.queryBuilder(requestDto);
            const [count, count_metadata] = await this.sequelize.query(count_query, { raw: true });
            const countRows = count;
            const [results, metadata] = await this.sequelize.query(query, { raw: true });
            const listData = await Promise.all(results.map(async (item) => {
                if (item['price_date']) {
                    item['price_date'] = (0, moment_1.default)(item['price_date']).format("DD-MM-YYYY");
                }
                if (item['pic'] != null && item['pic'] != "") {
                    item['pic'] = process.env.PUB_URL + "pic/" + item['pic'];
                }
                else {
                    item['pic'] = "";
                }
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
exports.ItemPriceService = ItemPriceService;
exports.ItemPriceService = ItemPriceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ITEM_PRICE_REPOSITORY')),
    __param(1, (0, common_1.Inject)('ITEM_REPOSITORY')),
    __param(2, (0, common_1.Inject)('SEQUELIZE')),
    __metadata("design:paramtypes", [Object, Object, sequelize_typescript_1.Sequelize,
        errormessage_service_1.ErrorMessageService])
], ItemPriceService);
//# sourceMappingURL=itemPrice.services.js.map