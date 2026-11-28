import { WHATSAPP_DISPLAY } from '../data/expeditions';

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

export function downloadRwenzoriGuidePdf(recipientEmail: string): void {
  const lines: { text: string; size: number; yOffset: number; bold?: boolean }[] = [
    { text: 'SANKOFA TOURS AND TRAVELS', size: 11, yOffset: 750, bold: true },
    { text: '2027 Rwenzori Mountains Expedition Dossier', size: 22, yOffset: 722, bold: true },
    {
      text: `Prepared for: ${recipientEmail}   |   Kasese & Kampala Operations (EAT UTC+3)`,
      size: 10,
      yOffset: 698,
    },
    { text: '-------------------------------------------------------------------------', size: 10, yOffset: 682 },
    { text: '01. ROUTE COMPARISON AT A GLANCE', size: 13, yOffset: 658, bold: true },
    { text: 'Central Circuit Trail (7 Days | Max 5,109 m | Nyakalengija Gate)', size: 11, yOffset: 638, bold: true },
    { text: 'Classic loop via Nyabitaba, John Matte, Bigo Bog, Bujuku, Elena Hut, Kitandara.', size: 10, yOffset: 622 },
    { text: 'Starting from USD 2,650 per climber (small group) / USD 3,150 private.', size: 10, yOffset: 608 },
    { text: 'Kilembe Southern Glacier Route (8 Days | Max 5,109 m | Kilembe Gate)', size: 11, yOffset: 584, bold: true },
    { text: 'Secluded southern ridge via Sine, Mutinda, Bugata, Hunwick Camp & seven lakes.', size: 10, yOffset: 568 },
    { text: 'Starting from USD 2,980 per climber (small group) / USD 3,450 private.', size: 10, yOffset: 554 },
    { text: '02. FIVE ECOLOGICAL ZONES (1,600 M TO 5,109 M)', size: 13, yOffset: 524, bold: true },
    { text: '1,600 m - 2,200 m : Equatorial Montane Forest (18C - 24C)', size: 10, yOffset: 504 },
    { text: '2,200 m - 3,000 m : Bamboo & Mimulopsis Belt (10C - 16C)', size: 10, yOffset: 488 },
    { text: '3,000 m - 3,800 m : Giant Heather & Hanging Moss Cloud Forest (4C - 11C)', size: 10, yOffset: 472 },
    { text: '3,800 m - 4,500 m : Afro-Alpine Giant Lobelia & Glacial Lakes (-1C - 7C)', size: 10, yOffset: 456 },
    { text: '4,500 m - 5,109 m : Stanley Glacier & Margherita Peak (-8C - 2C)', size: 10, yOffset: 440 },
    { text: '03. ESSENTIAL PACKING & TECHNICAL CHECKLIST', size: 13, yOffset: 410, bold: true },
    { text: '- Provided by Sankofa: 12-point crampons, harness, helmet, ice axe, bog boots.', size: 10, yOffset: 390 },
    { text: '- Footwear: Broken-in B2 rigid mountaineering boots + wool trekking socks.', size: 10, yOffset: 374 },
    { text: '- Shell & Warmth: 3-layer Gore-Tex shell, 800-fill down parka, thermal gloves.', size: 10, yOffset: 358 },
    { text: '- Sleep & Light: -10C comfort sleeping bag, 400+ lumen headlamp, 3L hydration.', size: 10, yOffset: 342 },
    { text: '04. PEAK SUMMIT WINDOWS & EAST AFRICA PAIRINGS', size: 13, yOffset: 312, bold: true },
    { text: 'Dry Seasons: June - August and December - February offer clearest glacier dawns.', size: 10, yOffset: 292 },
    { text: 'Pairings: Bwindi Gorilla Permits (4-6d), Queen Elizabeth Safari, Serengeti.', size: 10, yOffset: 276 },
    { text: '05. DIRECT EXPEDITION DESK', size: 13, yOffset: 244, bold: true },
    { text: `WhatsApp & Direct Guide Desk: ${WHATSAPP_DISPLAY}`, size: 10, yOffset: 224 },
    { text: 'Email: expeditions@sankofatours.ug  |  Kasese & Kampala, Uganda', size: 10, yOffset: 208 },
    { text: 'Sankofa: Return and fetch it. Heritage in every step.', size: 10, yOffset: 176 },
  ];

  const streamCommands = lines
    .map((line) => {
      const font = line.bold ? '/F2' : '/F1';
      return `BT ${font} ${line.size} Tf 50 ${line.yOffset} Td (${escapePdfText(line.text)}) Tj ET`;
    })
    .join('\n');

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n'
  );
  objects.push(
    `4 0 obj\n<< /Length ${streamCommands.length} >>\nstream\n${streamCommands}\nendstream\nendobj\n`
  );
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Sankofa-2027-Rwenzori-Expedition-Dossier.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
