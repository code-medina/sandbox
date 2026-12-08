import type { NextFunction, Response, Request } from "express";
import { productService } from "./product.service.js";
type ProductserviceType = typeof productService;
export class ProductController {
    readonly service: ProductserviceType;
    constructor(service: ProductserviceType) {
        this.service = service;
    }
    async create(req: Request, res: Response, next: NextFunction) {
        try {

            const data = req.body;
            const newProduct = await this.service.create(data);
            return res.status(201).json({ success: true, message: "new product", data: newProduct });
        } catch (error) {
            next(error)
        }
    }
    async list(req: Request, res: Response, next: NextFunction) {
        try {

            const listProduct = await this.service.list();
            return res.status(200).json({ success: true, message: "list of products", data: listProduct })
        } catch (error) {
            next(error)
        }
    }
}
export const productController = new ProductController(productService);