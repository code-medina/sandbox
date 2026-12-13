import { DataTypes, Model, type Optional } from 'sequelize';
import { conectionDB } from '../db/database.js';

export enum MovementType {
    IN = 'IN',               // Ingreso de mercadería
    OUT = 'OUT',             // Salida por venta
    ADJUSTMENT = 'ADJUSTMENT', // Ajuste manual de inventario
}

interface StockMovementAttributes {
    id: string;
    productId: string;
    userId: string;
    type: MovementType;
    quantity: number; // Positivo para entradas, negativo para salidas
    reason: string | null;
}

interface StockMovementCreationAttributes extends Optional<StockMovementAttributes, 'id' | 'reason'> { }

export class StockMovement
    extends Model<StockMovementAttributes, StockMovementCreationAttributes>
    implements StockMovementAttributes {
    declare id: string;
    declare productId: string;
    declare userId: string;
    declare type: MovementType;
    declare quantity: number;
    declare reason: string | null;
    declare readonly createdAt: Date;
    declare readonly updatedAt: Date;
}

StockMovement.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        productId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: { model: 'products', key: 'id' },
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: { model: 'users', key: 'id' },
        },
        type: {
            type: DataTypes.ENUM(...Object.values(MovementType)),
            allowNull: false,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        reason: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
    },
    {
        sequelize: conectionDB,
        tableName: 'stock_movements',
        underscored: true,
    }
);
