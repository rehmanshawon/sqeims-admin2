import { ConfigProvider, Row } from "antd";
import enUS from "antd/lib/locale/en_US";
import { useEffect, useState } from "react";
import InvoiceError from "./InvoiceError";

interface Props {
  invoice: any;
  singleAttemptError: any;
}

const SingleAttemptErrorView: React.FC<Props> = (props) => {
  const { invoice, singleAttemptError } = props;
  const [eInvoiceDetailsError, setEInvoiceDetailsError] = useState<any[]>([]);
  const [supplierDetailsError, setSupplierDetailsError] = useState<any[]>([]);
  const [buyerDetailsError, setBuyerDetailsError] = useState<any[]>([]);
  const [shippingDetailsError, setShippingDetailsError] = useState<any[]>([]);
  const [productsError, setProductsError] = useState<any[]>([]);
  const [irbmError, setIRBMError] = useState<any[]>([]);

  const setInvoiceError = () => {
    let errorsMap: any = {};
    singleAttemptError?.validationError?.forEach(
      (errorObj: { property: any; errors: any }) => {
        const { property, errors } = errorObj;
        errorsMap[property] = errors;
      }
    );
    const eInvoiceDetailsField = [
      "eInvoiceNo",
      "originalIrbmUIN",
      "companyCode",
      "eInvoiceDate",
      "eInvoiceTime",
      "invoiceType",
      "invoiceVersion",
      "billRefNumber",
      "freqOfBill",
      "countryCode",
      "invoicePurpose",
      "invoiceCurrencyCode",
      "billingStartDate",
      "billingEndDate",
      "prepaymentAmount",
      "prepaymentDate",
      "prepaymentReferenceNumber",
      "prepaymentTime",
      "paymentTerms",
      "amountExemptedTax",
      "detailsOfTaxExemtion",
      "paymentMode",
      "referenceNoOfCustom",
      "incoterms",
      "issuerDigitalSignature",
      "totalDiscountAmount",
    ];
    let eInvoiceError: any[] = [];
    eInvoiceDetailsField.forEach((field) => {
      if (errorsMap?.[field]?.length) {
        eInvoiceError.push(...errorsMap[field]);
      }
    });
    setEInvoiceDetailsError(eInvoiceError);
    const partyLabel = [
      "name",
      "addressLine1",
      "addressLine2",
      "addressLine3",
      "city",
      "postCode",
      "state",
      "country",
      "registrationNo",
      "mykadIdNo",
      "passportNumber",
      "sstRegistrationNumber",
      "tin",
      "email",
      "website",
      "contactNumber",
      "bankAccountNumber",
      "msicCode",
      "tourismTaxRegistrationNumber",
      "businessActivityDescription",
      "incoterms",
      "resource",
      "type",
    ];
    let supplierErrors: any[] = [];
    let buyerErrors: any[] = [];
    let shippingErrors: any[] = [];

    partyLabel.forEach((field) => {
      if (errorsMap?.[`supplierDetails.${field}`]?.length) {
        supplierErrors.push(...errorsMap[`supplierDetails.${field}`]);
      }

      if (errorsMap?.[`buyerDetails.${field}`]?.length) {
        buyerErrors.push(...errorsMap[`buyerDetails.${field}`]);
      }
      if (errorsMap?.[`shippingDetails.${field}`]?.length) {
        shippingErrors.push(...errorsMap[`shippingDetails.${field}`]);
      }
    });

    if (errorsMap?.["supplierDetails"]?.length) {
      supplierErrors.push(...errorsMap["supplierDetails"]);
    }

    if (errorsMap?.["buyerDetails"]?.length) {
      buyerErrors.push(...errorsMap["buyerDetails"]);
    }

    if (errorsMap?.["shippingDetails"]?.length) {
      shippingErrors.push(...errorsMap["shippingDetails"]);
    }

    setSupplierDetailsError(supplierErrors);
    setBuyerDetailsError(buyerErrors);
    setShippingDetailsError(shippingErrors);
    // products error message generation

    const productErrorLabel = [
      "totalExcludingTax",
      "totalIncludingTax",
      "invoiceCurrencyCode",
      "exchangeRate",
      "subtotal",
      "totalNetAmount",
      "originalInvRefNo",
      "refNoOfCustomForm_1_9_etc",
      "totalPayableAmount",
    ];
    let productErrorList: any[] = [];

    productErrorLabel.forEach((field) => {
      if (errorsMap?.[field]?.length) {
        productErrorList.push(...errorsMap[field]);
      }
    });
    const irbmErrorLabel = [
      "400:BadStructure",
      "400:MaximumSizeExceed",
      "403:IncorrectSubmitter",
      "422:DuplicateSubmission",
      "400:BadRequest",
      "Unreadable Error",
      "Not Found"
    ];

    let irbmErrorList: any[] = [];
    irbmErrorLabel.forEach((field) => {
      if (errorsMap?.[field]?.length) {
        irbmErrorList.push(...errorsMap[field]);
      }
    });

    setIRBMError(irbmErrorList);

    let lineItemLabels: string[] = [
      "serialNo",
      "productTariffCode",
      "productDescription",
      "quantity",
      "measurement",
      "classification",
      "unitPrice",
      "taxTypeCode",
      "taxTypeDescription",
      "taxAmount",
      "taxRate",
      "subTotal",
      "totalDiscountAmount",
      "taxAmountDetails",
    ];
    for (let index = 0; index < invoice?.invoiceItems?.length; index++) {
  
      lineItemLabels.forEach((key) => {
        let prefix = "invoiceDetails." + index + "." + key ;        
        if (errorsMap?.[prefix + key]?.length) {
          productErrorList.push(...errorsMap[prefix + key]);
        }

        if (errorsMap?.[prefix+".0.amount"]?.length) {
            productErrorList.push(...errorsMap[prefix+".0.amount"]);
        }
      });
    }
    setProductsError(productErrorList);
  };

 

  useEffect(() => {
    if (singleAttemptError !== undefined) {
      setInvoiceError();
    }
  }, [singleAttemptError]);

  return (
    <ConfigProvider locale={enUS}>
      <Row gutter={[16, 16]}>
        <InvoiceError
          title={"E-Invoice Details Error"}
          errors={eInvoiceDetailsError}
        ></InvoiceError>
      </Row>
      <Row gutter={[16, 16]}>
        <InvoiceError
          title={"Supplier’s Details Error"}
          errors={supplierDetailsError}
        ></InvoiceError>
      </Row>
      <Row gutter={[16, 16]}>
        <InvoiceError
          title={"Buyer’s Details Error"}
          errors={buyerDetailsError}
        ></InvoiceError>
      </Row>
      <Row gutter={[16, 16]}>
        <InvoiceError
          title={"Shipping Details Error"}
          errors={shippingDetailsError}
        ></InvoiceError>
      </Row>

      <Row gutter={[16, 16]}>
        <InvoiceError
          title={"Invoice Error"}
          errors={productsError}
        ></InvoiceError>
      </Row>
      <Row gutter={[16, 16]} style={{ paddingLeft: "14px" }}>
        <InvoiceError title={"Error Details"} errors={irbmError}></InvoiceError>
      </Row>
    </ConfigProvider>
  );
};

export default SingleAttemptErrorView;
