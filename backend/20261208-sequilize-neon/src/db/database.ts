import { Sequelize, DataTypes } from 'sequelize';
const DATABASE_URL=process.env.DATABASE_URL;
if(!DATABASE_URL) throw new Error("DATABASE ENV IS REQUIRED");

export const conectionDB = new Sequelize(DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: {
        ssl: { require: true, rejectUnauthorized: false },
    },
});