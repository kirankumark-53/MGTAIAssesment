import CircuitBreaker from "opossum";

export function createCircuitBreaker<T> (fn : (...args : any[]) => Promise<T>) {
 return new CircuitBreaker(fn, {
    timeout : 5000,
    errorThresholdPercentage : 50,
    resetTimeout : 30000,
 })
}