"use client";

import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

// Setup PDF worker
// We use a CDN worker to avoid ngrok "browser warning" pages (MIME type mismatch)
// and strict cross-origin checks in the sandbox.
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs`;

interface PDFPreviewProps {
    file: string | null;
    logs?: string;
}

export default function PDFPreview({ file, logs }: PDFPreviewProps) {
    const [numPages, setNumPages] = useState<number | null>(null);

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages);
    }

    const fileObj = React.useMemo(() => {
        if (!file) return null;
        return { url: file, httpHeaders: { "ngrok-skip-browser-warning": "true" } };
    }, [file]);

    if (!file) {
        return (
            <div className="p-4 text-slate-800 font-mono text-sm whitespace-pre-wrap">
                {logs || "No PDF generated yet. Click Recompile."}
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center p-4">
            <Document
                file={fileObj as any}
                onLoadSuccess={onDocumentLoadSuccess}
                className="bg-white shadow-lg"
                loading={<div className="text-slate-500">Loading PDF...</div>}
                error={<div className="text-red-500 p-4">Failed to load PDF.</div>}
            >
                <Page
                    pageNumber={1}
                    width={600}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                />
            </Document>
            {numPages && numPages > 1 && (
                <div className="mt-2 text-xs text-slate-500">
                    Page 1 of {numPages}
                </div>
            )}
        </div>
    );
}
