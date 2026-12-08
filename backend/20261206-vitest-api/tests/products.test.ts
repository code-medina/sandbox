import request from "supertest";
import { describe, it, expect } from 'vitest';
import app from '../src/appBasic.js';

describe("/products", () => {
    it("get products", async () => {
        const res = await request(app).get("/products");
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body.data)).toBe(true);
    })
    it("post product ok",async()=>{
        const body={name:"mock test",price:20.5}
        const res= await request(app).post("/products").send(body);
        expect(res.status).toBe(201);
        expect(res.body.success).toBe(true);
    
    })
    it("post product failed",async()=>{
        const body={name:"mock test",price:"t20.5"}
        const res= await request(app).post("/products").send(body);
        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
    
    })
})