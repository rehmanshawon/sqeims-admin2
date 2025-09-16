import { ConfigProvider, Row, Spin } from "antd";
import enUS from "antd/lib/locale/en_US";
import { useState } from "react";
import InvoiceErrorViewModal from "./InvoiceErrorViewModal";
import SingleAttemptErrorView from "./SingleAttempErrorView";

interface Props {
  invoice: any;
  errorResponse: any;
}

const InvoiceErrorTab: React.FC<Props> = (props) => {
  const { invoice,errorResponse } = props;
  const [isShowErrorModal, setIsShowErrorModal] = useState<boolean>(false);

  const closeModal = () => {
    setIsShowErrorModal(!isShowErrorModal);
  };

  return (
    <ConfigProvider locale={enUS}>
      {errorResponse?.length > 0 ? (
        <>
          <Row gutter={24}>
            <div style={{ padding: 10 }}>
              <span
                style={{
                  color: "#504C4C",
                  fontSize: 14,
                  fontFamily: "Open Sans",
                  fontWeight: "400",
                }}
              >
                Please fix the error(s) and attempt to verify your e-Invoice
                again.{" "}
                {/* {
              ["400:BadStructure", "400:MaximumSizeExceed", "403:IncorrectSubmitter", "422:DuplicateSubmission", "400:BadRequest"].includes(invoice?.errors[0]?.validationError[0]?.property) ? "Error massage(s) received from the IRBM system upon submitting the e-Invoice."  :  "Please fix the error(s) and attempt to verify your e-Invoice again." 
            } */}
              </span>
            </div>
          </Row>
          {errorResponse?.length > 0 && (
            <SingleAttemptErrorView
              invoice={invoice}
              singleAttemptError={errorResponse[0]}
            />
          )}

          {errorResponse?.length > 1 && (
            <Row style={{ justifyContent: "flex-end", paddingRight: 10 }}>
              <div
                style={{
                  color: "#4FA5FF",
                  fontSize: 12,
                  fontWeight: "400",
                  cursor: "pointer",
                }}
                onClick={() => setIsShowErrorModal(!isShowErrorModal)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setIsShowErrorModal(!isShowErrorModal);
                  }
                }}
              >
                {" "}
                <u>View more</u>
              </div>
            </Row>
          )}

          {isShowErrorModal && (
            <InvoiceErrorViewModal
              show={isShowErrorModal}
              invoice={invoice}
              errorResponse={errorResponse}
              onDone={closeModal}
            ></InvoiceErrorViewModal>
          )}
        </>
      ) : (
        <Spin size="large" />
      )}
    </ConfigProvider>
  );
};

export default InvoiceErrorTab;
