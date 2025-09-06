"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.itemProvider = void 0;
const item_entity_1 = require("../entity/item.entity");
exports.itemProvider = [
    {
        provide: 'ITEM_REPOSITORY',
        useValue: item_entity_1.Item,
    }
];
//# sourceMappingURL=item.provider.js.map