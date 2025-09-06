"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemDto = void 0;
const moment_1 = __importDefault(require("moment"));
class ItemDto {
    id;
    name;
    categories;
    price;
    createdAt;
    updatedAt;
    constructor(data) {
        data = data.dataValues ? data.dataValues : data;
        this.id = data.id;
        this.name = data.name;
        this.categories = data.categories;
        this.price = data.price;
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
exports.ItemDto = ItemDto;
//# sourceMappingURL=item.dto.js.map