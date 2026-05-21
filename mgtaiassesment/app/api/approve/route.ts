import { NextResponse
 } from "next/server";
 import { graph } from "../../lib/langgraph/graph";

 export async function POST(req : Request) {
    try {
       const body = await req.json();
       const result = await graph.invoke({ ...body, approved : true});
         return NextResponse.json({
          success : true,
          data : result,
         })
     } catch (error) {
        console.error("Error in approval route", error);
        return NextResponse.json({
          success : false,
          error : "Failed to process approval",
        }, {status : 500})
     }
 }