import type { NextFunction, Request, Response } from "express";

export const errorHandler = (err: unknown, req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof Error) {
        return res.status(400).json({ success: false, error: err.message })
    }
    console.log("Unexpected error")
    return res.status(500).json({ success: false, message: "unexpected error", error: String(err) })
}