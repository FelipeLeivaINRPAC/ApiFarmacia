export default interface IValidationMessages {
    response: Response;
}

export interface Response {
    ok:     string;
    welcome: Welcome;
    errors: Errors;
}

export interface Welcome {
    title: string;
    description: string;
}

export interface Errors {
    auth: Auth;
    reservations: Reservations;
    server: Server;
    my_sql: MySql;
}

export interface MySql {
    no_configuration: string;
    no_connection: string;
    unknown: string;
}

export interface Server {
    unknown: string;
    method_not_implemented: string;
    unknown_db_engine: string;
    insuficient_params: string;
}

export interface Reservations {
    not_found: string;
    pdf_generation_failed: string;
}

export interface Id {
    integer:      string;
    invalid_type: string;
    positive:     string;
}

export interface Auth {
    unauthorized: string;
}