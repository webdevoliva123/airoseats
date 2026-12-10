import { Request } from "express";

export interface listCitiesType extends Request {
    query : {
        count?: string;
    }
}

export interface detailsCitiesType extends Request{
    params  :{
        cty_id : string;
    }
}

export interface createCitiesType extends Request { 
    body : {
        name : string;
        code : string;
    }
}

export interface updateCitiesType extends Request {
    params : {
        cty_id : string
    },
    body : {
        name : string,
        code : string
    }
}

export interface deleteCitiesType extends Request {
    params : {
        cty_id : string;
    },
}