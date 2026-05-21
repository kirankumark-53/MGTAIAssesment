
import {graph} from "../../lib/langgraph/graph";
import {extractTextFromPDF} from "../../lib/langgraph/pdf";
import { NextResponse } from 'next/server';
export async function POST(req : Request ){
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;
        if(!file) {
            return new Response(JSON.stringify({error : "No file uploaded"}), {status : 400});
        }
        const buffer = await file.arrayBuffer();
        const nodeBuffer = Buffer.from(buffer as ArrayBuffer)
        const extractedText = await extractTextFromPDF(nodeBuffer);
        const result = await graph.invoke({ input : extractedText});
        return NextResponse.json({
            success : true,
            data : result,
        })
    } catch (error: any) {
        console.error("Error processing file upload", error);
        return NextResponse.json({
            success : false,
            error : error?.message || "Failed to process the uploaded file",
            details: error instanceof Error ? error.stack : JSON.stringify(error),
        }, {status : 500})
    }
}