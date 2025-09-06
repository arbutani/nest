/* eslint-disable prettier/prettier */
import { Item } from "../entity/item.entity";


export const itemProvider = [
    {
        provide: 'ITEM_REPOSITORY',
        useValue: Item,
    }
]