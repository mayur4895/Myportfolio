import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { DEFAULT_EDUCATION } from "@/lib/default-data";
import { getPortfolioData } from "@/lib/portfolio-db";

export async function GET() {
  try {
    const data = await getPortfolioData();
    const { profile, experience, projects } = data;

    const pdfDoc = await PDFDocument.create();
    const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const pageWidth = 595.28; // A4
    const pageHeight = 841.89;
    const margin = 46;
    const maxWidth = pageWidth - margin * 2;

    let page = pdfDoc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin;

    const ink = rgb(0.08, 0.08, 0.08);
    const muted = rgb(0.35, 0.35, 0.35);
    const accent = rgb(0.17, 0.3, 0.49);
    const lineGray = rgb(0.84, 0.82, 0.78);

    const sanitize = (str: string) =>
      str
        .replace(/[\u2013\u2014]/g, "-")
        .replace(/[\u2022]/g, "-")
        .replace(/[\u2192]/g, "->")
        .replace(/[^\x20-\x7E]/g, " ");

    const ensureSpace = (needed: number) => {
      if (y - needed < margin) {
        page = pdfDoc.addPage([pageWidth, pageHeight]);
        y = pageHeight - margin;
      }
    };

    const drawWrapped = (
      text: string,
      size: number,
      font = fontRegular,
      color = ink,
      indent = 0,
      lineGap = 4
    ) => {
      const words = sanitize(text).split(/\s+/);
      let line = "";
      const usableWidth = maxWidth - indent;

      for (const word of words) {
        const testLine = line ? `${line} ${word}` : word;
        const width = font.widthOfTextAtSize(testLine, size);
        if (width > usableWidth && line) {
          ensureSpace(size + lineGap);
          page.drawText(line, {
            x: margin + indent,
            y,
            size,
            font,
            color,
          });
          y -= size + lineGap;
          line = word;
        } else {
          line = testLine;
        }
      }
      if (line) {
        ensureSpace(size + lineGap);
        page.drawText(line, {
          x: margin + indent,
          y,
          size,
          font,
          color,
        });
        y -= size + lineGap;
      }
    };

    const drawSectionHeader = (title: string) => {
      y -= 8;
      ensureSpace(26);
      page.drawText(sanitize(title.toUpperCase()), {
        x: margin,
        y,
        size: 10.5,
        font: fontBold,
        color: accent,
      });
      y -= 5;
      page.drawLine({
        start: { x: margin, y },
        end: { x: pageWidth - margin, y },
        thickness: 0.75,
        color: lineGray,
      });
      y -= 13;
    };

    // Header
    page.drawText(sanitize(profile.name.toUpperCase()), {
      x: margin,
      y,
      size: 20,
      font: fontBold,
      color: ink,
    });
    y -= 18;

    page.drawText(
      sanitize(`${profile.role}  |  ${profile.experienceYears} Experience`),
      { x: margin, y, size: 10.5, font: fontBold, color: accent }
    );
    y -= 15;

    const contactLine = [
      profile.location,
      profile.phone,
      profile.email,
      profile.githubUrl.replace(/^https?:\/\//, ""),
    ]
      .filter(Boolean)
      .join("  |  ");
    drawWrapped(contactLine, 9, fontRegular, muted, 0, 4);

    // Summary
    drawSectionHeader("Professional Summary");
    drawWrapped(profile.bio, 9.5, fontRegular, ink, 0, 4);

    // Technical Skills
    drawSectionHeader("Technical Skills");
    const skillGroups = [
      "Languages: JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3",
      "Frontend: React.js, Next.js (App Router), Angular, TanStack Query, Redux, Tailwind CSS, shadcn/ui, Recharts",
      "Backend & DBs: Node.js, Express.js, REST APIs, Server Actions, SSE Streaming, PostgreSQL, MongoDB, SQLite, Prisma, Drizzle",
      "AI & Automation: LLM, Generative AI, AI Agents, Claude API, OpenAI API, RAG, LangChain, pgvector, Playwright, Chrome MV3, Zod",
      "Auth, Security & DevOps: JWT, OAuth 2.0, TOTP 2FA, AES-256-GCM, Stripe, Twilio, Cloudinary, Docker, GitHub Actions, CI/CD",
    ];
    for (const group of skillGroups) {
      drawWrapped(group, 9, fontRegular, ink, 0, 4);
    }

    // Experience
    drawSectionHeader("Professional Experience");
    for (const exp of experience) {
      ensureSpace(28);
      page.drawText(
        sanitize(`${exp.role}  |  ${exp.company}, ${exp.location}  |  ${exp.period}`),
        { x: margin, y, size: 10, font: fontBold, color: ink }
      );
      y -= 14;
      for (const hl of exp.highlights) {
        drawWrapped(`- ${hl}`, 9, fontRegular, ink, 8, 4);
      }
      y -= 4;
    }

    // Projects
    drawSectionHeader("AI & Full-Stack Projects");
    for (const proj of projects) {
      ensureSpace(34);
      page.drawText(sanitize(`${proj.title} - ${proj.subtitle}`), {
        x: margin,
        y,
        size: 10,
        font: fontBold,
        color: ink,
      });
      y -= 13;
      drawWrapped(proj.techStack.join(", "), 8.5, fontBold, muted, 0, 4);
      for (const hl of proj.highlights) {
        drawWrapped(`- ${hl}`, 9, fontRegular, ink, 8, 4);
      }
      y -= 6;
    }

    // Education
    drawSectionHeader("Education");
    for (const edu of DEFAULT_EDUCATION) {
      const line = edu.details
        ? `${edu.degree} | ${edu.institution} | ${edu.period} | ${edu.details}`
        : `${edu.degree} | ${edu.institution} | ${edu.period}`;
      drawWrapped(line, 9.5, fontRegular, ink, 0, 4);
    }

    const pdfBytes = await pdfDoc.save();
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Mayur_Shinde_Resume.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to generate resume PDF:", error);
    return NextResponse.json(
      { error: "Unable to generate resume PDF." },
      { status: 500 }
    );
  }
}
