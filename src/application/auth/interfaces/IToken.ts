export interface IPayloadService {
    name: string;
}

export interface IPayloadUser {
    name: string,
    firstLastname: string
    secondLastname: string
    email: string
}

export interface IToken {
    accessToken: string,
    refreshToken: string,
    account: IPayloadService | IPayloadUser
}