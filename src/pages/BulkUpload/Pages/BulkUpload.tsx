import { DownloadOutlined } from "@ant-design/icons";
import { PageContainer } from "@ant-design/pro-components";
import type { UploadProps } from "antd";
import {
  Button,
  Card,
  Col,
  ConfigProvider,
  message,
  Modal,
  Row,
  Typography,
  Upload,
} from "antd";
import { UploadFile } from "antd/es/upload/interface";
import enUS from "antd/lib/locale/en_US";
import React, { useEffect, useState } from "react";
//import secureLocalStorage from "react-secure-storage";
import { history } from "@umijs/max";
import * as XLSX from "xlsx";
import "./BulkUpload.css";
//const authToken = secureLocalStorage.getItem("accessToken");

import { uploadExcelInvoiceFile } from "@/pages/Invoice/service";
const { Dragger } = Upload;
const { Text } = Typography;

function formatExcelSerialDate(serial: number): string {
  const utcDays = Math.floor(serial - 25569);
  const utcValue = utcDays * 86400;
  const dateInfo = new Date(utcValue * 1000);

  const year = dateInfo.getUTCFullYear();
  const month = (dateInfo.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = dateInfo.getUTCDate().toString().padStart(2, "0");

  return `${year}-${month}-${day}`;
}
function isValidExcelSerialDate(serial: number): boolean {
  if (typeof serial !== "number" || !Number.isInteger(serial)) {
    return false; // Must be an integer
  }

  // You might need to adjust the range based on your Excel settings
  // const isWithin1900Range = serial >= 1 && serial <= 2958465;
  // const isWithin1904Range = serial >= 0 && serial <= 2958465;

  // Attempt conversion and check validity of the resulting date object
  try {
    const date = formatExcelSerialDate(serial);
    return !isNaN(Date.parse(date)); // Check if it's a valid date
  } catch {
    return false; // Conversion failed
  }
}

function checkHyperlinksInCell(
  worksheet: XLSX.WorkSheet,
  cellAddress: string
): boolean {
  const cell = worksheet[cellAddress];
  return cell && cell.l !== undefined; // Check if the cell has a hyperlink property
}

const BulkUpload: React.FC = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [templateHeaders, setTemplateHeaders] = useState<string[]>([]);

  useEffect(() => {
    const fetchTemplateHeaders = async () => {
      try {
        const response = await fetch("/invoice_template.xlsx");
        const data = await response.arrayBuffer();
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const headers = XLSX.utils.sheet_to_json(worksheet, { header: 1 })[0];
        setTemplateHeaders(headers as string[]);
      } catch (error) {
        console.error("Error reading template headers:", error);
        message.error("Failed to read invoice template headers.");
      }
    };

    fetchTemplateHeaders(); // Call the function when the component mounts
  }, []); // Empty dependency array ensures this runs only once on mount

  const handleDownloadTemplate = async () => {
    const link = document.createElement("a");
    link.href = "/invoice_template.xlsx"; // Directly access the file in the public folder
    link.download = "invoice_template.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const props: UploadProps = {
    name: "file",
    multiple: false,
    fileList: fileList,
    showUploadList: false, // Hide the default file list
    disabled: fileList.length > 0,
    beforeUpload: (file) => {
      console.log({ fileType: file.type });

      const isExcel =
        file.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        file.type === "application/vnd.ms-excel" ||
        file.type === "application/wps-office.xlsx";
      if (!isExcel) {
        message.error("You can only upload Excel files!");
        setFileList([]);
        return Upload.LIST_IGNORE;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const workbook = XLSX.read(e.target?.result, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const headers = XLSX.utils.sheet_to_json(worksheet, { header: 1 })[0];

        if (JSON.stringify(headers) !== JSON.stringify(templateHeaders)) {
          message.error("Uploaded file does not match the invoice template.");
          setFileList([]);
          return Upload.LIST_IGNORE;
        }

        const nestedHeaders = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          raw: true,
        }) as any;
        // console.log("Extracted data:", nestedHeaders); // Debugging statement
        for (let i = 2; i < nestedHeaders.length; i++) {
          if (nestedHeaders[i].length === 0) {
            if (i === 2) {
              message.error(`Row ${i + 1}: empty row not allowed!`);
              setFileList([]);
              return Upload.LIST_IGNORE;
            } else {
              break;
            }
          }
          const eInvoiceNoCell = nestedHeaders[i][0];
          if (!eInvoiceNoCell) {
            message.error(`Row ${i + 1}: eInvoiceNo is missing.`);
            setFileList([]);
            return Upload.LIST_IGNORE;
          }
          const eInvoiceDateCell = nestedHeaders[i][1];
          if (!eInvoiceDateCell || !isValidExcelSerialDate(eInvoiceDateCell)) {
            message.error(
              `Row ${
                i + 1
              }: eInvoiceDate is missing or not in yyyy-mm-dd format.`
            );
            setFileList([]);
            return Upload.LIST_IGNORE;
          }
          const eInvoiceTimeCell = nestedHeaders[i][2];
          if (
            !eInvoiceTimeCell ||
            !/^\d{2}:\d{2}:\d{2}Z$/.test(eInvoiceTimeCell)
          ) {
            message.error(
              `Row ${
                i + 1
              }: eInvoiceTime is missing or not in hh:mm:ssZ format.`
            );
            setFileList([]);
            return Upload.LIST_IGNORE;
          }
          const supplierEmailCell = nestedHeaders[i][49];
          if (
            supplierEmailCell &&
            checkHyperlinksInCell(worksheet, `AX${i + 1}`)
          ) {
            // Check supplierEmail cell for hyperlink (column AY in Excel)
            message.error(`Row ${i + 1}: supplierEmail contains hyperlinks.`);
            setFileList([]);
            return Upload.LIST_IGNORE;
          }
          const buyerEmailCell = nestedHeaders[i][72];
          if (
            buyerEmailCell &&
            checkHyperlinksInCell(worksheet, `BU${i + 1}`)
          ) {
            // Check buyerEmail cell for hyperlink (column BN in Excel)
            message.error(`Row ${i + 1}: buyerEmail contains hyperlinks.`);
            setFileList([]);
            return Upload.LIST_IGNORE;
          }
        }

        // setFileList([file]);
        // ... (rest of your existing beforeUpload logic)
      };
      reader.readAsArrayBuffer(file);
      return false;
    },

    onChange(info) {
      const { fileList: newFileList } = info;

      // Filter out invalid files (if needed)
      const validFiles = newFileList.filter(
        (file) =>
          file.status !== "error" &&
          file.type ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );

      setFileList(validFiles);
    },
  };

  const handleCancel = () => {
    setFileList([]);
    setData([]);
  };

  const handleUpload = async () => {
    if (fileList.length === 0) {
      message.error("Please select a file to upload.");
      return;
    }
    const file = fileList[0].originFileObj;
    const formData = new FormData();
    formData.append("file", file as File); // Assuming 'file' is the actual File object

    return await uploadExcelInvoiceFile(formData)
      .then((res: any) => {
        // console.log("File is being processed...", res);
        message.success("File uploaded and processed successfully");
        if (res.message == "File uploaded and processed successfully")
          history.push("/einvoices");
      })
      .catch((error) => {
        console.error("Upload error:", error);
        message.error("File upload failed!");
      });
  };

  const showModal = (file: UploadFile) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const arrayBuffer = e.target?.result as ArrayBuffer;
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);
      setData(jsonData);
      setIsModalOpen(true);
    };
    reader.readAsArrayBuffer(file.originFileObj as Blob);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <ConfigProvider locale={enUS}>
      <PageContainer title={"Manual E-Invoices Upload"}>
        <Card>
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={handleDownloadTemplate}
            style={{ marginBottom: 16 }}
          >
            Download Invoice Template
          </Button>
          <Row gutter={[16, 16]} justify="center" align="top">
            <Col xs={24} sm={24} md={12}>
              <div className="box">
                <Dragger
                  {...props}
                  style={{ backgroundColor: "transparent", border: "none" }}
                >
                  <p>
                    <img src="/icons/upload.svg" alt="" />
                  </p>
                  <p className="upload-text">Upload Files</p>
                  <p className="upload-hint">
                    Drag and Drop file(s) or{" "}
                    <span className="upload-span">browse here</span>
                  </p>
                  <p className="upload-size">Maximum file size : 300kb</p>
                </Dragger>
              </div>
              <Text
                type="secondary"
                style={{ display: "block", textAlign: "left", marginTop: 8 }}
              >
                Accepted formats: .xlsx, .xls
              </Text>
            </Col>
            <Col xs={24} sm={24} md={12}>
              <div className="box" style={{ justifyContent: "flex-start" }}>
                <h3>File List</h3>
                <Text
                  type="secondary"
                  style={{
                    display: "block",
                    textAlign: "left",
                    marginBottom: 8,
                  }}
                >
                  Click to preview
                </Text>
                <Upload
                  listType="picture-card"
                  fileList={fileList}
                  showUploadList={{
                    showPreviewIcon: true,
                    showRemoveIcon: true,
                  }}
                  onPreview={(file) => showModal(file)}
                  onRemove={(file) => {
                    setFileList((prevFileList) =>
                      prevFileList.filter((item) => item.uid !== file.uid)
                    );
                    setData([]);
                  }}
                />
              </div>
              {fileList.length > 0 && (
                <div className="button-group">
                  <Button onClick={handleCancel} style={{ marginTop: 16 }}>
                    Cancel
                  </Button>
                  <Button
                    type="primary"
                    onClick={handleUpload}
                    style={{ marginLeft: 8, marginTop: 16 }}
                  >
                    Upload
                  </Button>
                </div>
              )}
            </Col>
          </Row>
          <Modal
            open={isModalOpen}
            onCancel={handleModalClose}
            footer={null}
            title="Data Preview"
            width="80%" // Make the modal wider
            style={{ top: 20 }} // Adjust the modal position if needed
          >
            <div style={{ overflowX: "auto" }}>
              <h3>Data Preview</h3>
              <table style={{ minWidth: "100%" }}>
                <thead>
                  <tr>
                    {data.length > 0 &&
                      Object.keys(data[0]).map((key) => (
                        <th key={key}>{key}</th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row) => (
                    <tr key={row.id}>
                      {Object.entries(row).map(([key, value]) => (
                        <td key={`${row.id}-${key}`}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Modal>
        </Card>
      </PageContainer>
    </ConfigProvider>
  );
};

export default BulkUpload;
