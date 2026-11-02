export const getErrorMessage = (error: unknown): string => (error instanceof Error ? error.message || error.name : String(error));
