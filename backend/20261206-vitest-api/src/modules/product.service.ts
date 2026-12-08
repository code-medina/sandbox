import { products } from "../db/products.js";

export class ProductService {
    async create(data: { name: string, price: number }) {
        console.log(data);
        const id = products.length + 1;
        const newProduct = { name: data.name, price: data.price, id };
        products.push(newProduct)
        return newProduct;

    }
    async list() {
        return products;
    }
}
export const productService = new ProductService();