/* eslint-disable prettier/prettier */
import { Column, CreatedAt, DataType, Model, Table, UpdatedAt } from "sequelize-typescript";

@Table({
    tableName: 'item_price',
    timestamps: false,
})
export class ItemPrice extends Model<ItemPrice> {
    @Column({   
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
        allowNull: false,
    })
    declare id: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        defaultValue: 0,
    })
    price: number;

    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    item_id: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    description: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    pic: string;

    @Column({
        type: DataType.DATE,
        allowNull: false,
    })
    price_date: Date;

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