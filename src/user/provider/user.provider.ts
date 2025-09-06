/* eslint-disable prettier/prettier */

import { Users } from "../entity/user.entity";


export const userProvider = [
    {
        provide: 'USER_REPOSITORY',
        useValue: Users,
    },
];