import { Config } from "./Config.js";
import es from "./lang/es.json" with { type: "json" };
import type IValidationMessages from "./interfaces/IValidationMessages.js";

const messagesByLang: Record<string, IValidationMessages> = {
    es,
};

export const messages = messagesByLang[Config.setup.lang] || es;
