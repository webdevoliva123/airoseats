import { Response } from "express"
const { cityTabel } = require("../../database/repositories")
const { Logger, DBConnection } = require("../../configs")
const httpStatus = require("http-status-codes")
import { listCitiesType, detailsCitiesType, createCitiesType, updateCitiesType, deleteCitiesType } from "./city.type"
const { common } = require("../../utils")
import { eq, or } from "drizzle-orm"


export const listingCities = async (req: listCitiesType, res: Response) => {
    try {
        const count = Number(req.query?.count ?? -1);

        console.log(count)

        const response = count < 0 ? await DBConnection.db.select({
            cty_id: cityTabel.id,
            name: cityTabel.name,
            code: cityTabel.code
        }).from(cityTabel) : await DBConnection.db.select({
            cty_id: cityTabel.id,
            name: cityTabel.name,
            code: cityTabel.code
        }).from(cityTabel).limit(count);

        return res.status(httpStatus.OK).json({
            success: true,
            data: {
                list: response,
                count: response.length
            },
            message: `Cities List Fetch Sucessfully!`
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

export const detailsCities = async (req: detailsCitiesType, res: Response) => {
    try {
        const { cty_id } = req.params;

        const [cities_details] = await DBConnection.db.select({
            cty_id: cityTabel.id,
            name: cityTabel.name,
            code: cityTabel.code
        }).from(cityTabel).where(eq(cityTabel.id, cty_id)).limit(1)

        if (!cities_details) {
            return res.status(httpStatus.NOT_FOUND).json({
                success: false,
                data: {},
                message: `Cities ${cty_id} details not found.`,
            })
        }

        return res.status(httpStatus.OK).json({
            success: true,
            data: cities_details,
            message: `Cities ${cty_id} Fetch Successfully!`
        })
    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Finding Data.",
            error
        })
    }
}

export const createCities = async (req: createCitiesType, res: Response) => {
    try {
        const { code, name } = req.body;

        const parseSafeCode = code.toUpperCase()
        const parseSafeName = common.makeTitleCase(name)

        const [existing_details] = await DBConnection.db.select().from(cityTabel).where(or(eq(cityTabel.code, parseSafeCode),eq(cityTabel.name,parseSafeName))).limit(1);


        if (existing_details) {
            return res.status(httpStatus.NOT_ACCEPTABLE).json({
                success: false,
                data: {},
                message: `Cities ${parseSafeCode} Code or ${parseSafeName} Name alreay exists.`,
            })
        }


        const response = await DBConnection.db.insert(cityTabel).values({
            code: parseSafeCode,
            name: parseSafeName
        }).returning()

        return res.status(httpStatus.OK).json({
            success: true,
            data: response,
            message: `Cities ${`name`} Created Successfully!`
        })
    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Creating Data.",
            error
        })
    }
}

export const modifyCities = async (req: updateCitiesType, res: Response) => {
    try {
        const { cty_id } = req.params;
        const { code, name } = req.body;

        const [cities_details] = await DBConnection.db.select().from(cityTabel).where(eq(cityTabel.id, cty_id)).limit(1);

        if (!cities_details) {
            return res.status(httpStatus.NOT_FOUND).json({
                success: false,
                data: {},
                message: `Cities ${cty_id} details not found.`,
            })
        }

        const response = await DBConnection.db.update(cityTabel).set({
            code: code.toUpperCase(),
            name: common.makeTitleCase(name),
            last_modified: new Date()
        }).where(eq(cityTabel.id, cty_id)).returning()

        return res.status(httpStatus.OK).json({
            success: true,
            data: response,
            message: `Cities ${cty_id} details update Successfully!.`
        })

    } catch (error) {
        console.log(error)
        Logger.error(`Something Went Wrong : ${error}`)
        return res.status(httpStatus.OK).json({
            success: false,
            data: {},
            message: "Something Went Wrong While Modifying Data.",
            error
        })
    }
}

export const deleteCities = async (req: deleteCitiesType, res: Response) => {
    try {

        const { cty_id } = req.params;
        const [cities_details] = await DBConnection.db.select().from(cityTabel).where(eq(cityTabel.id, cty_id)).limit(1);

        if (!cities_details) {
            return res.status(httpStatus.NOT_FOUND).json({
                success: false,
                data: {},
                message: `Cities ${cty_id} details not found.`,
            })
        }

        const response = await DBConnection.db.delete(cityTabel).where(eq(cityTabel.id,cty_id)).returning();


        return res.status(httpStatus.OK).json({
            success: true,
            data: response,
            message: `Cities ${cty_id} details deleted Successfully!.`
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