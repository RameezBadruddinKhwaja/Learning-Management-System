import jsPDF from 'jspdf';

export async function generateCertificate({
  studentName,
  courseName,
  instructorName,
  completionDate,
  verificationCode,
}: {
  studentName: string;
  courseName: string;
  instructorName: string;
  completionDate: string;
  verificationCode: string;
}): Promise<Buffer> {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Background
  pdf.setFillColor(248, 250, 252);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  // Border
  pdf.setDrawColor(59, 130, 246);
  pdf.setLineWidth(2);
  pdf.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Inner border
  pdf.setDrawColor(147, 197, 253);
  pdf.setLineWidth(0.5);
  pdf.rect(15, 15, pageWidth - 30, pageHeight - 30);

  // Title
  pdf.setFontSize(40);
  pdf.setTextColor(59, 130, 246);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Certificate of Completion', pageWidth / 2, 40, { align: 'center' });

  // Subtitle
  pdf.setFontSize(14);
  pdf.setTextColor(100, 116, 139);
  pdf.setFont('helvetica', 'normal');
  pdf.text('This is to certify that', pageWidth / 2, 60, { align: 'center' });

  // Student name
  pdf.setFontSize(32);
  pdf.setTextColor(15, 23, 42);
  pdf.setFont('helvetica', 'bold');
  pdf.text(studentName, pageWidth / 2, 80, { align: 'center' });

  // Completion text
  pdf.setFontSize(14);
  pdf.setTextColor(100, 116, 139);
  pdf.setFont('helvetica', 'normal');
  pdf.text('has successfully completed the course', pageWidth / 2, 100, { align: 'center' });

  // Course name
  pdf.setFontSize(24);
  pdf.setTextColor(59, 130, 246);
  pdf.setFont('helvetica', 'bold');
  pdf.text(courseName, pageWidth / 2, 120, { align: 'center' });

  // Date
  pdf.setFontSize(12);
  pdf.setTextColor(100, 116, 139);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Completed on ${new Date(completionDate).toLocaleDateString()}`, pageWidth / 2, 140, {
    align: 'center',
  });

  // Instructor signature
  pdf.setFontSize(14);
  pdf.setTextColor(15, 23, 42);
  pdf.setFont('helvetica', 'italic');
  pdf.text(instructorName, pageWidth / 2, 165, { align: 'center' });
  pdf.setFont('helvetica', 'normal');
  pdf.text('Instructor', pageWidth / 2, 172, { align: 'center' });

  // Draw signature line
  pdf.setDrawColor(203, 213, 225);
  pdf.line(pageWidth / 2 - 40, 163, pageWidth / 2 + 40, 163);

  // Verification code
  pdf.setFontSize(10);
  pdf.setTextColor(148, 163, 184);
  pdf.text(`Verification Code: ${verificationCode}`, pageWidth / 2, 190, { align: 'center' });

  // Return as buffer (for Node.js environment, in browser use pdf.output('blob'))
  return Buffer.from(pdf.output('arraybuffer'));
}
