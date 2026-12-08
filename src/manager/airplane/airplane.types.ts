import { Request } from "express";

export interface listAriplaneType extends Request {
    query : {
        count?: string;
    }
}

export interface detailsAirplaneType extends Request{
    params  :{
        air_id : string;
    }
}

export interface createAriplaneType extends Request { 
    body : {
        model_number : string;
        capacity : number;
    }
}

export interface updateAirplaneType extends Request {
    params : {
        air_id : string
    },
    body : {
        capacity : number
    }
}

export interface deleteAirplaneType extends Request {
    params : {
        air_id : string;
    },
}