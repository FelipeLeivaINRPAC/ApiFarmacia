import swaggerJSDoc from "swagger-jsdoc";
import path from "path";
import { Config } from "./Config.js";
import { messages } from "./messages.js";

const apisPath = path.join(process.cwd(), "src/infrastructure/http/routes/*.{js,ts}");
const schemasPath = path.join(process.cwd(), "src/infrastructure/swagger/**/*.{js,ts}");

const title = messages.response.welcome.title + ' - ' + Config.setup.environment;
const url = '/';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title,
      version: "1.0.0",
      description: messages.response.welcome.description
    },
    servers: [
      {
        url,
        description: `The service is active`
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    security: [{ bearerAuth: [] }]
  },
  apis: [apisPath, schemasPath]
});