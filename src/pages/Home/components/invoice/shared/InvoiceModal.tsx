import { getInvoiceTemplateForDownload } from "@/pages/Invoice/service";
import { ModalForm } from "@ant-design/pro-components";
import "@react-pdf-viewer/core/lib/styles/index.css";
import * as antd from "antd";
import "jspdf-autotable";
import { FC, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { basicTemplate } from "./basicPdfTemplete";
import { ClassicTemplate } from "./clasicPdfTemplete";
import { plainTemplate } from "./plainPdfTemplete";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface IProps {
  loading?: boolean;
  show: boolean;
  invoiceHTML: any;
  invoice?: any;
  onFinish: () => Promise<void>;
  onCancel: () => void;
}

const InvoiceModal: FC<IProps> = ({
  invoiceHTML,
  invoice,
  loading,
  show,
  onFinish,
  onCancel,
}) => {
  const done = false;
  const [pageNumber, setPageNumber] = useState<number>(1);

  const downloadInvoiceAsPDF = async (uuid: string) => {
    const invoiceHtml = await getInvoiceTemplateForDownload(uuid);
    // const pdfBuffer = Buffer.from(invoiceHtml, "base64");
    const contentDisposition = invoiceHtml.headers["content-disposition"];
    const filename = contentDisposition
      ? contentDisposition.split("filename=")[1].replace(/"/g, "")
      : "invoice.pdf";
    const link = document.createElement("a");
    const blob = new Blob([invoiceHtml.data as Buffer], {
      type: "application/pdf",
    });
    link.href = window.URL.createObjectURL(blob);
    link.download = filename ?? "invoice" + ".pdf";
    link.click();
  };

  // console.log(typeof blobUrl, "blobUrl");

  const gettemplateView = () => {
    let templateData: any;
    if (invoiceHTML?.departmentTemplate == "CLASSIC") {
      templateData = ClassicTemplate(invoiceHTML);
    } else if (invoiceHTML?.departmentTemplate == "BASIC") {
      templateData = basicTemplate(invoiceHTML);
    } else {
      templateData = plainTemplate(invoiceHTML);
    }

    const link = document.createElement("a");
    const blob = new Blob([templateData as Buffer], {
      type: "application/pdf",
    });
    link.href = window.URL.createObjectURL(blob);
    return link.href;
  };

  return (
    <ModalForm
      open={show}
      title=""
      width={1050}
      onFinish={onFinish}
      submitter={{
        render: (props) => {
          return [
            <antd.Button
              key="downloadInvoiceAsPDF"
              data-testid="details"
              type="primary"
              onClick={() => {
                downloadInvoiceAsPDF(invoice);
              }}
            >
              Download as PDF
            </antd.Button>,
          ];
        },
      }}
      modalProps={{
        onCancel: onCancel,
        confirmLoading: loading,
        destroyOnClose: true,
        bodyStyle: done ? { padding: "72px 0" } : {},
      }}
    >
      {/* <div
        id="invoiceContainer"
        ref={(el) => setElement(el)}
        style={{ backgroundColor: "#fff" }}
        dangerouslySetInnerHTML={{ __html: invoiceHTML }}
      ></div> */}
      <Document file={gettemplateView()}>
        <Page
          pageNumber={pageNumber}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          height={800}
          width={1000}
        />
      </Document>
    </ModalForm>
  );
};

export default InvoiceModal;
