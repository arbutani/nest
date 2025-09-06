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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemPriceRequestDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class ItemPriceRequestDto {
    item_id;
    price;
    price_date;
    description;
}
exports.ItemPriceRequestDto = ItemPriceRequestDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Item ID is required' }),
    (0, class_validator_1.IsString)({ message: 'Item ID must be a string' }),
    __metadata("design:type", String)
], ItemPriceRequestDto.prototype, "item_id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Price cannot be empty.' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Price must be a valid number.' }),
    (0, class_validator_1.IsPositive)({ message: 'Price must be a positive number.' }),
    __metadata("design:type", Number)
], ItemPriceRequestDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Price date is required' }),
    (0, class_validator_1.IsString)({ message: 'Price date must be a valid date string' }),
    __metadata("design:type", String)
], ItemPriceRequestDto.prototype, "price_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Description must be string.' }),
    __metadata("design:type", String)
], ItemPriceRequestDto.prototype, "description", void 0);
//# sourceMappingURL=itemPriceRequest.dto.js.map