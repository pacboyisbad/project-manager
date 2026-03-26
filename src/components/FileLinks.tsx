import { Project } from "@/lib/notion";
import { FileDown, ExternalLink, Link as LinkIcon } from "lucide-react";

export function FileLinks({ files }: { files: Project["files"] }) {
  if (!files || files.length === 0) {
    return (
      <div className="text-sm text-neutral-500 italic p-4 bg-neutral-50 rounded-xl border border-neutral-100 flex justify-center">
        No files attached to this project.
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {files.map((file, i) => {
        const isFigma = file.url.includes("figma.com");
        const isDrive = file.url.includes("drive.google");

        return (
          <li key={i}>
            <a
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 hover:border-blue-200 hover:bg-blue-50/50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-neutral-50 group-hover:bg-white flex items-center justify-center border border-neutral-100">
                {isFigma ? (
                  <LinkIcon size={14} className="text-[#F24E1E]" />
                ) : isDrive ? (
                  <ExternalLink size={14} className="text-[#0F9D58]" />
                ) : (
                  <FileDown size={14} className="text-blue-500" />
                )}
              </div>
              <span className="text-sm font-medium text-neutral-700 group-hover:text-blue-700 flex-1 truncate">
                {file.name || "Attached File"}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
