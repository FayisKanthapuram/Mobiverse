import { getDeliveredSalesReportService } from "./sales.report.service.js";
import { generateSalesReportExcel } from "./utils/sales.report.excel.js";
import { HttpStatus } from "../../shared/constants/statusCode.js";
import { AppError } from "../../shared/utils/app.error.js";
import { generateSalesReportPdf } from "./utils/sales.report.pdf.js";

// Sales report controller - admin report endpoints
// Render sales report page
export const loadSalesReport = async (req, res) => {
  const {
    reportType = "daily",
    startDate,
    endDate,
    page = 1,
    limit = 4,
  } = req.query;

  const data = await getDeliveredSalesReportService({
    reportType,
    startDate,
    endDate,
    page: Number(page),
    limit: Number(limit),
  });

  res.status(HttpStatus.OK).render("admin/sales-report", {
    pageTitle: "Sales Report",
    pageJs: "sales-report",
    ...data,
    reportType,
    startDate,
    endDate,
  });
};

// Download sales report (Excel)
export const loadSalesReportDownload = async (req, res) => {
  const { reportType = "daily", startDate, endDate } = req.query;

  const MAX_EXCEL_LIMIT = 200000;

  const data = await getDeliveredSalesReportService({
    reportType,
    startDate,
    endDate,
    page: 1,
    limit: MAX_EXCEL_LIMIT, // fetch all
  });
  return generateSalesReportExcel(res, data.salesData);
};

// Download sales report PDF
export const loadSalesReportPDF = async (req, res) => {
  const {
    reportType = "daily",
    startDate,
    endDate,
    limit = 1000, // Default safe limit
  } = req.query;

  if (Number(limit) > 100000) {
    throw new AppError(
      "Maximum PDF download limit exceeded",
      HttpStatus.BAD_REQUEST
    );
  }

  const data = await getDeliveredSalesReportService({
    reportType,
    startDate,
    endDate,
    page: 1,
    limit: Number(limit),
  });

  const pdfBuffer = await generateSalesReportPdf({
    salesData: data.salesData,
    reportType,
    startDate,
    endDate,
  });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename="sales-report-${Date.now()}.pdf"`,
    "Content-Length": pdfBuffer.length,
  });

  res.end(pdfBuffer);
};
