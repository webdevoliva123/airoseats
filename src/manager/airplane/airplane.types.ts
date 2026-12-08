import { Request } from "express";

export interface createAriplaneType extends Request { 
    body : {
        model_number : string;
        capacity : number;
    }
}

export interface updateAirplaneType extends Request {
    params : {
        model_number : string
    },
    body : {
        capacity : number
    }
}

export interface listAriplaneType extends Request {
    query : {
        count?: string;
    }
}

export interface deleteAirplaneType extends Request {
    params : {
        model_number : string;
    },
}