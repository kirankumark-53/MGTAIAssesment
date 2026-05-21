export function logInfo(message: string, data?: any) {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`,data? JSON.stringify(data) : '');
}

export function logError(message: string, error?: any) {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`,error? JSON.stringify(error) : '');
}