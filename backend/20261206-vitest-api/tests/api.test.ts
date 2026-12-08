import request from "supertest";
import fullApp from "../src/app.js";


describe("fullApi", () => {

    it("get /api/products list of products", async () => {
        //act
        const response = await request(fullApp).get("/api/products");
        //assert
        expect(response.status).toBe(200)
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    })
    it("post /products create producto", async () => {
        //arrage
        const body = { name: "new product", price: 55 }
        //act
        const response = await request(fullApp).post("/api/products").send(body);
        //assert
        expect(response.status).toBe(201);
        expect(response.body.data).toHaveProperty("id")

    })
})