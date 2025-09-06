/* eslint-disable prettier/prettier */
import { Column, CreatedAt, DataType, Model, Table, UpdatedAt } from "sequelize-typescript";


@Table({
    tableName: 'user',
    timestamps: false,
})
export class Users extends Model<Users> {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
        allowNull: false,
    })
    declare id: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    mobile: string;

    @Column({    
        type: DataType.STRING,
        allowNull: false,
    })
    password: string;

    @Column({    
        type: DataType.NUMBER,
        allowNull: false,
    })
    type: number;

    @CreatedAt
    @Column({
        field: 'created_at',
        type: DataType.DATE,
        allowNull: false,
    })
    declare createdAt: Date;

    @UpdatedAt
    @Column({
        field: 'updated_at',
        type: DataType.DATE,
        allowNull: false,
    })
    declare updatedAt: Date;
}