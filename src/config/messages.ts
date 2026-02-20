import { Config } from "./Config.js";
import es from "./lang/es.json" with { type: "json" };
import type IMessage from "./interfaces/IMessage.js";

const messagesByLang: Record<string, IMessage> = {
    es: es,
};

export const messages = messagesByLang[Config.setup.lang] || es;
