/* eslint-disable prettier/prettier */

import { ItemPrice } from "../entity/itemPrice.entity";


export const itempriceProvider = [
    
    {
        provide: 'ITEM_PRICE_REPOSITORY',
        useValue: ItemPrice,
    }
];
  