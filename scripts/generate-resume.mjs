import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

async function generateResume() {
  const pdfDoc = await PDFDocument.create();
  
  // Embed standard fonts
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Palette (Clean ATS-friendly dark slate and navy accents)
  const colorDark = rgb(0.12, 0.14, 0.18);
  const colorMuted = rgb(0.35, 0.38, 0.44);
  const colorPrimary = rgb(0.08, 0.38, 0.65);
  const colorLine = rgb(0.82, 0.85, 0.89);

  // Set document metadata for ATS parsing & search engines
  pdfDoc.setTitle("Sneha Maurya - Resume");
  pdfDoc.setAuthor("Sneha Maurya");
  pdfDoc.setSubject("Product Design, UI/UX, AI Product Development Resume");
  pdfDoc.setKeywords(["Product Design", "UI/UX", "Frontend Development", "AI Products", "Figma", "React", "Sneha Maurya"]);
  pdfDoc.setCreator("Sneha Maurya Portfolio");
  pdfDoc.setProducer("pdf-lib");

  // Page geometry (A4: 595.28 x 841.89 pt)
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const marginX = 40;
  const contentWidth = pageWidth - marginX * 2;
  const topMargin = 40;
  const bottomMargin = 40;

  let currentPage = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - topMargin;

  function checkNewPage(neededHeight = 40) {
    if (y - neededHeight < bottomMargin) {
      currentPage = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - topMargin;
      return true;
    }
    return false;
  }

  function drawText(text, options = {}) {
    const font = options.font || fontRegular;
    const size = options.size || 9.5;
    const color = options.color || colorDark;
    const x = options.x || marginX;

    currentPage.drawText(text, {
      x,
      y,
      size,
      font,
      color,
    });
  }

  function drawLine() {
    currentPage.drawLine({
      start: { x: marginX, y: y },
      end: { x: pageWidth - marginX, y: y },
      thickness: 0.75,
      color: colorLine,
    });
  }

  function drawSectionHeader(title) {
    checkNewPage(45);
    y -= 14;
    drawText(title.toUpperCase(), {
      font: fontBold,
      size: 11,
      color: colorPrimary,
    });
    y -= 4;
    drawLine();
    y -= 10;
  }

  function wrapText(text, maxWidth, font, size) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(testLine, size);
      if (width <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  }

  function drawParagraph(text, font = fontRegular, size = 9, color = colorDark, lineGap = 12) {
    const lines = wrapText(text, contentWidth, font, size);
    for (const line of lines) {
      checkNewPage(lineGap + 2);
      drawText(line, { font, size, color });
      y -= lineGap;
    }
  }

  function drawBullet(text, boldPrefix = '', size = 9, indent = 12, lineGap = 12) {
    const fullText = (boldPrefix ? boldPrefix : '') + text;
    const lines = wrapText(fullText, contentWidth - indent, fontRegular, size);

    lines.forEach((line, idx) => {
      checkNewPage(lineGap + 2);
      if (idx === 0) {
        // Draw crisp vector bullet dot
        currentPage.drawCircle({
          x: marginX + 4,
          y: y + size * 0.35,
          size: 1.8,
          color: colorPrimary,
        });
        drawText(line, { x: marginX + indent, font: fontRegular, size, color: colorDark });
      } else {
        drawText(line, { x: marginX + indent, font: fontRegular, size, color: colorDark });
      }
      y -= lineGap;
    });
  }

  // ==================== HEADER ====================
  drawText('SNEHA MAURYA', { font: fontBold, size: 21, color: colorDark });
  y -= 16;
  drawText('Product Designer & UI/UX | Software Development | Data Analysis | Testing', {
    font: fontBold,
    size: 10,
    color: colorPrimary,
  });
  y -= 14;

  const contactLine = 'Nashik, Maharashtra, India  |  snehamaurya12200@gmail.com  |  linkedin.com/in/sneha-maurya-b842743b0  |  github.com/snehamaurya12200-design';
  drawText(contactLine, { font: fontRegular, size: 8.5, color: colorMuted });
  y -= 8;
  drawLine();
  y -= 4;

  // ==================== PROFESSIONAL SUMMARY ====================
  drawSectionHeader('Professional Summary');
  drawParagraph(
    'MCA postgraduate candidate with expertise spanning Product Design, UI/UX, Software Development, Data Analysis, and Software Testing. Combines human-centered design frameworks, modern web engineering (React, TypeScript, PHP, Tailwind CSS, Netlify), relational database management (SQL, DBMS), and multimodal AI systems (Google Gemini API, Context & Prompt Engineering) to build and deploy high-utility digital products. Proven track record in rapid high-stakes environments: 1st Runner-Up in the national NexaForge AI Challenge and Top 5 Finalist (Rank #28) in WebRush solo buildathon.',
    fontRegular,
    8.8,
    colorDark,
    12
  );

  // ==================== EDUCATION ====================
  drawSectionHeader('Education');

  // Degree 1
  checkNewPage(30);
  drawText('Master of Computer Applications (MCA)', { font: fontBold, size: 9.5 });
  const period1 = '2024 - Expected 2027';
  drawText(period1, {
    font: fontBold,
    size: 9,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(period1, 9),
  });
  y -= 12;
  drawText('Sandip Institute of Engineering and Management (SIEM) - Nashik, Maharashtra, India', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 11;
  drawBullet('Focus: Human-Computer Interaction (HCI), Software Systems Architecture, Data Structures & Algorithms (DSA), and Relational DBMS.', '', 8.5, 10, 11);
  y -= 4;

  // Degree 2
  checkNewPage(30);
  drawText('Bachelor of Business Administration in Computer Applications (BBA-CA)', { font: fontBold, size: 9.5 });
  const period2 = 'Graduated Foundations';
  drawText(period2, {
    font: fontBold,
    size: 9,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(period2, 9),
  });
  y -= 12;
  drawText('Undergraduate Computer Applications & Business Systems - Maharashtra, India', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 11;
  drawBullet('Focus: Relational Database Design (SQL), Systems Analysis, Software Testing Foundations, and Commercial Product Viability.', '', 8.5, 10, 11);

  // ==================== RELEVANT EXPERIENCE ====================
  drawSectionHeader('Relevant Experience');

  checkNewPage(50);
  drawText('Product Designer (Startup Team Experience)', { font: fontBold, size: 9.5 });
  const expPeriod = '2024 - 2025';
  drawText(expPeriod, {
    font: fontBold,
    size: 9,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(expPeriod, 9),
  });
  y -= 12;
  drawText('StuMate (Student Academic Collaboration & Peer-Matching Platform)', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 12;
  drawBullet('Conducted user research interviews with 28 university students to uncover academic collaboration and study room coordination roadblocks.', '', 8.5, 10, 11.5);
  drawBullet('Designed end-to-end responsive student discovery feed, study room scheduling, and peer chat loops in Figma.', '', 8.5, 10, 11.5);
  drawBullet('Authored the StuMate design system component library in Figma, standardizing design tokens and accelerating frontend engineering handoff.', '', 8.5, 10, 11.5);
  drawBullet('Shipped the MVP that successfully onboarded over 500 active beta students across campus pilot groups.', '', 8.5, 10, 11.5);

  // ==================== PROJECTS ====================
  drawSectionHeader('Featured Projects');

  // Main Project 1: Udyog Mitra
  checkNewPage(45);
  drawText('Udyog Mitra - Vernacular AI Business Copilot & SME Bookkeeping [MAIN PROJECT]', { font: fontBold, size: 9.5 });
  const udyogUrl = 'Live Demo: udyog-mitra-qotd.vercel.app';
  drawText(udyogUrl, {
    font: fontBold,
    size: 8.5,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(udyogUrl, 8.5),
  });
  y -= 12;
  drawText('Redrob AI Ideathon Concept & Live Deployment | Multimodal Gemini API, Context Engineering, React, Vercel', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 12;
  drawBullet('Spearheaded problem framing and product architecture for local shopkeepers (Kiranas) to eliminate accounting jargon and manual ledger friction.', '', 8.5, 10, 11);
  drawBullet('Structured Google Gemini multimodal prompt schemas to ingest photos of handwritten paper bills and automatically extract line items and dues.', '', 8.5, 10, 11);
  drawBullet('Crafted natural Hindi-first voice prompt heuristics and simplified daily cash flow overview cards optimized for busy retail environments.', '', 8.5, 10, 11);
  y -= 4;

  // Main Project 2: AccessGap
  checkNewPage(45);
  drawText('AccessGap - Built-Environment Accessibility Auditing Platform [MAIN PROJECT]', { font: fontBold, size: 9.5 });
  const accessUrl = 'Live Demo: accsses-gap-12.vercel.app';
  drawText(accessUrl, {
    font: fontBold,
    size: 8.5,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(accessUrl, 8.5),
  });
  y -= 12;
  drawText('Civic Accessibility Platform & Live Deployed Tool | WCAG AAA & ADA Compliance, Figma Tokens, React, Vercel', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 12;
  drawBullet('Designed and deployed a 6-stage physical barrier audit lifecycle: Audit -> Score -> Prioritize -> Fix -> Re-audit -> Prove Improvement for facility and campus managers.', '', 8.5, 10, 11);
  drawBullet('Engineered priority scoring algorithm weighting barrier severity by pedestrian foot traffic and physical slope deviations.', '', 8.5, 10, 11);
  drawBullet('Shipped production web app with accessible typography and high-contrast WCAG AAA UI tokens at accsses-gap-12.vercel.app.', '', 8.5, 10, 11);
  y -= 4;

  // Sub Project 1: Your Life, In Receipts
  checkNewPage(45);
  drawText('Your Life, In Receipts - Interactive Life Milestone App [SUB PROJECT]', { font: fontBold, size: 9.5 });
  const receiptsUrl = 'Live Demo: yourlifeinrec.vercel.app';
  drawText(receiptsUrl, {
    font: fontBold,
    size: 8.5,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(receiptsUrl, 8.5),
  });
  y -= 12;
  drawText('WebRush 6-Hour Timed Solo Buildathon | Top 5 Finalist (Rank #28) | React, TypeScript, CSS Polygon Math, Vercel', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 12;
  drawBullet('Engineered and deployed a standalone web application solo under strict 6-hour clock pressure; placed Top 5 Finalist (Rank #28) out of 140+ builders.', '', 8.5, 10, 11);
  drawBullet('Reimagined abstract personal milestones as tactile 90s-style thermal cash-register receipts with dynamic subtotal calculations and paper tear physics.', '', 8.5, 10, 11);
  y -= 4;

  // Sub Project 2: The First Week
  checkNewPage(45);
  drawText('The First Week - Student Orientation & Onboarding Experience [SUB PROJECT]', { font: fontBold, size: 9.5 });
  const firstWeekUrl = 'Live Demo: first-week-of-clg.vercel.app';
  drawText(firstWeekUrl, {
    font: fontBold,
    size: 8.5,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(firstWeekUrl, 8.5),
  });
  y -= 12;
  drawText('PixelPrompt Hackathon Sprint | Creative Craft Award | User Research, Figma, Interactive React Prototype', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 12;
  drawBullet('Mapped first-year student anxiety triggers across the initial 14 days of campus life, replacing sterile administrative checklists with empathetic visual journey maps.', '', 8.5, 10, 11);
  y -= 4;

  // Sub Project 3: Mood Money
  checkNewPage(45);
  drawText('Mood Money - Behavioral Personal Finance Concept [SUB PROJECT]', { font: fontBold, size: 9.5 });
  const moodUrl = 'Live Demo: mood-money-hackathon-12.vercel.app';
  drawText(moodUrl, {
    font: fontBold,
    size: 8.5,
    color: colorPrimary,
    x: pageWidth - marginX - fontBold.widthOfTextAtSize(moodUrl, 8.5),
  });
  y -= 12;
  drawText('Behavioral UX & Financial Psychology | Mobile Design System, Gamification Heuristics, React', {
    font: fontOblique,
    size: 8.5,
    color: colorMuted,
  });
  y -= 12;
  drawBullet('Designed a Gen Z personal finance experience replacing guilt-inducing spreadsheets with emotional spend-tagging and a 15-minute checkout pause friction loop.', '', 8.5, 10, 11);

  // ==================== SKILLS ====================
  drawSectionHeader('Technical and Design Skills');

  checkNewPage(40);
  drawBullet('JavaScript, HTML5, CSS3, PHP for building interactive and dynamic web applications, TypeScript, React, Tailwind CSS, Netlify, Vercel Edge.', 'Web Development: ', 8.5, 10, 11);
  drawBullet('SQL (Structured Query Language) for designing and managing relational databases, DBMS architecture, query optimization, schema normalization.', 'Database Management (DBMS): ', 8.5, 10, 11);
  drawBullet('C#, R (for data analytics), Python, C, C++, Java (Core), Data Structures & Algorithms (DSA), Git, GitHub version control.', 'Specialized & Modern Languages: ', 8.5, 10, 11);
  drawBullet('Context Engineering, Multimodal Prompt Engineering, Google Gemini API, Google AI Studio, AI-Assisted Prototyping.', 'AI & Context Engineering: ', 8.5, 10, 11);
  drawBullet('Software Development, Data Analysis, Software Testing & Quality Assurance, UI/UX Design, WCAG AAA Accessibility, Figma Design Systems, User Research.', 'Core Disciplines: ', 8.5, 10, 11);
  y -= 4;

  // ==================== HONORS & AWARDS ====================
  drawSectionHeader('Honors & Awards');

  checkNewPage(40);
  drawBullet('1st Runner-Up (National Prize) - AI Prompt & Image Generation Challenge, Unstop x NexaForge (2026)', '', 8.5, 10, 11.5);
  drawBullet('Top 10 Finalist (6th Place, Score: 96.0/100) - Prompt Run 2026, Frontend Arena x Unstop (2026)', '', 8.5, 10, 11.5);
  drawBullet('Rank #28 - WebRush 2026 6-Hour Timed Frontend Hackathon, Frontend Arena x Unstop (2026)', '', 8.5, 10, 11.5);
  drawBullet('National Participant - Bharatiya Antariksh Hackathon, Indian Space Research Organisation (ISRO, 2024)', '', 8.5, 10, 11.5);

  // ==================== CERTIFICATIONS ====================
  drawSectionHeader('Certifications');

  checkNewPage(40);
  drawBullet('Google Cloud Generative AI Studio Certificate - Google Cloud (Issued October 2026)', '', 8.5, 10, 11.5);
  drawBullet('Digital Marketing Foundations - LinkedIn Learning & National Association of State Boards of Accountancy (NASBA, 2026)', '', 8.5, 10, 11.5);
  drawBullet('Software Development Job Simulation - Datacom / Forage (Microservices, Java, Production Code Review, 2026)', '', 8.5, 10, 11.5);
  drawBullet('Data Visualisation: Empowering Business with Effective Insights - Tata Group / Forage (Executive Dashboards, 2026)', '', 8.5, 10, 11.5);

  // Save PDF bytes
  const pdfBytes = await pdfDoc.save();

  // Write to public/Sneha_Maurya_Resume.pdf and public/Sneha-Maurya-CV.pdf
  const publicDir = path.resolve(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const primaryResumePath = path.join(publicDir, 'Sneha_Maurya_Resume.pdf');
  const fallbackCvPath = path.join(publicDir, 'Sneha-Maurya-CV.pdf');
  const atsResumePath = path.join(publicDir, 'Sneha-Maurya-ATS-Resume.pdf');

  fs.writeFileSync(primaryResumePath, pdfBytes);
  fs.writeFileSync(fallbackCvPath, pdfBytes);
  fs.writeFileSync(atsResumePath, pdfBytes);

  console.log(`Generated ATS-friendly resume: ${primaryResumePath} (${pdfBytes.length} bytes)`);
}

generateResume().catch(console.error);
