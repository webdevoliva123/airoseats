import { Request, Response } from "express";

const httpStatus = require('http-status-codes');

export const authMe = async (req: Request, res: Response) => {
    res.status(httpStatus.OK).json({ message: 'Hello World' });
};