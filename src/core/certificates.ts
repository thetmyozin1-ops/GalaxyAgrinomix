import QRCode from 'qrcode';
import { jsPDF } from 'jspdf';
import type { Certificate } from './types';

export function getVerificationUrl(certId: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://galaxyagrinomix.com';
  return `${origin}/?verify=${encodeURIComponent(certId)}`;
}

export async function generateQrDataUrl(certId: string, size = 180): Promise<string> {
  const verifyUrl = getVerificationUrl(certId);
  return QRCode.toDataURL(verifyUrl, {
    width: size,
    margin: 1,
    color: {
      dark: '#143326',
      light: '#FFFFFF',
    },
    errorCorrectionLevel: 'M',
  });
}

export function buildLinkedInAddUrl(cert: Certificate): string {
  const issued = new Date(cert.issuedAt);
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name:
      cert.type === 'master'
        ? 'Master Certified Agricultural Technician'
        : cert.type === 'research'
        ? 'Special Honors Certificate in Applied Agricultural Research'
        : `${cert.snapshot.module_title_en} — ${cert.snapshot.academy_name_en}`,
    organizationName: cert.snapshot.academy_name_en,
    issueYear: String(issued.getFullYear()),
    issueMonth: String(issued.getMonth() + 1),
    certId: cert.id,
    certUrl: getVerificationUrl(cert.id),
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Generates a high-resolution Landscape A4 Certificate PDF using jsPDF.
 * Renders via HTML5 Canvas first so Unicode branding, SVG logo, E-Signature,
 * gold guilloche borders, and QR code embed crisply with zero broken glyphs.
 */
export async function downloadCertificatePdf(cert: Certificate): Promise<void> {
  const qrDataUrl = await generateQrDataUrl(cert.id, 240);
  const snap = cert.snapshot;

  const width = 1754; // A4 landscape @ ~150dpi
  const height = 1240;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Crisp warm parchment-white background
    ctx.fillStyle = '#FCFBF7';
    ctx.fillRect(0, 0, width, height);

    // Outer forest green frame
    ctx.strokeStyle = '#143326';
    ctx.lineWidth = 24;
    ctx.strokeRect(36, 36, width - 72, height - 72);

    // Inner burnished gold frame
    ctx.strokeStyle = '#C29638';
    ctx.lineWidth = 4;
    ctx.strokeRect(66, 66, width - 132, height - 132);
    ctx.strokeStyle = '#EAD8AC';
    ctx.lineWidth = 2;
    ctx.strokeRect(78, 78, width - 156, height - 156);

    // Corner gold ornaments
    const corners = [
      [88, 88],
      [width - 88, 88],
      [88, height - 88],
      [width - 88, height - 88],
    ];
    ctx.fillStyle = '#C29638';
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Academy logo (frozen snapshot)
    const logoImg = await loadImage(snap.logo_url);
    if (logoImg) {
      ctx.drawImage(logoImg, width / 2 - 48, 118, 96, 96);
    }

    // Academy header text (frozen snapshot)
    ctx.textAlign = 'center';
    ctx.fillStyle = '#143326';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(snap.academy_name_en, width / 2, 268);

    ctx.fillStyle = '#5C4C3D';
    ctx.font = '24px "Noto Sans Myanmar", sans-serif';
    ctx.fillText(snap.academy_name_mm, width / 2, 310);

    // Gold divider
    ctx.strokeStyle = '#C29638';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 180, 340);
    ctx.lineTo(width / 2 + 180, 340);
    ctx.stroke();

    // Certificate label
    const kindLabel =
      cert.type === 'master'
        ? 'MASTER CERTIFIED AGRICULTURAL TECHNICIAN DIPLOMA'
        : cert.type === 'research'
        ? 'SPECIAL HONORS CERTIFICATE IN APPLIED AGRICULTURAL RESEARCH'
        : 'CERTIFICATE OF TECHNICAL COMPETENCY';
    ctx.fillStyle = '#87651F';
    ctx.font = '600 22px sans-serif';
    ctx.fillText(kindLabel, width / 2, 404);

    ctx.fillStyle = '#5C4C3D';
    ctx.font = 'italic 26px Georgia, serif';
    ctx.fillText('This formally certifies that', width / 2, 474);

    // Student Name
    ctx.fillStyle = '#0C2118';
    ctx.font = 'bold 68px Georgia, serif';
    ctx.fillText(cert.studentName, width / 2, 566);

    // Underline under name
    ctx.strokeStyle = '#CFC5B9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 360, 594);
    ctx.lineTo(width / 2 + 360, 594);
    ctx.stroke();

    ctx.fillStyle = '#5C4C3D';
    ctx.font = '24px sans-serif';
    ctx.fillText('has fulfilled all assessment standards and demonstrated technical proficiency in', width / 2, 654);

    // Module / Course Title (frozen snapshot)
    ctx.fillStyle = '#143326';
    ctx.font = 'bold 40px Georgia, serif';
    ctx.fillText(snap.module_title_en, width / 2, 722);

    ctx.fillStyle = '#5C4C3D';
    ctx.font = '22px "Noto Sans Myanmar", sans-serif';
    ctx.fillText(snap.module_title_mm, width / 2, 766);

    // Score & Date row
    const issuedDate = new Date(snap.issued_at).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    ctx.fillStyle = '#2B241D';
    ctx.font = '600 24px sans-serif';
    ctx.fillText(`Assessment Score: ${snap.score}%   •   Issued: ${issuedDate}`, width / 2, 838);

    // Signature block (left)
    const sigImg = await loadImage(snap.signature_url);
    if (sigImg) {
      ctx.drawImage(sigImg, 210, 918, 280, 78);
    }
    ctx.strokeStyle = '#143326';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(190, 1012);
    ctx.lineTo(520, 1012);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#143326';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(snap.signatory_name_en, 190, 1048);
    ctx.fillStyle = '#5C4C3D';
    ctx.font = '19px sans-serif';
    ctx.fillText(snap.signatory_title_en, 190, 1080);

    // Verification Metadata (center)
    ctx.textAlign = 'center';
    ctx.fillStyle = '#87651F';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(cert.id, width / 2, 1018);
    ctx.fillStyle = '#5C4C3D';
    ctx.font = '18px sans-serif';
    ctx.fillText('Verify authenticity via QR code or online registry', width / 2, 1052);
    ctx.font = '16px monospace';
    ctx.fillText(`?verify=${cert.id}`, width / 2, 1082);

    // QR Code (right)
    const qrImg = await loadImage(qrDataUrl);
    if (qrImg) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(width - 374, 902, 184, 184);
      ctx.strokeStyle = '#E4DDD4';
      ctx.lineWidth = 2;
      ctx.strokeRect(width - 374, 902, 184, 184);
      ctx.drawImage(qrImg, width - 364, 912, 164, 164);
    }

    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const imgData = canvas.toDataURL('image/jpeg', 0.94);
    pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210);
    pdf.save(`${cert.id}-${cert.studentName.replace(/\s+/g, '_')}.pdf`);
    return;
  }

  // Fallback plain jsPDF if canvas unavailable
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  pdf.setFontSize(24);
  pdf.text(snap.academy_name_en, 148, 45, { align: 'center' });
  pdf.setFontSize(32);
  pdf.text(cert.studentName, 148, 95, { align: 'center' });
  pdf.setFontSize(18);
  pdf.text(snap.module_title_en, 148, 125, { align: 'center' });
  pdf.setFontSize(12);
  pdf.text(`Certificate ID: ${cert.id}  |  Score: ${cert.score}%`, 148, 155, { align: 'center' });
  pdf.save(`${cert.id}.pdf`);
}
