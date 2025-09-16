import { jsPDF } from "jspdf";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";

export const plainTemplate = (payload: any): Buffer => {
  const doc = new jsPDF({ orientation: "p" }); // Landscape mode
  // Set common properties
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;

  const rightMargin = 5; // Consistent right margin
  const leftMargin = 5; // Left margin
  // Header details
  const headerDetails = {
    companyName: payload?.supplierName,
    address: payload?.supplierAddress,
    phone: payload?.supplierContact,
    email: payload?.supplier?.email,
    website: payload?.supplierWebsite,
  };

  // Function to center text
  const centerText = (text: string, y: number) => {
    const textWidth = doc.getTextWidth(text);
    const x = (pageWidth - textWidth) / 2;
    doc.text(text, x, y - 0.5);
  };

  // Add header at the top center
  doc.setFontSize(16);
  doc.setFont("times", "bold");
  centerText(headerDetails?.companyName ?? '', 15);

  doc.setFontSize(10);
  doc.setFont("times", "normal");
  centerText(headerDetails?.address ?? '', 25); // Reduced spacing
  centerText(headerDetails?.phone ?? '', 30);
  centerText(headerDetails?.email ?? '', 35);
  centerText(headerDetails?.website ?? '', 40);

  // Supplier TIN
  doc.setFontSize(10);
  doc.text("Supplier Tin:", leftMargin, 50, { align: "left" });
  //SUPPLIER TIN VALUE
  const supplierTinValueX = doc.getTextWidth("Supplier Tin:") + leftMargin;
  doc.text(`${payload?.supplier?.TIN ?? ""}`, supplierTinValueX, 50, {
    align: "left",
  });

  if (payload?.supplier?.registrationNo) {
    doc.text("Supplier Registration No:", leftMargin, 55, { align: "left" });
    //SUPPLIER Registration No VALUE
    const supplierRegValueX =
      doc.getTextWidth("Supplier Registration No:") + leftMargin;
    doc.text(
      `${payload?.supplier?.registrationNo ?? ""}`,
      supplierRegValueX,
      55,
      { align: "left" }
    );
  } else if (payload?.supplier?.mykadIdNo) {
    doc.text("Supplier MykadId No:", leftMargin, 55, { align: "left" });
    //SUPPLIER Registration No VALUE
    const supplierRegValueX =
      doc.getTextWidth("Supplier MykadId No:") + leftMargin;
    doc.text(`${payload?.supplier?.mykadIdNo ?? ""}`, supplierRegValueX, 55, {
      align: "left",
    });
  } else if (payload?.supplier?.passportNumber) {
    doc.text("Supplier Passport No:", leftMargin, 55, { align: "left" });
    //SUPPLIER Registration No VALUE
    const supplierRegValueX =
      doc.getTextWidth("Supplier Passport No:") + leftMargin;
    doc.text(
      `${payload?.supplier?.passportNumber ?? ""}`,
      supplierRegValueX,
      55,
      { align: "left" }
    );
  } else {
    doc.text("Supplier army No:", leftMargin, 55, { align: "left" });
    //SUPPLIER Registration No VALUE
    const supplierRegValueX =
      doc.getTextWidth("Supplier army No:") + leftMargin;
    doc.text(`${payload?.supplier?.armyNumber ?? ""}`, supplierRegValueX, 55, {
      align: "left",
    });
  }

  doc.text("Supplier SST ID:", leftMargin, 60, { align: "left" });
  //SUPPLIER SST VALUE
  const supplierSSTValueX = doc.getTextWidth("Supplier SST ID:") + leftMargin;
  doc.text(
    `${payload?.supplier?.sstRegistrationNumber ?? ""}`,
    supplierSSTValueX,
    60,
    { align: "left" }
  );

  doc.text("Supplier MSIC Code:", leftMargin, 65, { align: "left" });
  //SUPPLIER MSIC VALUE
  const supplierMSICValueX =
    doc.getTextWidth("Supplier MSIC Code:") + leftMargin;
  doc.text(
    `${payload?.supplier?.msicCode?.msicCode ?? ""}`,
    supplierMSICValueX,
    65,
    { align: "left" }
  );

  doc.text("Supplier business activity description:", leftMargin, 70, {
    align: "left",
  });
  //SUPPLIER business activity  VALUE
  const supplierBusinessActivityValueX =
    doc.getTextWidth("Supplier business activity description:") + leftMargin;
  const wrappedText = doc.splitTextToSize(
    `${payload?.supplier?.businessActivityDescription ?? ""}`,
    130
  );
  doc.text(wrappedText, supplierBusinessActivityValueX, 70, { align: "left" });

  // EInvoice

  doc.setFontSize(10);
  doc.setFont("times", "bold");
  doc.text("E-Invoice", 130, 50, { align: "left" });

  //EInvoice Type
  doc.setFont("times", "normal");
  doc.text("E-Invoice Type :", 130, 55, { align: "left" });

  //EInvoice Type value
  const eInvoiceTypeX = doc.getTextWidth("E-Invoice Type :") + 130;
  doc.text(`${payload?.invoiceType}`, eInvoiceTypeX + 0.5, 55, {
    align: "left",
  });

  //EInvoice Version
  doc.setFont("times", "normal");
  doc.text("E-Invoice Version:", 130, 60, { align: "left" });

  //EInvoice Version value
  const eInvoiceVersionX = doc.getTextWidth("E-Invoice Version:") + 130;
  doc.text(`${payload?.invoiceVersion}`, eInvoiceVersionX, 60, {
    align: "left",
  });

  //EInvoice Number
  doc.setFont("times", "normal");
  doc.text("E-Invoice Number:", 130, 65, { align: "left" });

  //EInvoice Number value
  const eInvoiceNumberX = doc.getTextWidth("E-Invoice Number:") + 130;
  doc.text(`${payload?.eInvoiceCode ?? "N/A"}`, eInvoiceNumberX, 65, {
    align: "left",
  });

  //UUID
  doc.setFont("times", "normal");
  doc.text("UUID:", 130, 70, { align: "left" });

  //UUID value
  const UUIDX = doc.getTextWidth("UUID:") + 130;
  doc.text(`${payload?.uuid ?? "N/A"}`, UUIDX, 70, { align: "left" });

  //Original Ref no
  doc.setFont("times", "normal");
  doc.text("Original Invoice Ref No :", 130, 75, { align: "left" });

  //Original Ref no value
  const originalInvRefNoX = doc.getTextWidth("Original Invoice Ref No :") + 130;
  doc.text(`${payload?.originalIrbmUIN ?? "N/A"}`, originalInvRefNoX, 75, {
    align: "left",
  });

  //Invoice Date and Time
  doc.setFont("times", "normal");
  doc.text("Invoice Date and Time :", 130, 80, { align: "left" });

  //Invoice Date and Time value
  const invoiceDateTimeX = doc.getTextWidth("Invoice Date and Time :") + 130;
  doc.text(
    `${payload?.eInvoiceDate ?? ""} ${payload?.eInvoiceTime}`,
    invoiceDateTimeX,
    80,
    { align: "left" }
  );

  doc.line(leftMargin, 85, pageWidth - rightMargin, 85);

  // Buyer TIN
  doc.setFontSize(10);
  doc.text("Buyer Tin:", leftMargin, 90, { align: "left" });
  //Buyer TIN VALUE
  const buyerTinValueX = doc.getTextWidth("Buyer Tin:") + leftMargin;
  doc.text(`${payload?.buyer?.TIN ?? ""}`, buyerTinValueX, 90, {
    align: "left",
  });

  // Buyer Name
  doc.setFontSize(10);
  doc.text("Buyer Name:", leftMargin, 95, { align: "left" });
  //Buyer Name VALUE
  const buyerNameValueX = doc.getTextWidth("Buyer Name:") + leftMargin;
  doc.text(`${payload?.buyer?.name ?? ""}`, buyerNameValueX, 95, {
    align: "left",
  });

  // Buyer Identification
  doc.text("Business Identification number:", leftMargin, 100, {
    align: "left",
  });
  //Buyer Identification VALUE
  const buyerBusinessIdentificationValueX =
    doc.getTextWidth("Business Identification number:") + leftMargin;
  doc.text(
    `${payload?.businessIdentificationNumber ?? ""}`,
    buyerBusinessIdentificationValueX,
    100,
    { align: "left" }
  );

  // Buyer Address
  doc.text("Business Address:", leftMargin, 105, { align: "left" });
  //Buyer Address VALUE
  const buyerAddressValueX = doc.getTextWidth("Business Address:") + leftMargin;
  const buyerAddressWrappedText = doc.splitTextToSize(
    `${payload?.buyerAddress ?? ""}`,
    100
  );
  doc.text(buyerAddressWrappedText, buyerAddressValueX, 105, { align: "left" });

  // Buyer Contact Number
  doc.text("Buyer Contact Number:", leftMargin, 115, { align: "left" });
  //Buyer Contact Number VALUE
  const buyercontactNoValueX =
    doc.getTextWidth("Buyer Contact Number:") + leftMargin;
  doc.text(`${payload?.buyerContactNumber ?? ""}`, buyercontactNoValueX, 115, {
    align: "left",
  });

  // Buyer Email
  doc.text("Buyer Email:", leftMargin, 120, { align: "left" });
  //Buyer Email VALUE
  const buyerEmailValueX = doc.getTextWidth("Buyer Email:") + leftMargin;
  doc.text(`${payload?.buyerEmail ?? ""}`, buyerEmailValueX, 120, {
    align: "left",
  });

  // Payment Mode
  doc.text("Payment Mode :", 130, 90, { align: "left" });

  //Payment Mode
  const paymentModeX = doc.getTextWidth("Payment Mode :") + 130;
  doc.text(`${payload?.paymentMode ?? "N/A"}`, paymentModeX, 90, {
    align: "left",
  });

  // Invoice Currency Code:
  doc.text("Invoice Currency Code:", 130, 95, { align: "left" });

  //Invoice Currency Code value
  const currencyCodeX = doc.getTextWidth("Invoice Currency Code:") + 130;
  doc.text(`${payload?.invoiceCurrencyCode ?? "N/A"}`, currencyCodeX, 95, {
    align: "left",
  });

  //Table Header
  const tableHeaders = [
    "Classification",
    "Description",
    "Tariff Code",
    "Measurement (UOM)",
    "Quantity",
    "Unit Price",
    "Sub Total",
    "Discount Rate",
    "Discount Amount",
    "Tax Rate",
    "Tax Amount",
    "Total   (incl.Tax)",
  ];

  const tableStartY = 125;

  const itemsData: any[] = payload?.invoiceDetails.map((inv: any) => [
    inv?.classification ?? "",
    inv?.productDescription ?? "",
    inv?.productTariffCode ?? "",
    inv?.measurement ?? "",
    inv?.quantity ?? 0,
    inv?.unitPrice ? inv?.unitPrice : 0,
    inv?.subTotal1 ?? 0,
    inv?.discountRate ?? 0,
    inv?.discountAmount ?? 0,
    inv?.taxRate ? `${inv?.taxRate} %` : 0 + "%",
    inv?.taxAmount ?? 0,
    inv?.subTotal ?? 0,
  ]);
  const headerStyles = {
    fillColor: "black",
    textColor: "white",
    fontFamily: "times",
    fontStyle: "bold",
  };
  const columnWidths = [20, 20, 20, 20, 15, 15, 15, 15, 15, 10, 15, 22];
  autoTable(doc, {
    head: [tableHeaders],
    body: itemsData,
    startY: tableStartY, // Starting Y position for the table
    headStyles: {
      fillColor: headerStyles.fillColor,
      textColor: headerStyles.textColor,
      fontStyle: "bold",
      fontSize: 8, // Adjust the font size as needed
      font: "times", // Set the font family
      halign: "center",
    },
    columnStyles: {
      0: { cellWidth: columnWidths[0], halign: "center" }, // Adjust column widths as needed
      1: { cellWidth: columnWidths[1] },
      2: { cellWidth: columnWidths[2], halign: "center" },
      3: { cellWidth: columnWidths[3], halign: "left" },
      4: { cellWidth: columnWidths[4], halign: "right" },
      5: { cellWidth: columnWidths[5], halign: "right" },
      6: { cellWidth: columnWidths[6], halign: "right" },
      7: { cellWidth: columnWidths[7], halign: "right" },
      8: { cellWidth: columnWidths[8], halign: "right" },
      9: { cellWidth: columnWidths[9], halign: "right" },
      10: { cellWidth: columnWidths[10], halign: "right" },
      11: { cellWidth: columnWidths[11], halign: "right" },
      12: { cellWidth: columnWidths[12], halign: "right" },
    },
    bodyStyles: {
      fontSize: 8, // Adjust the font size for the body
      font: "times", // Set the font family for the body
      cellPadding: { top: 1, right: 3, bottom: 1, left: 3 }, // Adjust cell padding
      textColor: [0, 0, 0], // Set text color for the body
    },
    margin: { top: 5, left: 5 },
  });

  let productDesMaxWidth: number;
  if (payload?.invoiceDetails.length > 0) {
    productDesMaxWidth = Math.max(
      ...payload.invoiceDetails.map((line: any) => {
        if (line.description && line.description.length > 0) {
          return doc.getTextWidth(line.productDescription);
        }
      })
    );
  } else {
    productDesMaxWidth = 60;
  }
  //   const totalExcludingTaxY = tableStartY + productDesMaxWidth - 45;
  let totalExcludingTaxY
  totalExcludingTaxY = doc.lastAutoTable.finalY + 5;


  if (doc.lastAutoTable.finalY + 20 > pageHeight) {
    doc.addPage();
    totalExcludingTaxY = 15;

    console.log({ totalExcludingTaxY }, '2')

    doc.setFont("times", "bold");
    doc.text("Total excluding tax:", 130, totalExcludingTaxY);
    //   doc.text("Total excluding tax:", 130, totalExcludingTaxY, { align: "left" });

    //Total excluding tax value
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalExcludingTax ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY,
      { align: "right" }
    );
    // Tax amount
    doc.setFont("times", "bold");
    doc.text("Tax amount:", 130, totalExcludingTaxY + 5, { align: "left" });

    //Tax amount
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalTaxAmount ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY + 5,
      { align: "right" }
    );
    // Total including tax:
    doc.setFont("times", "bold");
    doc.text("Total including tax:", 130, totalExcludingTaxY + 10, {
      align: "left",
    });

    //TTotal including tax value
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalIncludingTax ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY + 10,
      { align: "right" }
    );
    // Total payable amount:
    doc.setFont("times", "bold");
    doc.text("Total payable amount:", 130, totalExcludingTaxY + 15, {
      align: "left",
    });

    //Total payable amount value
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalExcludingTax ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY + 15,
      { align: "right" }
    );
    doc.line(
      leftMargin,
      totalExcludingTaxY + 20,
      pageWidth - rightMargin,
      totalExcludingTaxY + 20
    );

    // Date and Time of Validation:
    doc.text(
      "Date and Time of Validation:",
      leftMargin,
      totalExcludingTaxY + 25,
      { align: "left" }
    );

    //Total payable amount value
    doc.setFont("times", "normal");
    const validatedDateTimeX =
      doc.getTextWidth("Date and Time of Validation:") + leftMargin;
    doc.text(
      `${payload?.validatedDateTime ?? "N/A"}`,
      validatedDateTimeX,
      totalExcludingTaxY + 25,
      { align: "left" }
    );

    // Date and Time of Validation:
    doc.text(
      "This document is a visual presentation of e-invoice",
      leftMargin,
      totalExcludingTaxY + 30,
      { align: "left" }
    );

    if (payload?.qrCode) {
      doc.addImage(payload.qrCode, "PNG", 273, totalExcludingTaxY + 22, 20, 20);
    }
  }
  else {

    doc.setFontSize(10)
    // Total excluding tax:
    doc.setFont("times", "bold");
    doc.text("Total excluding tax:", 140, totalExcludingTaxY);

    //Total excluding tax value
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalExcludingTax ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY,
      { align: "right" }
    );
    // Tax amount
    doc.setFont("times", "bold");
    doc.text("Tax amount:", 140, totalExcludingTaxY + 5, { align: "left" });

    //Tax amount
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalTaxAmount ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY + 5,
      { align: "right" }
    );
    // Total including tax:
    doc.setFont("times", "bold");
    doc.text("Total including tax:", 140, totalExcludingTaxY + 10, {
      align: "left",
    });

    //TTotal including tax value
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalIncludingTax ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY + 10,
      { align: "right" }
    );
    // Total payable amount:
    doc.setFont("times", "bold");
    doc.text("Total payable amount:", 140, totalExcludingTaxY + 15, {
      align: "left",
    });

    //Total payable amount value
    doc.setFont("times", "normal");
    doc.text(
      `${payload?.totalExcludingTax ?? ""}`,
      pageWidth - rightMargin,
      totalExcludingTaxY + 15,
      { align: "right" }
    );
    doc.line(
      leftMargin,
      totalExcludingTaxY + 20,
      pageWidth - rightMargin,
      totalExcludingTaxY + 20
    );

    // Date and Time of Validation:
    doc.text(
      "Date and Time of Validation:",
      leftMargin,
      totalExcludingTaxY + 25,
      { align: "left" }
    );

    //Total payable amount value
    doc.setFont("times", "normal");
    const validatedDateTimeX =
      doc.getTextWidth("Date and Time of Validation:") + leftMargin;
    doc.text(
      `${payload?.validatedDateTime ?? "N/A"}`,
      validatedDateTimeX,
      totalExcludingTaxY + 25,
      { align: "left" }
    );

    // Date and Time of Validation:
    doc.text(
      "This document is a visual presentation of e-invoice",
      leftMargin,
      totalExcludingTaxY + 30,
      { align: "left" }
    );

    if (payload?.qrCode) {
      doc.addImage(payload.qrCode, "PNG", 273, totalExcludingTaxY + 22, 20, 20);
    }
  }

  // Return the PDF as a buffer
  return Buffer.from(doc.output("arraybuffer"));
};
