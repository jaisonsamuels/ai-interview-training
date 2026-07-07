import jsPDF from "jspdf";

/**
 * Generates a simple, readable PDF report for a completed interview.
 * Keeps layout intentionally plain (no external assets) so it works
 * reliably across browsers.
 */
export const generateReportPdf = (interview) => {
  const doc = new jsPDF();
  const marginX = 14;
  let y = 20;

  doc.setFontSize(18);
  doc.text("AI Interview Report", marginX, y);
  y += 10;

  doc.setFontSize(11);
  doc.text(`Category: ${interview.category}`, marginX, y);
  y += 6;
  doc.text(`Difficulty: ${interview.difficulty}`, marginX, y);
  y += 6;
  doc.text(`Average Score: ${interview.averageScore} / 10`, marginX, y);
  y += 10;

  interview.questions.forEach((q, idx) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    doc.setFontSize(12);
    doc.text(`Q${idx + 1}: ${doc.splitTextToSize(q.questionText, 180)}`, marginX, y);
    y += 8;

    doc.setFontSize(10);
    doc.text(doc.splitTextToSize(`Your answer: ${q.userAnswer || "—"}`, 180), marginX, y);
    y += 10;
    doc.text(`Score: ${q.score ?? "—"} / 10`, marginX, y);
    y += 8;
    y += 4;
  });

  doc.save(`interview-report-${interview._id}.pdf`);
};
