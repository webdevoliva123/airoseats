import { Response } from "express"
import { createAriplaneType, updateAirplaneType, listAriplaneType, deleteAirplaneType, detailsAirplaneType } from "./airplane.types"
import { eq } from "drizzle-orm"
const httpStatus = require("http-status-codes")
const { DBConnection } = require("../../configs")
const { airplaneTable } = require("../../database/repositories")

const { Logger } = require("../../configs")


export const listAirplane = async (req: listAriplaneType, res: Response) => {
    try {
        const list_count = Number(req.query?.count ?? -1)

        const response = list_count < 0 ? await DBConnection.db.select({
            air_id: airplaneTable.id,
            model_number: airplaneTable.model_number,
            capacity: airplaneTable.capacity
        }).from(airplaneTable) : await DBConnection.db.select({
            air_id: airplaneTable.id,
            model_number: airplaneTable.model_number,
            capacity: airplaneTable.capacity
        }).from(airplaneTable).limit(list_count)

        return res.status(httpStatus.OK).json({
            success: true,
            data: {
                list: response,
                count: response.length
            },
            message: `Airplane List Fetch Sucessfully!`
        })

    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Fetching Data.",
            error
        })
    }
}

export const detailsAirplane = async (req: detailsAirplaneType, res: Response) => {
    try {
        const air_id = req.params.air_id

        const [airplane_detail] = await DBConnection.db.select().from(airplaneTable).where(eq(
            airplaneTable.id,
            air_id
        )).limit(1)

        if (!airplane_detail) {
            return res.status(httpStatus.NOT_FOUND).json({
                success: false,
                data: {},
                message: `Airplane ${air_id} details not found.`,
            })
        }

        return res.status(httpStatus.OK).json({
            success: true,
            data: airplane_detail,
            message: `Airplane ${air_id} Fetch Successfully!`
        })

    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Fetching Data.",
            error
        })
    }
}

export const createAirplane = async (req: createAriplaneType, res: Response) => {
    try {

        const { capacity, model_number } = req.body


        const response = await DBConnection.db
            .insert(airplaneTable)
            .values({
                model_number,
                capacity
            })
            .returning();

        return res.status(httpStatus.OK).json({
            success: true,
            data: response,
            message: `Airplane ${model_number} Created Successfully!`
        })
    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Createing Data.",
            error
        })
    }
}

export const updateAirplane = async (req: updateAirplaneType, res: Response) => {
    try {
        const air_id = req.params.air_id
        const capacity = req.body.capacity

        const [airplane_detail] = await DBConnection.db.select().from(airplaneTable).where(eq(
            airplaneTable.id,
            air_id
        )).limit(1)

        if (!airplane_detail) {
            return res.status(httpStatus.NOT_FOUND).json({
                success: false,
                data: {},
                message: `Airplane ${air_id} details not found.`,
            })
        }

        const response = await DBConnection.db.update(airplaneTable).set({ capacity, last_modified: new Date() }).where(eq(
            airplaneTable.id,
            air_id
        )).returning()

        return res.status(httpStatus.OK).json({
            success: true,
            data: response,
            message: `Airplane ${air_id} details update Successfully!.`
        })

    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Updating Data.",
            error
        })
    }
}

export const deleteAirplane = async (req: deleteAirplaneType, res: Response) => {
    try {
        const air_id = req.params.air_id

        const [airplane_detail] = await DBConnection.db.select().from(airplaneTable).where(eq(
            airplaneTable.id,
            air_id
        )).limit(1)

        if (!airplane_detail) {
            return res.status(httpStatus.NOT_FOUND).json({
                success: false,
                data: {},
                message: `Airplane ${air_id} details not found.`,
            })
        }

        const response = await DBConnection.db.delete(airplaneTable).where(eq(
            airplaneTable.id,
            air_id
        )).returning()

        return res.status(httpStatus.OK).json({
            success: true,
            data: response,
            message: `Airplane ${air_id} details deleted Successfully!.`
        })


    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Deleting Data.",
            error
        })
    }
}