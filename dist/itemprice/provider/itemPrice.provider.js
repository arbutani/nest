"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.itempriceProvider = void 0;
const itemPrice_entity_1 = require("../entity/itemPrice.entity");
exports.itempriceProvider = [
    {
        provide: 'ITEM_PRICE_REPOSITORY',
        useValue: itemPrice_entity_1.ItemPrice,
    }
];
//# sourceMappingURL=itemPrice.provider.js.map