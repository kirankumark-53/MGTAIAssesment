export interface DocumentState {
    input? : string;
    extractedText? : string;
    documentType? : string;
    extractedData? : any;
    validationReault?: string;
    riskAnalysis?: string;
    approvalRequired? : boolean;
    approved?: boolean;
    finalResponse?: string;
    error? : string[];
    retries? : number;
}