import { jsPDF } from "jspdf";
import type { Specimen } from "@shared/schema";

export function exportToJSON(specimens: Specimen[], filename: string = "erocks-collection.json") {
  const data = {
    exported: new Date().toISOString(),
    count: specimens.length,
    collection: "TVM Cornish Minerals",
    specimens: specimens,
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportToPDF(specimens: Specimen[], filename: string = "erocks-collection.pdf") {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const maxWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  const exportDate = new Date();
  const dateStr = exportDate.toLocaleDateString();
  const timeStr = exportDate.toLocaleTimeString();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("e-Rocks Collection Export", margin, yPosition);
  
  yPosition += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`TVM Cornish Minerals Collection`, margin, yPosition);
  
  yPosition += 6;
  doc.text(`Exported: ${dateStr} at ${timeStr}`, margin, yPosition);
  
  yPosition += 6;
  doc.text(`Total Specimens: ${specimens.length}`, margin, yPosition);
  
  yPosition += 12;
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.5);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  
  yPosition += 10;

  const addWrappedText = (text: string, x: number, fontSize: number = 10, isBold: boolean = false): number => {
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxWidth - (x - margin));
    
    lines.forEach((line: string) => {
      if (yPosition > pageHeight - 20) {
        doc.addPage();
        yPosition = margin;
      }
      doc.text(line, x, yPosition);
      yPosition += fontSize === 12 ? 7 : 6;
    });
    
    return yPosition;
  };

  specimens.forEach((specimen, index) => {
    if (yPosition > pageHeight - 50) {
      doc.addPage();
      yPosition = margin;
    }

    yPosition = addWrappedText(`${index + 1}. ${specimen.title}`, margin, 12, true);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    
    yPosition = addWrappedText(`SKU: ${specimen.sku}`, margin + 5);
    yPosition = addWrappedText(`Locality: ${specimen.locality_full}`, margin + 5);
    yPosition = addWrappedText(`Minerals: ${specimen.minerals.join(", ")}`, margin + 5);
    yPosition = addWrappedText(`Node ID: ${specimen.nid}`, margin + 5);
    
    doc.setTextColor(220, 38, 38);
    yPosition = addWrappedText(`https://e-rocks.com/item/${specimen.nid}`, margin + 5);
    doc.setTextColor(0, 0, 0);
    
    yPosition += 4;
  });

  doc.save(filename);
}
