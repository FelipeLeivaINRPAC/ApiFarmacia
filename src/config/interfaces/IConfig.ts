export default interface IConfig {
    bcrypt: {
        salt: number,
    },
    aes: {
        algorithm: string,
        key: string,
        iv: string
    },
    graylog: {
        host: string,
        port: number
    },
    jwt: {
        publicKey: string,
        privateKey: string,
    }
    setup: {
        api_base_url: string,
        cors_allowed_origins: string[]
        environment: string,
        lang: string,
        port: number,
    }
    sql_server: {
        server: string,
        database: string,
        user: string,
        password: string
    } | null,
}