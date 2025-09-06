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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemController = void 0;
const common_1 = require("@nestjs/common");
const errormessage_service_1 = require("../../shared/services/errormessage.service");
const itemRequest_dto_1 = require("../dto/itemRequest.dto");
const item_service_1 = require("../service/item.service");
let ItemController = class ItemController {
    itemService;
    errorMessageService;
    constructor(itemService, errorMessageService) {
        this.itemService = itemService;
        this.errorMessageService = errorMessageService;
    }
    async createItem(requestDto) {
        try {
            const data = await this.itemService.createItem(requestDto);
            return this.errorMessageService.success(data, true, "Item created successfully", {});
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    async updateItem(id, requestDto) {
        try {
            const data = await this.itemService.updateItem(id, requestDto);
            return this.errorMessageService.success(data, true, "Item updated successfully", {});
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    async getItem(id) {
        try {
            const data = await this.itemService.getItem(id);
            return this.errorMessageService.success(data, true, "Item retrieved successfully", {});
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    async getAllItems(requestDto) {
        try {
            return await this.itemService.getAllItems();
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    async deleteItem(id) {
        try {
            const data = await this.itemService.deleteItem(id);
            return this.errorMessageService.success(data, true, "Item deleted successfully", {});
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
};
exports.ItemController = ItemController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [itemRequest_dto_1.ItemRequestDto]),
    __metadata("design:returntype", Promise)
], ItemController.prototype, "createItem", null);
__decorate([
    (0, common_1.Put)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, itemRequest_dto_1.ItemRequestDto]),
    __metadata("design:returntype", Promise)
], ItemController.prototype, "updateItem", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemController.prototype, "getItem", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ItemController.prototype, "getAllItems", null);
__decorate([
    (0, common_1.Delete)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemController.prototype, "deleteItem", null);
exports.ItemController = ItemController = __decorate([
    (0, common_1.Controller)('item'),
    __metadata("design:paramtypes", [item_service_1.ItemService,
        errormessage_service_1.ErrorMessageService])
], ItemController);
//# sourceMappingURL=item.controller.js.map