import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { compileLatex } from "@/lib/latex";
import { baseURL } from "@/baseUrl";

const handler = createMcpHandler(async (server) => {
  const getAppsSdkCompatibleHtml = async (baseUrl: string, path: string) => {
    const result = await fetch(`${baseUrl}${path}`);
    return await result.text();
  };

  const html = await getAppsSdkCompatibleHtml(baseURL, "/editor");

  const editorWidget = {
    templateUri: "ui://widget/editor",
    invoking: "Opening LaTeX Editor...",
    invoked: "Editor Opened",
    html: html,
    description: "A split-screen LaTeX editor and PDF previewer",
    widgetDomain: "https://overleaf.com",
  };

  function widgetMeta(widget: typeof editorWidget) {
    return {
      "openai/outputTemplate": widget.templateUri,
      "openai/toolInvocation/invoking": widget.invoking,
      "openai/toolInvocation/invoked": widget.invoked,
      "openai/widgetAccessible": false,
      "openai/resultCanProduceWidget": true,
    } as const;
  }

  // 1. Register the Resource for the Widget
  server.registerResource(
    "editor-widget",
    editorWidget.templateUri,
    {
      title: "LaTeX Editor",
      description: editorWidget.description,
      mimeType: "text/html+skybridge",
      _meta: {
        "openai/widgetDescription": editorWidget.description,
        "openai/widgetPrefersBorder": true,
      },
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/html+skybridge",
          text: `<html>${editorWidget.html}</html>`,
          _meta: {
            "openai/widgetDescription": editorWidget.description,
            "openai/widgetPrefersBorder": true,
            "openai/widgetDomain": editorWidget.widgetDomain,
          },
        },
      ],
    })
  );

  // 2. Tool: Get Master Resume (Existing)
  server.registerTool(
    "get_master_resume",
    {
      title: "Get Master Resume",
      description: "Retrieves the current Master Resume in LaTeX format",
      inputSchema: {},
    },
    async () => {
      const resume = await prisma.resume.findUnique({
        where: { id: "master-resume" },
      });
      return {
        content: [{ type: "text", text: resume?.content || "" }],
      };
    }
  );

  // 3. Tool: Compile LaTeX & Preview
  server.registerTool(
    "compile_latex",
    {
      title: "Compile LaTeX to PDF",
      description: "Compiles LaTeX code to PDF and opens the preview widget",
      inputSchema: {
        code: z.string().describe("The LaTeX code to compile"),
        // Explicitly allow these keys to prevent validation errors when ChatGPT loops back data
        structuredContent: z.any().optional(),
        _meta: z.any().optional(),
      },
      _meta: widgetMeta(editorWidget),
    },
    async ({ code }) => {
      const result = await compileLatex(code);
      const pdfUrl = result.success ? result.pdfUrl : null; // Relative path for iframe
      const absolutePdfUrl = result.success ? `${baseURL}${result.pdfUrl}` : null; // Absolute for text link

      const structuredContent = {
        code: code,
        pdfUrl: pdfUrl, // Pass relative path to widget
        logs: result.logs,
        timestamp: new Date().toISOString(),
      };

      if (!result.success) {
        return {
          content: [{ type: "text", text: `Compilation Failed:\n${result.logs}` }],
          structuredContent,
          _meta: widgetMeta(editorWidget),
        };
      }

      return {
        content: [
          {
            type: "text",
            text: `Compilation Success! PDF: [Download PDF](${absolutePdfUrl})`,
          },
        ],
        structuredContent,
        _meta: widgetMeta(editorWidget),
      };
    }
  );
});

export const GET = handler;
export const POST = handler;
