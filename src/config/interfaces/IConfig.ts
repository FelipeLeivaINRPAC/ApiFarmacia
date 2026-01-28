export default interface IConfig {
    aes: {
        algorithm: string,
        key: string,
        iv: string
    },
    bcrypt: {
        salt: number
    },
    mysql: {
        host: string,
        database: string,
        user: string,
        password: string
    },
    external_services: {
        api_authentication: {
            url: string,
            api_key: string
        }
    },
    setup: {
        api_base_url: string,
        cors_allowed_origins: string[],
        lang: string,
        port: number,
    }
}