/**
 * Content for the FileFlow explanation page.
 *
 * Every line here restates facts from `PROFILE.md` (file organization by type
 * and date, SHA-256 duplicate detection, EXIF reading, the two-phase
 * organize-and-verify pass, error handling, and the log and report).
 *
 * Two things in the owner-supplied design are not facts and are treated as
 * illustration, visibly labelled on the page:
 * - the file names, folder paths and sample output rows,
 * - the Python snippets and the module list, which sketch the approach rather
 *   than reproduce the submitted source.
 *
 * No run counts, file sizes, timings or version numbers appear anywhere.
 */

export type FileFlowTone = "success" | "warning" | "link" | "muted";

export type FileFlowOutputRow = {
  label: string;
  result: string;
  tone: FileFlowTone;
};

export type FileFlowStage = {
  id: string;
  /** Mono kicker, e.g. "01 · Scan & classify". */
  kicker: string;
  title: string;
  detail: string;
  /** File name shown in the terminal chrome. */
  filename: string;
  /** Badge next to the file name. */
  badge: string;
  /** What the sample output illustrates; never a measured count. */
  status: string;
  code: string;
  output: readonly FileFlowOutputRow[];
};

export type FileFlowSpec = {
  label: string;
  value: string;
  tone: FileFlowTone;
  icon: "hash" | "image" | "shield" | "file";
};

export type FileFlowFlowRow = {
  name: string;
  /** Short method tag: JPG, PDF, EXIF, SHA-256, and so on. */
  tag: string;
  tone: FileFlowTone;
  icon: "image" | "copy" | "file" | "archive" | "folder";
  /** The duplicate pair, highlighted by the toggle. */
  duplicate?: boolean;
};

export type FileFlowModule = {
  key: string;
  /** Short chip label, e.g. "Pillow (EXIF)". */
  chip: string;
  title: string;
  description: string;
};

export const fileFlowSpecs: readonly FileFlowSpec[] = [
  { label: "Deduplication", value: "SHA-256 digest", tone: "warning", icon: "hash" },
  { label: "Image metadata", value: "EXIF reading", tone: "link", icon: "image" },
  { label: "Execution", value: "Two-phase verify", tone: "success", icon: "shield" },
  { label: "Audit trail", value: "Log + report", tone: "muted", icon: "file" },
];

export const fileFlowStages: readonly FileFlowStage[] = [
  {
    id: "classify",
    kicker: "01 · Scan & classify",
    title: "Walk the folder and detect file type",
    detail:
      "Type goes first, so images, documents and archives split early.",
    filename: "fileflow/classify.py",
    badge: "Phase 1 · Classify",
    status: "Type classification sample",
    code: `def classify_file(path: Path) -> str:
    mime, _ = mimetypes.guess_type(path.name)
    if mime and mime.startswith("image/"):
        return "Images"
    if path.suffix.lower() in {".pdf", ".docx", ".md", ".txt"}:
        return "Documents"
    if path.suffix.lower() in {".zip", ".tar"}:
        return "Archives"
    return "Other"`,
    output: [
      { label: "IMG_4021.jpg", result: "Images · .jpg", tone: "link" },
      { label: "Q3_statement.pdf", result: "Documents · .pdf", tone: "success" },
    ],
  },
  {
    id: "exif",
    kicker: "02 · EXIF dates",
    title: "Read image dates before sorting",
    detail:
      "Files a photo by the day it was taken, not the day it was copied.",
    filename: "fileflow/exif.py",
    badge: "Phase 1 · EXIF",
    status: "Date-sorting sample",
    code: `def photo_date(path: Path) -> datetime:
    with Image.open(path) as img:
        raw = img.getexif().get(36867)  # DateTimeOriginal
        if raw:
            return datetime.strptime(raw, "%Y:%m:%d %H:%M:%S")
    return datetime.fromtimestamp(path.stat().st_mtime)`,
    output: [
      { label: "IMG_4021.jpg", result: "EXIF date → /Images/2026/04/", tone: "success" },
      { label: "screenshot.png", result: "No EXIF → file date", tone: "link" },
    ],
  },
  {
    id: "dedupe",
    kicker: "03 · SHA-256 dedupe",
    title: "Flag byte-identical duplicates",
    detail:
      "Sets identical files aside, so one photo is not filed twice.",
    filename: "fileflow/dedupe.py",
    badge: "Phase 1 · SHA-256",
    status: "Duplicate-detection sample",
    code: `def sha256_digest(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()`,
    output: [
      { label: "IMG_4021_copy.jpg", result: "SHA-256 match → /_duplicates/", tone: "warning" },
      { label: "9f86d081884c7d65…", result: "Duplicate flagged", tone: "muted" },
    ],
  },
  {
    id: "verify",
    kicker: "04 · Verify pass",
    title: "Check every move before closing the run",
    detail:
      "Compares each move with its source before the original goes.",
    filename: "fileflow/verify.py",
    badge: "Phase 2 · Verify",
    status: "Verification sample",
    code: `def verify_transfer(src: Path, dst: Path, digest: str) -> bool:
    if not dst.exists() or sha256_digest(dst) != digest:
        raise IntegrityError(f"Checksum mismatch for {dst.name}")
    src.unlink()  # remove the original only after the check
    return True`,
    output: [
      { label: "Phase 2 integrity", result: "Source digest = destination digest", tone: "success" },
      { label: "Rollback guard", result: "No file left half-moved", tone: "link" },
    ],
  },
  {
    id: "report",
    kicker: "05 · Log & report",
    title: "Write the run log and summary",
    detail:
      "Records what moved, what was set aside and what failed.",
    filename: "fileflow/report.py",
    badge: "Phase 2 · Report",
    status: "Report shape sample",
    code: `report = {
    "files_organized": moved,
    "duplicates_flagged": duplicates,
    "exif_parsed": exif_hits,
    "errors": errors,
}
report_path.write_text(json.dumps(report, indent=2))`,
    output: [
      { label: "fileflow_report.json", result: "Summary written to ./logs/", tone: "success" },
      { label: "run.log", result: "Every move and error recorded", tone: "muted" },
    ],
  },
];

export const fileFlowInbox: readonly FileFlowFlowRow[] = [
  { name: "IMG_4021.jpg", tag: "JPG", tone: "link", icon: "image" },
  { name: "IMG_4021_copy.jpg", tag: "JPG", tone: "warning", icon: "copy", duplicate: true },
  { name: "Q3_statement.pdf", tag: "PDF", tone: "success", icon: "file" },
  { name: "backup_2025.zip", tag: "ZIP", tone: "muted", icon: "archive" },
];

export const fileFlowSorted: readonly FileFlowFlowRow[] = [
  { name: "/Images/2026/04/IMG_4021.jpg", tag: "EXIF", tone: "link", icon: "folder" },
  {
    name: "/_duplicates/IMG_4021_copy.jpg",
    tag: "SHA-256",
    tone: "warning",
    icon: "folder",
    duplicate: true,
  },
  { name: "/Documents/2026/10/Q3_statement.pdf", tag: "Type", tone: "success", icon: "folder" },
  { name: "/Archives/backup_2025.zip", tag: "Type", tone: "muted", icon: "folder" },
];

export const fileFlowModules: readonly FileFlowModule[] = [
  {
    key: "pathlib",
    chip: "pathlib",
    title: "pathlib.Path",
    description:
      "Builds the target paths and creates folders without hard-coding a platform.",
  },
  {
    key: "hashlib",
    chip: "hashlib",
    title: "hashlib.sha256",
    description:
      "Hashes files for duplicate detection and again in the verify pass.",
  },
  {
    key: "pillow",
    chip: "Pillow (EXIF)",
    title: "PIL.Image",
    description:
      "Reads EXIF metadata so photos can be filed by the date they were taken.",
  },
  {
    key: "shutil",
    chip: "shutil",
    title: "shutil.move",
    description:
      "Moves a file into its target folder during the organize phase.",
  },
  {
    key: "logging",
    chip: "logging + json",
    title: "logging + json",
    description:
      "Writes the run log alongside the structured summary report.",
  },
];

/** Visible once per sketch panel, so no snippet reads as submitted source. */
export const sketchNote =
  "Illustrative sketch of the approach, not the submitted source.";

/** Visible under the flow diagram. */
export const flowNote =
  "Sample folder with synthetic names. No real paths, sizes or counts are shown.";

/** Concept permission prompt band on the FileFlow case study. */
export const fileFlowGate = {
  id: "fileflow-permission",
  heading: "Ask before a folder is touched",
  body: "FileFlow stages each move and verifies it before the original is removed, so a failed step leaves the original in place. This concept prompt shows how a local file tool can ask first: allow or deny the pass, choose once or for the session, and undo the decision.",
  title: "Organize this folder?",
  description:
    "FileFlow sorts files by type and date, and flags duplicates with SHA-256.",
  labels: {
    allowedTitle: "Folder access allowed",
    deniedTitle: "Folder access denied",
    allowedOnce: "For this run only",
    allowedSession: "Until this session ends",
    deniedDescription: "No folder access granted",
  },
  note: "Illustration only: this permission prompt is a concept, not a screen FileFlow ships today. No files are read or touched.",
} as const;
