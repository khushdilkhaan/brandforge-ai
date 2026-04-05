import { Download } from "lucide-react";
import { useState } from "react";

export default function ExportButton({ businessName }) {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    const target = document.getElementById("brand-result-export");

    if (!target || exporting) {
      return;
    }

    try {
      setExporting(true);

      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf")
      ]);

      const pages = Array.from(target.querySelectorAll(".pdf-page"));
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4"
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      for (let index = 0; index < pages.length; index += 1) {
        const page = pages[index];

        const canvas = await html2canvas(page, {
          scale: 2,
          backgroundColor: "#f6efe4",
          useCORS: true,
          windowWidth: page.scrollWidth
        });

        if (index > 0) {
          pdf.addPage();
        }

        pdf.addImage(
          canvas.toDataURL("image/png"),
          "PNG",
          0,
          0,
          pageWidth,
          pageHeight,
          undefined,
          "FAST"
        );
      }

      const safeFileName = `${businessName}-brand-guide.pdf`.replace(/[<>:"/\\|?*]+/g, "");
      pdf.save(safeFileName);
    } catch (error) {
      console.error("PDF export failed:", error);
      window.alert("Unable to export PDF right now. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      className="brutalist-btn secondary"
      type="button"
      onClick={handleExport}
      disabled={exporting}
    >
      <Download size={18} />
      {exporting ? "Exporting..." : "Export PDF"}
    </button>
  );
}
