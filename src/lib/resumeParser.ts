import mammoth from "mammoth";

export async function extractResumeText(file: File): Promise<string> {
  const fileName = file.name.toLowerCase();

  if (fileName.endsWith(".docx")) {
    return extractDocxText(file);
  }

  if (fileName.endsWith(".txt")) {
    return extractTxtText(file);
  }

  if (fileName.endsWith(".pdf")) {
    throw new Error("PDF parsing will be added next. Please use DOCX for now.");
  }

  throw new Error("Unsupported file type. Please upload DOCX, PDF, or TXT.");
}

async function extractDocxText(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();

  const result = await mammoth.extractRawText({
    arrayBuffer,
  });

  return cleanResumeText(result.value);
}

async function extractTxtText(file: File): Promise<string> {
  const text = await file.text();
  return cleanResumeText(text);
}

function cleanResumeText(text: string): string {
  return text
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}