import { StateGraph,START,END
 } from "@langchain/langgraph";
 import { OcrAgent,ClassifierAgent,contractExtractionAgent,
    riskAnalysisAgent,validationAgent,approvalAgent,finalAgent
  } from "./agent";
 import {routerDocument} from "./router";
 import { DocumentState
  } from "./state";


const workflow = new StateGraph<DocumentState>({
channels : {
    input : null,
    extractedText : null,
    documentType : null,
    extractedData : null,
    validationReault : null,
    riskAnalysis : null,
    approvalRequired : null,
    approved : null,
    error : null,
    retries : null,
},
});
    workflow.addNode("ocrAgent", OcrAgent);
    workflow.addNode("classifierAgent", ClassifierAgent);
    workflow.addNode("contractExtractionAgent", contractExtractionAgent);
    workflow.addNode("validationAgent", validationAgent);
    workflow.addNode("riskAnalysisAgent", riskAnalysisAgent);
    workflow.addNode("approvalAgent", approvalAgent);
    workflow.addNode("finalAgent", finalAgent);
    workflow.addEdge(START as any, "ocrAgent" as any);
    workflow.addEdge("ocrAgent" as any, "classifierAgent" as any);
  workflow.addConditionalEdges("classifierAgent" as any, 
    (state) => routerDocument(state),
    ({
        "contract" : "contractExtractionAgent",
        "unknown": "finalAgent",
    } as any)
    );
    workflow.addEdge("contractExtractionAgent" as any, "validationAgent" as any);
    workflow.addEdge("contractExtractionAgent" as any, "riskAnalysisAgent" as any);
    workflow.addEdge("validationAgent" as any, "approvalAgent" as any);
    workflow.addEdge("riskAnalysisAgent" as any, "approvalAgent" as any);
    workflow.addConditionalEdges("approvalAgent" as any,
    (state) => {
        if(state.approvalRequired && !state.approved) {
            return "pending";
        }
        return "approved";
    },
    ({
        "pending" : END,
        "approved" : "finalAgent",
    } as any),
    );
workflow.addEdge("finalAgent" as any, END as any);
export const graph = workflow.compile();

      