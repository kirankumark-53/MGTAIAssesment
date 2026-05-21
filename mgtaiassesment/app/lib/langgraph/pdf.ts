import { getDocument } from "pdfjs-dist/legacy/build/pdf";
import pdfParse from "pdf-parse-fixed";

async function extractWithPdfJs(buffer: Buffer): Promise<string> {
  const data = new Uint8Array(buffer);
  const loadingTask = getDocument({ data, disableWorker: true });
  const pdf = await loadingTask.promise;

  let fullText = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map((item: any) => item.str || "").join(" ");
    fullText += `${pageText}\n\n`;
  }

  await pdf.destroy?.();
  return fullText.trim();
}

async function extractWithPdfParse(buffer: Buffer): Promise<string> {
  const data = await pdfParse(buffer);
  return data.text || "";
}

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    return await extractWithPdfJs(buffer);
  } catch (firstError: any) {
    console.warn("pdfjs-dist extraction failed, falling back to pdf-parse-fixed:", firstError);

    try {
      return await extractWithPdfParse(buffer);
    } catch (secondError: any) {
      console.error("All PDF extraction attempts failed:", {
        firstError,
        secondError,
      });

      const error = new Error(
        `PDF extraction failed: ${secondError?.message || secondError || "unknown error"}`
      );
      ;(error as any).details = {
        pdfjsError: firstError?.message || String(firstError),
        pdfParseError: secondError?.message || String(secondError),
      };
      throw error;
    }
  }
}
