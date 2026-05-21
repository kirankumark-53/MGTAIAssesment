import {model}  from "../llm";
import { DocumentState } from "./state";
import { ContractSchema} from "./schemas/contract";
import { logInfo, logError } from "./utils/logger";
import { createCircuitBreaker } from "./utils/circuitBreaker";
import { routerDocument } from "./router";
import { CLASSIFIER_PROMPT,EXTRACTION_PROMPT,VALIDATION_PROMPT,RISK_PROMPT } from "./utils/prompts";
import { stat } from "fs";
import { retryOpearion } from "./tools/retry";
import { promises } from "dns";
import { log } from "console";
import { ca } from "zod/locales";




export async function OcrAgent(state : DocumentState):Promise<Partial<DocumentState>>  {
    try {
        logInfo("Starting OCR Agent" );
        return {
            extractedText : state.input,
        }}
        catch (error) {
            logError("Error in OCR Agent", error);
            return {
                error : [...(state.error || []), "OCR failed"],
            }
        }
}


export async function ClassifierAgent(state : DocumentState) :Promise<Partial<DocumentState>> {
    try {
        logInfo("Starting Classifier Agent" );
        const response = await retryOpearion(() => model.invoke(`${CLASSIFIER_PROMPT}\n\nDocument Text:\n${state.extractedText}`));
        const rawType = response.content ? response.content.toString() : "";
        const type = rawType.toLowerCase().trim() || "unknown";
        logInfo("Classifier Agent Response", type);
        return {
            documentType: type,
        };
    } catch (error) {
        logError("Error in Classifier Agent", error);
        return {
            documentType : "contract",
            error : [...(state.error || []), "Classification failed"],
        }
    }
}


export async function contractExtractionAgent(state : DocumentState) :Promise<Partial<DocumentState>> {
    try {
        logInfo("Starting Contract Extraction Agent" );
        const extractionFn = async () => {
            const response = await await retryOpearion
            (() => model.invoke(`${EXTRACTION_PROMPT}\n\nDocument Text:\n${state.extractedText}`));
            return response.content.toString();
        }
        const breaker = createCircuitBreaker(extractionFn);
        const rawData = await breaker.fire();
        let parsedData;
        try {
        const cleaned = rawData.replace(/```json/g, "").replace(/```/g, "").trim();
        parsedData = JSON.parse(cleaned);
        } catch (parseError) {
            throw new Error(`Failed to parse extracted data: `);
        }
        const validatedData = parsedData
        logInfo("Contract Extraction Agent Response", validatedData) ;
        const approvalRequired = validatedData.amount.riskLevel?.toLowerCase().includes("high");
        return {
            extractedData : validatedData,
            approvalRequired,
        }}
        catch (error) {
            logError("Error in Contract Extraction Agent", error);
            return {
                error : [...(state.error || []), "Extraction failed"],
            }
        }
}


export async function validationAgent(state : DocumentState) :Promise<Partial<DocumentState>> {
    try {
        logInfo("Starting Validation Agent" );
        const response = await retryOpearion(()=> model.invoke(`${VALIDATION_PROMPT}\n\nExtracted Data:\n${JSON.stringify(state.extractedData)}`) );
        return {
            validationReault : response.content.toString(),
        }}
        catch (error) {
            logError("Error in Validation Agent", error);
            return {
                validationReault : "Validation failed",
                error : [...(state.error || []), "Validation failed"],
            }
        }
}

export async function riskAnalysisAgent(state : DocumentState) :Promise<Partial<DocumentState>> {
    try {
        logInfo("Starting Risk Analysis Agent" );
        const response = await retryOpearion(()=> model.invoke(`${RISK_PROMPT}\n\nExtracted Data:\n${JSON.stringify(state.extractedData)}`) );
        return {
            riskAnalysis : response.content.toString(),
        }}
        catch (error) {
            logError("Error in Risk Analysis Agent", error);
            return {
                riskAnalysis : "Risk analysis failed",
                error : [...(state.error || []), "Risk analysis failed"],
            }
        }
}

export const approvalAgent = async (state: DocumentState): Promise<Partial<DocumentState>> => {
    try {
        logInfo("Starting Approval Agent");

        // If approval is required but hasn't been granted yet
        if (state.approvalRequired && !state.approved) {
            return {
                finalResponse: "Contract requires approval. Please approve the contract.",
            };
        }

        // If it didn't require approval or is already approved
        return {
            approved: true,
        };

    } catch (error) {
        logError("Error in Approval Agent", error);
        return {
            approved: false,
            // Appends the new error to the existing array
            error: [...(state.error || []), "Approval process failed"],
        };
    }
};


export async function finalAgent(state : DocumentState) :Promise<Partial<DocumentState>> {
    try {
        logInfo("Starting Final Agent" );
        const response = await retryOpearion(()=> model.invoke(`create a profession summary : 
            DOCUMENT TYPE : ${state.documentType}
            EXTRACTED DATA : ${JSON.stringify(state.extractedData ,null,2)}

            VALIDATION : ${state.validationReault}
            RISK : ${state.riskAnalysis}
            APPOVED : ${state.approved}
        `) );
        return {
            finalResponse : response.content.toString(),
        }}
        catch (error) {
            logError("Error in Final Agent", error);
            return {
                finalResponse : "Failed to generate final response",
                error : [...(state.error || []), "Final response generation failed"],
            }
        }
}

