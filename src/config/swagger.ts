import swaggerJSDoc from "swagger-jsdoc";
import path from "path";
import { messages } from "./validationMessages.js";

const apisPath = path.join(process.cwd(), "src/server/routes/**/*.{js,ts}");
const schemasPath = path.join(process.cwd(), "src/server/swagger/schemas/**/*.{js,ts}");

const url = '/';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: messages.response.welcome.title,
      version: "1.0.0",
      description: messages.response.welcome.description
    },
    servers: [
      {
        url,
        description: `Server API Visor Clínico`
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