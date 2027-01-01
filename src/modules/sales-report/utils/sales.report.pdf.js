import path from "node:path";
import { fileURLToPath } from "node:url";
import pdfmake from "pdfmake";

const pdfmakeEntry = fileURLToPath(import.meta.resolve("pdfmake"));
const pdfmakeDirectory = path.resolve(path.dirname(pdfmakeEntry), "..");
const fontDirectory = path.join(pdfmakeDirectory, "fonts", "Roboto");

pdfmake.setFonts({
  Roboto: {
    normal: path.join(fontDirectory, "Roboto-Regular.ttf"),
    bold: path.join(fontDirectory, "Roboto-Medium.ttf"),
    italics: path.join(fontDirectory, "Roboto-Italic.ttf"),
    bolditalics: path.join(fontDirectory, "Roboto-MediumItalic.ttf"),
  },
});
pdfmake.setLocalAccessPolicy((filePath) => filePath.startsWith(fontDirectory));

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const formatDate = (date) => new Date(date).toLocaleDateString("en-IN");

export const generateSalesReportPdf = async ({
  salesData,
  reportType,
  startDate,
  endDate,
}) => {
  const transactionRows = (salesData.transactions || []).map((transaction) => [
    formatDate(transaction.createdAt),
    `#${transaction.orderId ?? ""}`,
    transaction.customerName || "—",
    String(transaction.itemCount ?? 0),
    formatCurrency(transaction.totalAmount),
    `- ${formatCurrency(transaction.discount)}`,
    transaction.paymentMethod || "—",
  ]);

  const reportPeriod =
    reportType === "custom" && startDate && endDate
      ? `${formatDate(startDate)} – ${formatDate(endDate)}`
      : `${reportType[0].toUpperCase()}${reportType.slice(1)} report`;

  const docDefinition = {
    pageSize: "A4",
    pageOrientation: "landscape",
    pageMargins: [28, 32, 28, 36],
    defaultStyle: { font: "Roboto", fontSize: 9, color: "#202124" },
    header: () => ({
      text: `Mobiverse  |  ${reportPeriod}`,
      alignment: "right",
      color: "#6b7280",
      fontSize: 8,
      margin: [28, 12, 28, 0],
    }),
    footer: (currentPage, pageCount) => ({
      columns: [
        {
          text: "This report includes successfully delivered orders.",
          color: "#6b7280",
          fontSize: 8,
        },
        {
          text: `Page ${currentPage} of ${pageCount}`,
          alignment: "right",
          color: "#6b7280",
          fontSize: 8,
        },
      ],
      margin: [28, 0, 28, 12],
    }),
    content: [
      { text: "Sales Report", fontSize: 22, bold: true, margin: [0, 0, 0, 3] },
      {
        text: `Generated ${formatDate(new Date())}  •  ${reportPeriod}`,
        color: "#6b7280",
        margin: [0, 0, 0, 16],
      },
      {
        columns: [
          {
            text: [
              { text: "TOTAL SALES\n", fontSize: 8, color: "#6b7280" },
              { text: formatCurrency(salesData.totalSales), bold: true, fontSize: 15 },
            ],
          },
          {
            text: [
              { text: "TOTAL ORDERS\n", fontSize: 8, color: "#6b7280" },
              { text: String(salesData.totalOrders || 0), bold: true, fontSize: 15 },
            ],
          },
          {
            text: [
              { text: "TOTAL DISCOUNTS\n", fontSize: 8, color: "#6b7280" },
              { text: `- ${formatCurrency(salesData.totalDiscounts)}`, bold: true, fontSize: 15, color: "#b42318" },
            ],
          },
        ],
        columnGap: 12,
        margin: [0, 0, 0, 18],
      },
      {
        table: {
          headerRows: 1,
          keepWithHeaderRows: 1,
          widths: [62, 72, "*", 34, 72, 72, 75],
          body: [
            [
              { text: "DATE", style: "tableHeader" },
              { text: "ORDER ID", style: "tableHeader" },
              { text: "CUSTOMER", style: "tableHeader" },
              { text: "ITEMS", style: "tableHeader", alignment: "center" },
              { text: "AMOUNT", style: "tableHeader", alignment: "right" },
              { text: "DISCOUNT", style: "tableHeader", alignment: "right" },
              { text: "PAYMENT", style: "tableHeader" },
            ],
            ...transactionRows,
            [
              { text: "TOTAL", colSpan: 4, alignment: "right", bold: true },
              {},
              {},
              {},
              { text: formatCurrency(salesData.totalSales), bold: true, alignment: "right" },
              { text: `- ${formatCurrency(salesData.totalDiscounts)}`, bold: true, alignment: "right", color: "#b42318" },
              "",
            ],
          ],
        },
        layout: {
          fillColor: (rowIndex) => (rowIndex === 0 || rowIndex === transactionRows.length + 1 ? "#f3f4f6" : null),
          hLineColor: () => "#d1d5db",
          vLineColor: () => "#d1d5db",
          paddingLeft: () => 7,
          paddingRight: () => 7,
          paddingTop: () => 6,
          paddingBottom: () => 6,
        },
      },
    ],
    styles: {
      tableHeader: { bold: true, fontSize: 8, color: "#4b5563" },
    },
  };

  return pdfmake.createPdf(docDefinition).getBuffer();
};
