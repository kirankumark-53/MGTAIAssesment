import { isValueExpired } from "next/dist/client/components/segment-cache/cache-map"

export const CLASSIFIER_PROMPT = `
classify this document. 
Rules:
 - Return ONLY one Value
 - No explanation 
 - No Punctuation
 Allowed Values: 
 contract,
 invoice,
 resume
`;

export const EXTRACTION_PROMPT = `
extarct contract information from theis document.
return only valid JSON, no explantion.
JSON Fields :
-vendor(string) : Companey name
-amount(string) : Doller amount 
-startDate(string) : YYYY-MM-DD format
-endDate(string) : YYYY-MM-DD format
-riskLevel(string) : "low", "medium", "high"
`;

export const VALIDATION_PROMPT = `
validate the extracted data,
check :
- missing fields
_invalid dates
-Empty values
return professional validation summary
`;

export const RISK_PROMPT = `
analyse risk in this contact.
check ;
- Finacial risk 
- Legal risk
- Compliance risk
return concise analysis
`;

