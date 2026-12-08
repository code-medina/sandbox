import express, { type NextFunction, type Response, type Request } from "express";

const app: express.Application = express();

app.use(express.json());

app.get("/products", (req: Request, res: Response, next: NextFunction) => {
    return res.status(200).json({
        success: true, message: "List products", data: [
            { id: 1, name: "prod1", price: 10.3 },
            { id: 2, name: "prod2", price: 20.3 }
        ]
    })
})
app.post("/products", (req: Request, res: Response, next: NextFunction) => {
    const { name, price } = req.body;
    if (!name || !price) return res.status(400).json({ success: false, message: "Failed create product" })

    if (Number.isNaN(parseFloat(price))) return res.status(400).json({ success: false, message: "price invalid" });

    return res.status(201).json({ success: true, message: "new product" })

})

export default app;