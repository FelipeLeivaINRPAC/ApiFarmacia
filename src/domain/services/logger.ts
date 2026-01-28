import { appendFile, mkdir } from "fs/promises";
import path from "path";

export const actionLogger = {
    error: "ERROR",
    success: "SUCCESS",
    info: "INFO"
} as const;

export type IActionLogger = typeof actionLogger[keyof typeof actionLogger];

interface ILogger {
    action: IActionLogger;
    message: string;
}

export class Logger {
    private static logsDir = path.join(process.cwd(), "logs");

    static async create({ action, message }: ILogger): Promise<void> {
        const now = new Date();

        const dateStamp = now.toISOString().split("T")[0]; // YYYY-MM-DD
        const timeStamp = now.toISOString();               // 2025-12-05T18:50:40.123Z

        const logFile = path.join(this.logsDir, `${dateStamp}.log`);
        const content = `${timeStamp}\t${action}\t${message}\n`;

        // Ensure logs directory exists
        await mkdir(this.logsDir, { recursive: true });

        // Append log line
        await appendFile(logFile, content, "utf8");
    }
}
