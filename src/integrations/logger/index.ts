type LogLevel = "debug" | "info" | "warn" | "error";

class Logger {
  private static indentLevel = 0;
  private static instance: Logger;
  private readonly levels: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
  };
  private readonly colors = {
    debug: "\x1b[36m",
    info: "\x1b[0m",
    warn: "\x1b[33m",
    error: "\x1b[31m",
    reset: "\x1b[0m",
    dim: "\x1b[2m",
    arrow: "\x1b[35m",
  };

  static indent(): void {
    Logger.indentLevel++;
  }

  static dedent(): void {
    Logger.indentLevel--;
  }

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }

    return Logger.instance;
  }

  constructor(private defaultLevel: LogLevel = "info") {}

  debug(message: string, metadata?: any) {
    this.log("debug", message, metadata);
  }

  info(message: string, metadata?: any) {
    this.log("info", message, metadata);
  }

  warn(message: string, metadata?: any) {
    this.log("warn", message, metadata);
  }

  error(message: string, metadata?: any) {
    this.log("error", message, metadata);
  }

  private log(level: LogLevel, message: string, meta?: any) {
    if (this.levels[level] < this.levels[this.defaultLevel]) return;

    const indent = "  ".repeat(Logger.indentLevel ?? 0);
    const timestamp =
      new Date().toISOString().split("T")[1]!.slice(0, -1) + " | ";
    const color = this.colors[level] ?? "";
    const reset = this.colors.reset;

    const formattedMessage = `${timestamp}${color}${indent}${message}${reset}`;

    if (meta !== undefined) {
      console.log(formattedMessage, meta);
    } else {
      console.log(formattedMessage);
    }
  }

  indent() {
    Logger.indent();
  }

  dedent() {
    Logger.dedent();
  }
}

export const logger = Logger.getInstance();
