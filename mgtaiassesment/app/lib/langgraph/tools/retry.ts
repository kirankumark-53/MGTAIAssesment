import pRetry from "p-retry";

export async function retryOpearion<T>(fn : () => Promise<T>, ) : Promise<T> {
    return pRetry(fn, {
        retries : 3,
       factor : 2,
         minTimeout : 1000,
         maxTimeout : 5000,
            onFailedAttempt : (error) => {
                console.log(`Attempt ${error.attemptNumber} failed. There are ${error.retriesLeft} retries left.`)
            }
        });
    }