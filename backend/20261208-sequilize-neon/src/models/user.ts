import { DataTypes, Model, type Optional } from 'sequelize';
import { conectionDB } from '../db/database.js';

export enum UserRole {
  ADMIN = 'ADMIN',
  SELLER = 'SELLER',
}

interface UserAttributes {
  id: string; // Mismo UUID generado por Neon Auth
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
}

interface UserCreationAttributes extends Optional<UserAttributes, 'role' | 'isActive'> {}

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: string;
  declare email: string;
  declare name: string;
  declare role: UserRole;
  declare isActive: boolean;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false, // No lleva defaultValue porque viene de Neon Auth
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM(...Object.values(UserRole)),
      allowNull: false,
      defaultValue: UserRole.SELLER,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize:conectionDB,
    tableName: 'users',
    underscored: true,
  }
);
