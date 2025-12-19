"use client";

import React, { useEffect, useState } from "react";
import Split from "react-split";
import CodeMirror from "@uiw/react-codemirror";
import { StreamLanguage } from "@codemirror/language";
import { stex } from "@codemirror/legacy-modes/mode/stex";
import dynamic from "next/dynamic";
import { useWidgetProps } from "../hooks/use-widget-props";
import { useCallTool } from "../hooks/use-call-tool";
import { useRequestDisplayMode } from "../hooks/use-request-display-mode";

// Dynamically import PDFPreview with SSR disabled to avoid worker/canvas crashes
const PDFPreview = dynamic(() => import("./PDFPreview"), {
    ssr: false,
    loading: () => <div className="p-4 text-slate-500">Loading PDF Viewer...</div>,
});

type CompileResult = {
    code?: string;
    pdfUrl?: string | null;
    logs?: string;
    timestamp?: string;
};

// The wrapper received from ChatGPT
type WidgetProps = {
    result?: {
        structuredContent?: CompileResult;
    };
    structuredContent?: CompileResult;
} & CompileResult; // Fallback intersection

export default function EditorPage() {
    const widgetProps = useWidgetProps<WidgetProps>();
    const callToolRaw = useCallTool();
    const requestDisplayMode = useRequestDisplayMode();

    const [isPending, setIsPending] = useState(false);
    const [code, setCode] = useState<string>("");
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [logs, setLogs] = useState<string>("");

    // Sync with widget props (initial load from ChatGPT)
    useEffect(() => {
        // Force fullscreen for better editing experience
        requestDisplayMode("fullscreen");

        if (widgetProps) {
            // Safe access trying multiple paths
            const raw = widgetProps.result?.structuredContent || widgetProps.structuredContent || widgetProps;
            // Sometimes it's flattened, sometimes nested.

            const candidateCode = raw.code;
            const candidatePdf = raw.pdfUrl;
            const candidateLogs = raw.logs;

            if (candidateCode) setCode(candidateCode);
            if (candidatePdf) setPdfUrl(candidatePdf);
            if (candidateLogs) setLogs(candidateLogs);
        }
    }, [widgetProps, requestDisplayMode]);

    const handleRecompile = async () => {
        setIsPending(true);
        setLogs("Compiling...");
        try {
            console.log("Calling compile_latex with code:", code.substring(0, 50) + "...");
            const response: any = await callToolRaw("compile_latex", { code });
            console.log("Tool Response:", response);

            // Handle various response shapes
            // Shape 1: Direct MCP result { content, structuredContent }
            // Shape 2: Wrapped result { result: { content, structuredContent } }
            const content = response?.result?.structuredContent || response?.structuredContent || response?.result;

            if (content) {
                const data = content as CompileResult; // heuristic cast
                console.log("Extracted Content:", data);

                if (data.pdfUrl) setPdfUrl(data.pdfUrl);
                if (data.logs) setLogs(data.logs || "Compilation finished (no logs)");
            } else {
                setLogs("Unexpected response format: " + JSON.stringify(response));
            }

        } catch (e) {
            console.error("Compilation failed", e);
            setLogs("Error invoking tool: " + String(e));
        } finally {
            setIsPending(false);
        }
    };

    return (
        <div className="h-screen w-full flex flex-col bg-slate-900 text-white overflow-hidden">
            {/* Header */}
            <header className="h-14 border-b border-slate-700 flex items-center justify-between px-4 bg-slate-800 shrink-0">
                <div className="font-bold text-lg flex items-center gap-2">
                    <span className="text-emerald-400">Overleaf</span> Mini
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-400">
                        {isPending ? "Compiling..." : "Ready"}
                    </span>
                    <button
                        onClick={handleRecompile}
                        disabled={isPending}
                        className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors"
                    >
                        {isPending ? "Compiling..." : "Recompile"}
                    </button>
                    {pdfUrl && (
                        <button
                            onClick={() => {
                                // Ensure absolute URL for fetch in iframe
                                const baseUrl = process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/$/, "") || "";
                                // if pdfUrl is already absolute, use it; otherwise prepend base
                                const downloadUrl = pdfUrl.startsWith("http") ? pdfUrl : `${baseUrl}${pdfUrl}`;

                                console.log("Opening PDF in new tab:", downloadUrl);
                                window.open(downloadUrl, "_blank");
                            }}
                            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors border border-slate-600"
                        >
                            Open PDF
                        </button>
                    )}
                </div>
            </header>

            {/* Main Split View */}
            <Split
                className="flex-1 flex overflow-hidden"
                sizes={[50, 50]}
                minSize={200}
                gutterSize={4}
                gutterAlign="center"
                snapOffset={30}
                dragInterval={1}
                direction="horizontal"
            >
                {/* Left: Editor */}
                <div className="h-full overflow-auto bg-[#282c34]">
                    <CodeMirror
                        value={code}
                        height="100%"
                        theme="dark" // CodeMirror dark theme
                        extensions={[StreamLanguage.define(stex)]}
                        onChange={(val) => setCode(val)}
                        className="h-full text-base"
                    />
                </div>

                {/* Right: Preview */}
                <div className="h-full bg-slate-200 relative flex flex-col overflow-auto items-center p-0">
                    <PDFPreview file={pdfUrl} logs={logs} />
                </div>
            </Split>

            {/* Debug Info */}
            <div className="bg-slate-800 text-xs text-slate-400 p-2 border-t border-slate-700 shrink-0 max-h-40 overflow-auto">
                <details>
                    <summary>Debug: Widget Props</summary>
                    <pre className="whitespace-pre-wrap mt-2 select-all font-mono text-[10px]">
                        {JSON.stringify(widgetProps, null, 2)}
                    </pre>
                </details>
            </div>

            <style jsx global>{`
        .gutter {
            background-color: #334155;
            background-repeat: no-repeat;
            background-position: 50%;
            cursor: col-resize;
        }
        .gutter:hover {
            background-color: #475569;
        }
        /* Styles moved to PDFPreview or global if needed, but react-pdf classes still relevant globally */
        .react-pdf__Page__canvas {
            margin: 0 auto;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
        }
        .react-pdf__Page__textContent, .react-pdf__Page__annotations {
            display: none !important;
        }
      `}</style>
        </div>
    );
}
