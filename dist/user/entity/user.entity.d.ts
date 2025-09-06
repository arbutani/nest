import { Model } from "sequelize-typescript";
export declare class Users extends Model<Users> {
    id: string;
    name: string;
    email: string;
    mobile: string;
    password: string;
    type: number;
    createdAt: Date;
    updatedAt: Date;
}
