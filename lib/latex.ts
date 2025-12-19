import { exec } from "child_process";
import fs from "fs-extra";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const BUILD_DIR_NAME = "builds";
const PUBLIC_DIR = path.join(process.cwd(), "public");
const WORK_DIR = path.join(PUBLIC_DIR, BUILD_DIR_NAME);

// Ensure the build directory exists
fs.ensureDirSync(WORK_DIR);

export type CompilationResult = {
    success: boolean;
    pdfUrl?: string; // Relative URL (e.g. /builds/123/main.pdf)
    logs: string;
};

export async function compileLatex(code: string): Promise<CompilationResult> {
    const id = uuidv4();
    const jobDir = path.join(WORK_DIR, id);
    await fs.ensureDir(jobDir);

    const texFile = path.join(jobDir, "main.tex");
    await fs.writeFile(texFile, code);

    // We run pdflatex. 
    // -interaction=nonstopmode prevents hanging on errors.
    // -output-directory ensures build artifacts stay in their folder.
    const command = `pdflatex -interaction=nonstopmode -output-directory="${jobDir}" "${texFile}"`;

    return new Promise((resolve) => {
        exec(command, { cwd: jobDir }, async (error, stdout, stderr) => {
            const logs = stdout + "\n" + stderr;
            const pdfPath = path.join(jobDir, "main.pdf");
            const pdfExists = await fs.pathExists(pdfPath);

            if (pdfExists) {
                // Success
                resolve({
                    success: true,
                    pdfUrl: `/${BUILD_DIR_NAME}/${id}/main.pdf`,
                    logs,
                });
            } else {
                // Failure
                resolve({
                    success: false,
                    logs,
                });
            }
        });
    });
}
