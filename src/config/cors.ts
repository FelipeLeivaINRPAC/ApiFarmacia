import cors from "cors";
import type { CorsOptions } from "cors";
import { Config } from "./Config.js";

const allowedOrigins = Config.setup.cors_allowed_origins;

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error(`CORS blocked origin: ${origin}`));
  },

  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With"
  ],
  exposedHeaders: ["Authorization"],
  maxAge: 86400
};

export const corsMiddleware = cors(corsOptions);