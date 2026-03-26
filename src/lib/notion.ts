import { Client } from "@notionhq/client";
import { PageObjectResponse, PartialPageObjectResponse, PartialDatabaseObjectResponse, DatabaseObjectResponse } from "@notionhq/client/build/src/api-endpoints";

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const DATABASE_ID = process.env.DATABASE_ID as string;

export interface Project {
  id: string;
  name: string;
  clientName: string;
  status: string;
  progress: number;
  totalAmount: number;
  amountReceived: number;
  pendingAmount: number;
  startDate: string | null;
  endDate: string | null;
  files: Array<{ name: string; url: string }>;
  notesUrl?: string; // We'll just link to the notion page or render later
  rawUrl: string;
}

export const getProjects = async (): Promise<Project[]> => {
  if (!DATABASE_ID || !process.env.NOTION_API_KEY) {
    console.warn("Missing Notion API Key or Database ID");
    return [];
  }

  const response = await fetch(`https://api.notion.com/v1/databases/${DATABASE_ID}/query`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.NOTION_API_KEY}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json'
    }
  }).then(res => res.json());

  return response.results.map((page: any) => {
    // Assert type to access properties directly
    const p = page as PageObjectResponse;
    const props = p.properties;

    // Helper functions to safely extract generic fields without deeply hardcoded types
    const extractTitle = (prop: any) => prop?.title?.[0]?.plain_text || "Untitled";
    const extractText = (prop: any) => prop?.rich_text?.[0]?.plain_text || "";
    const extractSelect = (prop: any) => prop?.select?.name || "Unknown";
    const extractNumber = (prop: any) => typeof prop?.number === "number" ? prop.number : 0;
    const extractFormula = (prop: any) => typeof prop?.formula?.number === "number" ? prop.formula.number : 0;
    const extractDateStart = (prop: any) => prop?.date?.start || null;
    const extractDateEnd = (prop: any) => prop?.date?.end || null;
    const extractFiles = (prop: any) => {
      if (!prop?.files) return [];
      return prop.files.map((file: any) => ({
        name: file.name,
        url: file.file?.url || file.external?.url || "",
      }));
    };

    return {
      id: p.id,
      name: extractTitle(props["Name"]),
      clientName: extractText(props["Client Name"]),
      status: extractSelect(props["Status"]),
      progress: extractNumber(props["Progress"]),
      totalAmount: extractNumber(props["Total Amount"]),
      amountReceived: extractNumber(props["Amount Received"]),
      pendingAmount: extractFormula(props["Pending Amount"]) || (extractNumber(props["Total Amount"]) - extractNumber(props["Amount Received"])),
      startDate: extractDateStart(props["Start Date"]),
      endDate: extractDateEnd(props["End Date"]),
      files: extractFiles(props["Files"]),
      rawUrl: p.url,
    };
  });
};

export const getProjectDetails = async (pageId: string) => {
  const page = await notion.pages.retrieve({ page_id: pageId });
  // Currently skipping rich text blocks rendering for simplicity,
  // we could pull blocks but typical minimal dashboard maps notes from a property or just links out.
  // For now, we will just fetch the main properties
  
  return page;
};
