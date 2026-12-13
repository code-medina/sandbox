import { DataTypes, Model, type Optional } from 'sequelize';
import {conectionDB } from '../db/database.js';

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  TRANSFER = 'TRANSFER',
  OTHER = 'OTHER',
}

export enum SaleStatus {
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

interface SaleAttributes {
  id: string;
  total: number;
  paymentMethod: PaymentMethod;
  status: SaleStatus;
  notes: string | null;
  userId: string;
}

interface SaleCreationAttributes extends Optional<SaleAttributes, 'id' | 'status' | 'notes'> {}

export class Sale extends Model<SaleAttributes, SaleCreationAttributes> implements SaleAttributes {
  declare id: string;
  declare total: number;
  declare paymentMethod: PaymentMethod;
  declare status: SaleStatus;
  declare notes: string | null;
  declare userId: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Sale.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 },
    },
    paymentMethod: {
      type: DataTypes.ENUM(...Object.values(PaymentMethod)),
      allowNull: false,
      defaultValue: PaymentMethod.CASH,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(SaleStatus)),
      allowNull: false,
      defaultValue: SaleStatus.COMPLETED,
    },
    notes: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
  },
  {
    sequelize:conectionDB,
    tableName: 'sales',
    underscored: true,
  }
);
