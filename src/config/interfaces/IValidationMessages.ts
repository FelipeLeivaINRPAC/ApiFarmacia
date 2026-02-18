export default interface IValidationMessages {
    validatorSchema: ValidatorSchema;
    response:        Response;
}

export interface Response {
    ok:     string;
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
    account: BaseResponse;
    service: BaseResponse;
    permission: BaseResponse;
    role: BaseResponse;
    server: Server;
    sql_server: SqlServer;
    user: User;
}

export interface AES {
    wrong_decoded: string;
}

export interface Auth {
    unauthorized: string;
    invalid_body: string;
    forbidden: string;
}

export interface Jwt {
    invalid_token: string;
    no_data: string;
    expired: string;
}

export interface BaseResponse {
    error_create: string;
    error_update: string;
    not_found: string;
    repeated: string;
    get_records: string;
}

export interface Server {
    unknown: string;
    method_not_implemented: string;
    unknown_db_engine: string;
    insuficient_params: string;
}

export interface SqlServer {
    no_configuration: string;
    no_connection: string;
    unknown: string;
}

export interface User {
    account_disabled: string;
    error_create: string;
    error_update: string;
    not_found: string;
    repeated: string;
    get_records: string;
}

export interface ValidatorSchema {
    birthdate: birthdate;
    dv:       Dv;
    email:    Email;
    first_lastname: Name;
    hash: Hash;
    name:     Name;
    password: Name;
    rut:      Rut;
    second_lastname: Name;
    shared: Shared;
    permission: Permission;
}

export interface Shared {
    id: Id;
    idRole: IdRole;
    created_at: Dates;
    updated_at: Dates;
    name: Name;
    description: Description;
}

export interface IdRole {
    required: string;
}

export interface Description {
    required:     string;
    invalid_type: string;
    min:          string;
}

export interface Id {
    integer:      string;
    invalid_type: string;
    positive:     string;
    required: string;
}

export interface Dates {
    format_error: string;
}

export interface Permission {
    code: Code;
    description: Description;
    service: Service;
}

export interface Service {
    min: string;
    required: string;
}

export interface Description {
    required:     string;
    invalid_type: string;
    min:          string;
}

export interface Code {
    required:     string;
    invalid_type: string;
    min:          string;
}

export interface birthdate {
    required:       string;
    invalid_type:   string;
    invalid_format: string;
}

export interface Dv {
    required:     string;
    invalid_type: string;
    length:       string;
}

export interface Email {
    required:     string;
    invalid_type: string;
    invalid:      string;
}

export interface Name {
    required:     string;
    invalid_type: string;
    min:          string;
}

export interface Rut {
    required:     string;
    invalid_type: string;
    integer:      string;
    positive:     string;
}

export interface Hash {
    invalid_type: string;
    min:          string;
    required:     string;
}
