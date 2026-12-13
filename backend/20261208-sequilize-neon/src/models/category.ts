import { DataTypes, Model, type Optional } from 'sequelize';
import { conectionDB } from '../db/database.js';

interface CategoryAttributes {
    id: string;
    name: string;
    description: string | null;
    isActive: boolean;
}

interface CategoryCreationAttributes extends Optional<CategoryAttributes, 'id' | 'description' | 'isActive'> { }

export class Category extends Model<CategoryAttributes, CategoryCreationAttributes> implements CategoryAttributes {
    declare id: string;
    declare name: string;
    declare description: string | null;
    declare isActive: boolean;
    declare readonly createdAt: Date;
    declare readonly updatedAt: Date;
}

Category.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        sequelize: conectionDB,
        tableName: 'categories',
        underscored: true,
    }
);
