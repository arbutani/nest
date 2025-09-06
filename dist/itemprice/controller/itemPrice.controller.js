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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemPriceController = void 0;
const common_1 = require("@nestjs/common");
const errormessage_service_1 = require("../../shared/services/errormessage.service");
const itemPriceRequest_dto_1 = require("../dto/itemPriceRequest.dto");
const itemPrice_services_1 = require("../service/itemPrice.services");
const platform_express_1 = require("@nestjs/platform-express");
const path = __importStar(require("path"));
let ItemPriceController = class ItemPriceController {
    itemPriceService;
    errorMessageService;
    uploadPath = path.join(__dirname, '..', '..', '..', 'uploads/pricepic');
    constructor(itemPriceService, errorMessageService) {
        this.itemPriceService = itemPriceService;
        this.errorMessageService = errorMessageService;
    }
    async createItem(requestDto, file) {
        try {
            const data = await this.itemPriceService.create(requestDto, this.uploadPath, file);
            return this.errorMessageService.success(data, true, "price collected successfully", {});
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    async getItem(id) {
        try {
            const data = await this.itemPriceService.get(id);
            return this.errorMessageService.success(data, true, "item Price retrieved successfully", {});
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    async getDTItem(requestDto) {
        try {
            return await this.itemPriceService.getDTItemPrice(requestDto);
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
    async deleteItem(id) {
        try {
            const data = await this.itemPriceService.deleteItem(id);
            return this.errorMessageService.success(data, true, "Item Price deleted successfully", {});
        }
        catch (error) {
            throw this.errorMessageService.error(error);
        }
    }
};
exports.ItemPriceController = ItemPriceController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('photo')),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [itemPriceRequest_dto_1.ItemPriceRequestDto, Object]),
    __metadata("design:returntype", Promise)
], ItemPriceController.prototype, "createItem", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemPriceController.prototype, "getItem", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ItemPriceController.prototype, "getDTItem", null);
__decorate([
    (0, common_1.Delete)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemPriceController.prototype, "deleteItem", null);
exports.ItemPriceController = ItemPriceController = __decorate([
    (0, common_1.Controller)('item-price'),
    __metadata("design:paramtypes", [itemPrice_services_1.ItemPriceService,
        errormessage_service_1.ErrorMessageService])
], ItemPriceController);
//# sourceMappingURL=itemPrice.controller.js.map