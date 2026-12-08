import request from "supertest";
import type { Mocked } from "vitest";
import { productService } from "../src/modules/product.service.js";
import { ProductController } from "../src/modules/product.controller.js";
import type { NextFunction, Request, Response } from "express";

describe("Unitest controller with mock service", () => {

    const productMockService: Mocked<typeof productService> = {
        create: vi.fn(),
        list: vi.fn()
    }
    const controller = new ProductController(productMockService);

    // Variables para req, res y next
    let req: Partial<Request>;
    let res: Partial<Response>;
    let next: NextFunction;
    beforeEach(() => {
        vi.clearAllMocks();//limpia todos los mock
        req = { body: {} };
        res = { status: vi.fn().mockReturnThis(), json: vi.fn(), }// cuando express hace res.status().json()en realidad le pasa el mismo res a json, con mockReturnThis indico que para que le pase el mismo objeto res falso si no cuando la aplica json romperia
        next = vi.fn()
    })

    it(" post, create new product ok", async () => {
        //arrange
        const body = { name: "test new product", price: 1111 };
        req.body = body;
        const mockReturn = { ...body, id: 1 };
        productMockService.create.mockResolvedValue(mockReturn);

        //act
        await controller.create(req as Request, res as Response, next as NextFunction)
        //assert
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: "new product",
            data: mockReturn // el objeto que hayas simulado que devuelve el servicio
        });
    })
    it("post create new product failed", async () => {
        //arrange
        const body = { name: "test new product", price: 1111 };
        req.body = body;

        const error = new Error("Error service");
        productMockService.create.mockRejectedValue(error);
        await controller.create(req as Request, res as Response, next as NextFunction)
        expect(res.status).not.toHaveBeenCalled();
        expect(next).toHaveBeenCalledWith(error);



    })
    it("get list of products ok", async () => {
        const list = [{ id: 1, name: "p1", price: 1.1 }, { id: 2, name: "p2", price: 2.1 }]
        productMockService.list.mockResolvedValue(list);
        await controller.list(req as Request, res as Response, next as NextFunction);
        expect(res.status).toHaveBeenCalledWith(200); // <-- toHaveBeenCalledWith en lugar de toBe
        expect(res.json).toHaveBeenCalled();   // <-- Opcional: verifica 
        expect(res.json).toHaveBeenCalledWith({ success: true, message: "list of products", data: list })
    })
})