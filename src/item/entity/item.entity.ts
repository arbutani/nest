/* eslint-disable prettier/prettier */
import { Column, CreatedAt, DataType, Model, Table, UpdatedAt } from "sequelize-typescript";


@Table({
    tableName: 'item',
    timestamps: false,
})
export class Item extends Model<Item> {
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
    categories: string;

    @Column({    
        type: DataType.NUMBER,
        allowNull: false,
    })
    price: number;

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