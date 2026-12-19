import fs from "node:fs";
import path from "node:path";
import * as XLSX from "xlsx";
import { google } from "googleapis";
import {
  DEFAULT_EXPERIENCE,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from "./default-data";
import type {
  ContactSubmission,
  ExperienceItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillItem,
} from "./types";

const EXCEL_PATH = path.join(process.cwd(), "data", "portfolio.xlsx");

function hasAppsScriptConfig(): boolean {
  return Boolean(process.env.GOOGLE_SHEETS_WEBAPP_URL);
}

function hasGoogleSheetsConfig(): boolean {
  return Boolean(
    process.env.GOOGLE_SHEETS_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY
  );
}

function splitList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value !== "string") return [];
  return value
    .split("||")
    .map((s) => s.trim())
    .filter(Boolean);
}

function joinList(items: string[]): string {
  return items.join(" || ");
}

function ensureExcelWorkbook(): void {
  const dir = path.dirname(EXCEL_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (fs.existsSync(EXCEL_PATH)) return;

  const wb = XLSX.utils.book_new();

  const profileRows = Object.entries(DEFAULT_PROFILE).map(([key, value]) => ({
    key,
    value,
  }));
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(profileRows),
    "Profile"
  );

  const expRows = DEFAULT_EXPERIENCE.map((e) => ({
    id: e.id,
    company: e.company,
    role: e.role,
    period: e.period,
    location: e.location,
    summary: e.summary,
    highlights: joinList(e.highlights),
    metrics: joinList(e.metrics),
  }));
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(expRows),
    "Experience"
  );

  const projRows = DEFAULT_PROJECTS.map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    category: p.category,
    description: p.description,
    architecture: p.architecture,
    highlights: joinList(p.highlights),
    techStack: joinList(p.techStack),
    metrics: p.metrics,
    liveUrl: p.liveUrl ?? "",
    repoUrl: p.repoUrl ?? "",
  }));
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(projRows),
    "Projects"
  );

  const skillRows = DEFAULT_SKILLS.map((s) => ({ ...s }));
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(skillRows),
    "Skills"
  );

  const messageHeaders = [
    {
      "Date (IST)": "",
      "Time (IST)": "",
      Name: "",
      Email: "",
      Subject: "",
      Message: "",
    },
  ];
  const msgSheet = XLSX.utils.json_to_sheet(messageHeaders);
  // Keep only header row in Messages initially
  XLSX.utils.sheet_add_aoa(
    msgSheet,
    [["Date (IST)", "Time (IST)", "Name", "Email", "Subject", "Message"]],
    { origin: "A1" }
  );
  msgSheet["!ref"] = "A1:F1";
  XLSX.utils.book_append_sheet(wb, msgSheet, "Messages");

  const buffer = XLSX.write(wb, { type: "buffer", bookType: "xlsx" }) as Buffer;
  fs.writeFileSync(EXCEL_PATH, buffer);
}

function rowsToObjects(rows: string[][]): Record<string, string>[] {
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((row) => {
    const obj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      obj[header] = row[idx] ?? "";
    });
    return obj;
  });
}

function parseProfileFromRows(rows: Record<string, string>[]): ProfileData {
  if (!rows.length) return DEFAULT_PROFILE;
  const map: Record<string, string> = {};
  for (const row of rows) {
    if (row.key) map[row.key] = row.value ?? "";
  }
  return {
    name: map.name || DEFAULT_PROFILE.name,
    role: map.role || DEFAULT_PROFILE.role,
    tagline: map.tagline || DEFAULT_PROFILE.tagline,
    location: map.location || DEFAULT_PROFILE.location,
    experienceYears: map.experienceYears || DEFAULT_PROFILE.experienceYears,
    bio: map.bio || DEFAULT_PROFILE.bio,
    pitch: map.pitch || DEFAULT_PROFILE.pitch,
    avatarUrl: map.avatarUrl || DEFAULT_PROFILE.avatarUrl,
    phone: map.phone || DEFAULT_PROFILE.phone,
    email: map.email || DEFAULT_PROFILE.email,
    githubUrl: map.githubUrl || DEFAULT_PROFILE.githubUrl,
    linkedinUrl: map.linkedinUrl || DEFAULT_PROFILE.linkedinUrl,
    availability: map.availability || DEFAULT_PROFILE.availability,
  };
}

function parseExperienceFromRows(rows: Record<string, string>[]): ExperienceItem[] {
  if (!rows.length) return DEFAULT_EXPERIENCE;
  return rows
    .filter((r) => r.company)
    .map((r, idx) => ({
      id: r.id || `exp-${idx + 1}`,
      company: r.company,
      role: r.role || "",
      period: r.period || "",
      location: r.location || "",
      summary: r.summary || "",
      highlights: splitList(r.highlights),
      metrics: splitList(r.metrics),
    }));
}

function parseProjectsFromRows(rows: Record<string, string>[]): ProjectItem[] {
  if (!rows.length) return DEFAULT_PROJECTS;
  return rows
    .filter((r) => r.title)
    .map((r, idx) => ({
      id: r.id || `proj-${idx + 1}`,
      title: r.title,
      subtitle: r.subtitle || "",
      category: r.category || "",
      description: r.description || "",
      architecture: r.architecture || "",
      highlights: splitList(r.highlights),
      techStack: splitList(r.techStack),
      metrics: r.metrics || "",
      liveUrl: r.liveUrl || undefined,
      repoUrl: r.repoUrl || undefined,
    }));
}

function parseSkillsFromRows(rows: Record<string, string>[]): SkillItem[] {
  if (!rows.length) return DEFAULT_SKILLS;
  const validCategories = new Set<SkillItem["category"]>([
    "Frontend",
    "Backend & DBs",
    "AI Engineering",
    "Security & DevOps",
  ]);
  return rows
    .filter((r) => r.name)
    .map((r, idx) => ({
      id: r.id || `sk-${idx + 1}`,
      name: r.name,
      category: validCategories.has(r.category as SkillItem["category"])
        ? (r.category as SkillItem["category"])
        : "Frontend",
      level: r.level || "Production",
      context: r.context || "",
    }));
}

async function getGoogleSheetsClient() {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({ version: "v4", auth });
}

async function fetchFromGoogleSheets(): Promise<PortfolioData> {
  const sheets = await getGoogleSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID!;

  const res = await sheets.spreadsheets.values.batchGet({
    spreadsheetId,
    ranges: ["Profile!A:B", "Experience!A:H", "Projects!A:K", "Skills!A:E"],
  });

  const valueRanges = res.data.valueRanges ?? [];
  const profileRows = rowsToObjects((valueRanges[0]?.values as string[][]) ?? []);
  const expRows = rowsToObjects((valueRanges[1]?.values as string[][]) ?? []);
  const projRows = rowsToObjects((valueRanges[2]?.values as string[][]) ?? []);
  const skillRows = rowsToObjects((valueRanges[3]?.values as string[][]) ?? []);

  return {
    source: "google-sheets",
    profile: parseProfileFromRows(profileRows),
    experience: parseExperienceFromRows(expRows),
    projects: parseProjectsFromRows(projRows),
    skills: parseSkillsFromRows(skillRows),
  };
}

function fetchFromLocalExcel(): PortfolioData {
  ensureExcelWorkbook();
  const fileBuf = fs.readFileSync(EXCEL_PATH);
  const wb = XLSX.read(fileBuf, { type: "buffer" });

  const readSheet = (name: string): Record<string, string>[] => {
    const sheet = wb.Sheets[name];
    if (!sheet) return [];
    return XLSX.utils.sheet_to_json<Record<string, string>>(sheet, {
      defval: "",
      raw: false,
    });
  };

  return {
    source: "local-excel",
    profile: parseProfileFromRows(readSheet("Profile")),
    experience: parseExperienceFromRows(readSheet("Experience")),
    projects: parseProjectsFromRows(readSheet("Projects")),
    skills: parseSkillsFromRows(readSheet("Skills")),
  };
}

async function fetchFromAppsScript(): Promise<PortfolioData> {
  const res = await fetch(process.env.GOOGLE_SHEETS_WEBAPP_URL!, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Apps Script responded with ${res.status}`);
  }
  const json = (await res.json()) as {
    Profile?: string[][];
    Experience?: string[][];
    Projects?: string[][];
    Skills?: string[][];
  };

  return {
    source: "google-sheets",
    profile: parseProfileFromRows(rowsToObjects(json.Profile ?? [])),
    experience: parseExperienceFromRows(rowsToObjects(json.Experience ?? [])),
    projects: parseProjectsFromRows(rowsToObjects(json.Projects ?? [])),
    skills: parseSkillsFromRows(rowsToObjects(json.Skills ?? [])),
  };
}

export async function getPortfolioData(): Promise<PortfolioData> {
  if (hasAppsScriptConfig()) {
    try {
      return await fetchFromAppsScript();
    } catch (error) {
      console.error("Apps Script read failed, falling back to local Excel:", error);
    }
  }
  if (hasGoogleSheetsConfig()) {
    try {
      return await fetchFromGoogleSheets();
    } catch (error) {
      console.error("Google Sheets read failed, falling back to local Excel:", error);
    }
  }
  return fetchFromLocalExcel();
}

export async function saveContactMessage(
  submission: ContactSubmission
): Promise<{ storage: "google-sheets" | "local-excel" }> {
  const now = new Date();
  const dateIST = now.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const timeIST = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  const timestamp = `${dateIST} ${timeIST} IST`;

  if (hasAppsScriptConfig()) {
    try {
      const res = await fetch(process.env.GOOGLE_SHEETS_WEBAPP_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: dateIST,
          time: `${timeIST} IST`,
          timestamp,
          ...submission,
        }),
      });
      if (res.ok) {
        return { storage: "google-sheets" };
      }
    } catch (error) {
      console.error("Apps Script append failed, falling back to local Excel:", error);
    }
  }

  if (hasGoogleSheetsConfig()) {
    try {
      const sheets = await getGoogleSheetsClient();
      await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SHEETS_ID!,
        range: "Messages!A:F",
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [
            [
              dateIST,
              `${timeIST} IST`,
              submission.name,
              submission.email,
              submission.subject,
              submission.message,
            ],
          ],
        },
      });
      return { storage: "google-sheets" };
    } catch (error) {
      console.error("Google Sheets append failed, falling back to local Excel:", error);
    }
  }

  ensureExcelWorkbook();
  const fileBuf = fs.readFileSync(EXCEL_PATH);
  const wb = XLSX.read(fileBuf, { type: "buffer" });
  const existing = wb.Sheets["Messages"]
    ? XLSX.utils.sheet_to_json<Record<string, string>>(wb.Sheets["Messages"], {
        defval: "",
      })
    : [];

  existing.push({
    "Date (IST)": dateIST,
    "Time (IST)": `${timeIST} IST`,
    Name: submission.name,
    Email: submission.email,
    Subject: submission.subject,
    Message: submission.message,
  });

  wb.Sheets["Messages"] = XLSX.utils.json_to_sheet(existing);
  if (!wb.SheetNames.includes("Messages")) {
    wb.SheetNames.push("Messages");
  }
  const outBuf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" }) as Buffer;
  fs.writeFileSync(EXCEL_PATH, outBuf);
  return { storage: "local-excel" };
}
