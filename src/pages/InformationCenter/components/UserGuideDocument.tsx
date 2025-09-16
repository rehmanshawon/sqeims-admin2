import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import "../../../global.less";
const UserGuideDocument: React.FC = () => {
  const [documents, setDocuments] = useState<Downloads[]>([]);
  interface Downloads {
    id: number;
    title: string;
    time: string;
    type: string;
    url: string;
  }
  useEffect(() => {
    const mockDocuments = [
      {
        id: 1,
        title: "SFTP User Guide V 1.0",
        time: "Uploaded by Mohana Latha, 01 July 2024, 12:05 PM",
        type: "PDF",
        url: "https://smarteisstorage.blob.core.windows.net/smarteis-faq/sftp-user-guide-v1.0.pdf",
      },
      {
        id: 2,
        title: "SMARTeIS User Guide V 2.0",
        time: "Uploaded by Mohana Latha, 01 Aug 2024, 12:05 PM",
        type: "PDF",
        url: "https://smarteisstorage.blob.core.windows.net/smarteis-faq/sftp-user-guide-v2.0.pdf",
      },
    ];
    setDocuments(mockDocuments);
  }, []);
  const handleView = (url: string) => {
    window.open(url, "_blank");
  };
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLSpanElement>,
    url: string
  ) => {
    if (event.key === "Enter") {
      window.open(url, "_blank");
    }
  };
  return (
    <div>
      <div className="download-details">
        <span className="userguide-subtitle">
          <img src="/icons/documents.svg" alt="" /> Documents
        </span>
      </div>

      {documents.map((document) => (
        <Row key={document.id} gutter={24} style={{ paddingTop: "10px" }}>
          <Col span={24} xs={24} sm={24}>
            <div className="download-border">
              <div className="download-details">
                <div>
                  <a
                    href={document.url}
                    onClick={(e) => {
                      e.preventDefault();
                      handleView(document.url);
                    }}
                    onKeyDown={(event) => handleKeyDown(event, document.url)}
                    className="download-title"
                  >
                    {document.title}
                  </a>
                  <span className="downlaod-type">{document.type}</span>
                </div>
                <button
                  className="download-icon"
                  onClick={() => handleView(document.url)}
                  onKeyDown={(event) => handleKeyDown(event, document.url)}
                  tabIndex={0}
                  aria-label={`View ${document.title}`}
                >
                  <img src="/icons/downloads.svg" alt="" />
                </button>
                <br />
              </div>
              <span className="download-time">{document.time}</span>
            </div>
          </Col>
        </Row>
      ))}
    </div>
  );
};

export default UserGuideDocument;
