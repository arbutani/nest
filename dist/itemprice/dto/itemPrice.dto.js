"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemPriceDto = void 0;
const moment_1 = __importDefault(require("moment"));
const item_dto_1 = require("../../item/dto/item.dto");
class ItemPriceDto {
    id;
    price;
    item_id;
    description;
    price_date;
    createdAt;
    updatedAt;
    pic;
    item;
    constructor(data) {
        data = data.dataValues ? data.dataValues : data;
        this.id = data.id;
        this.price = data.price;
        this.item_id = data.item_id;
        this.description = data.description;
        this.price_date = data.price_date ? (0, moment_1.default)(data.fee_date, "YYYY-MM-DD").format("DD-MM-YYYY") : "";
        if (data.item)
            this.item = new item_dto_1.ItemDto(data.item);
        if (data.pic != null && data.pic != "") {
            this.pic = process.env.PUB_URL + "pic/" + data.pic;
        }
        else {
            this.pic = "";
        }
        const createdAt = data.createdAt ? data.createdAt : data.created_at ? data.created_at : "";
        const updatedAt = data.updatedAt ? data.updatedAt : data.updated_at ? data.updated_at : "";
        if (createdAt) {
            this.createdAt = (0, moment_1.default)(createdAt, "YYYY-MM-DD HH:mm:ss").format("DD-MM-YYYY hh:mm A");
        }
        if (updatedAt) {
            this.updatedAt = (0, moment_1.default)(updatedAt, "YYYY-MM-DD HH:mm:ss").format("DD-MM-YYYY hh:mm A");
        }
    }
}
exports.ItemPriceDto = ItemPriceDto;
//# sourceMappingURL=itemPrice.dto.js.map