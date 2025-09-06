"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moduleList = void 0;
const database_module_1 = require("./database/module/database.module");
const item_module_1 = require("./item/module/item.module");
const shared_module_1 = require("./shared/module/shared.module");
const user_module_1 = require("./user/module/user.module");
exports.moduleList = [
    item_module_1.ItemModule,
    shared_module_1.SharedModule,
    database_module_1.DatabaseModule,
    user_module_1.UsersModule
];
//# sourceMappingURL=moduleList.js.map