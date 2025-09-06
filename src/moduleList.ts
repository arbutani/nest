/* eslint-disable prettier/prettier */

import { DatabaseModule } from "./database/module/database.module";
import { ItemModule } from "./item/module/item.module";
/*import { ItemPriceModule } from "./itemprice/module/itemPrice.module";*/
import { SharedModule } from "./shared/module/shared.module";
import { UsersModule } from "./user/module/user.module";



export const moduleList = [

    ItemModule,
    SharedModule,
    DatabaseModule,
    //ItemPriceModule,
    UsersModule
    
]