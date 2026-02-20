export default interface IMessage {
    validation: Validation;
    response: Response;
}

export interface Response {
    ok: string;
    welcome: Welcome;
    errors: Errors;
}

export interface Welcome {
    description: string;
    title: string;
}

export interface Errors {
    aes: AES;
    auth: Auth;
    jwt: Jwt;
    server: Server;
}

export interface Auth {
    forbidden: string;
    unauthorized: string;
}

export interface AES {
    wrong_decoded: string;
}

export interface Jwt {
    expired: string;
    invalid_token: string;
}

export interface Server {
    invalid_body: string;
    route_not_found: string;
    unknown: string;
}

export interface Validation {
    article: Article;
    categoryArticle: CategoryArticle;
    categoryWarehouse: CategoryWarehouse;
    unitMeasure: UnitMeasure;
    warehouse: Warehouse;
}

export interface Article {
    not_found: string;
}

export interface CategoryArticle {
    not_found: string;
}

export interface CategoryWarehouse {
    not_found: string;
}

export interface UnitMeasure {
    not_found: string;
}

export interface Warehouse {
    not_found: string;
}