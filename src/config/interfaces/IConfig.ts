export default interface IConfig {
    bcrypt: {
        salt: number,
    },
    aes: {
        algorithm: string,
        key: string,
        iv: string
    },
    database: {
        engine: string,
        mysql: {
            host: string,
            user: string,
            password: string,
            port: number,
            database: string
        }
    }
    graylog: {
        host: string,
        port: number
    },
    jwt: {
        publicKey: string,
    }
    setup: {
        api_base_url: string,
        cors_allowed_origins: string[]
        environment: string,
        lang: string,
        port: number,
    }
}