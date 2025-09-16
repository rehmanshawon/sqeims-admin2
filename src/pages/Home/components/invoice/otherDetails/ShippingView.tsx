import { Descriptions } from "antd";
import { FC } from "react";
import LabelWithErrorComponent from "../LabelWithError";
import styles from "../SingleInvoice.module.less";

interface IShipping {
  shipping?: {
    name: string;
    addressLine1: string;
    addressLine2: string;
    addressLine3: string;
    city: string;
    postCode: string;
    state: string;
    country: string;
    registrationNo: string;
    mykadIdNo: string;
    passportNumber: string;
    tin: string;
    type: string;
    ftaInformation: string;
    authorizationNumber: string;
    refNumber: string;
    otherCharges: string;
    incoterms: string;
    refNoOfCustomForm_1_9_etc: any[];
  };
  isShowError: boolean;
  error: any;
}

const ShippingView: FC<IShipping> = (props) => {
  const { shipping, error, isShowError } = props;

  return (
    <>
      <h3 className={styles.sectionTitle}>Shipping</h3>
      {shipping ? (
        <Descriptions
          style={{ marginBottom: 32 }}
          colon={false}
          labelStyle={{
            width: "250px",
            color: "#504C4C",
            fontSize: 12,
            fontWeight: 600,
          }}
          contentStyle={{ color: "#504C4C", fontSize: 14, fontWeight: 400 }}
          size={"small"}
          layout="vertical"
        >
          {shipping?.name?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Shipping Recipient`s Name"
                  field={"name"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.name ?? " "}
            </Descriptions.Item>
          )}

          {shipping?.addressLine1?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Shipping Recipient`s Address"
                  field={"address"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {`${shipping?.addressLine1} ${shipping?.addressLine2 ?? ""} ${
                shipping?.addressLine3 ?? ""
              }`}
            </Descriptions.Item>
          )}

          {shipping?.tin?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Shipping Recipient`s TIN"
                  field={"tin"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.tin ?? " "}
            </Descriptions.Item>
          )}

          {(shipping?.registrationNo?.length > 0 ||
            shipping?.mykadIdNo?.length > 0 ||
            shipping?.passportNumber?.length > 0) && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Shipping Recipient`s Registration/
              Identification Number/ Passport Number"
                  field={"tin"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.registrationNo ??
                shipping?.mykadIdNo ??
                shipping?.passportNumber ??
                " "}
            </Descriptions.Item>
          )}

          {shipping?.refNumber?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Reference Number of Customs Form No.1, 9, etc"
                  field={"refNumber"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.refNumber ?? " "}
            </Descriptions.Item>
          )}

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Incoterms"
                field={"refNumber"}
              ></LabelWithErrorComponent>
            }
            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {shipping?.incoterms ?? " "}
          </Descriptions.Item>
          {shipping?.refNoOfCustomForm_1_9_etc?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Reference Number of Customs Form No.1, 9, etc"
                  field={"K1number"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.refNoOfCustomForm_1_9_etc.map(
                (refcus) => `${refcus.id}-${refcus.DocumentType}`
              ) ?? " "}
            </Descriptions.Item>
          )}

          {shipping?.ftaInformation?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Free Trade Agreement (FTA) Information"
                  field={"refNumber"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.ftaInformation ?? " "}
            </Descriptions.Item>
          )}

          {shipping?.authorizationNumber?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Authorisation Number for Certified Exporter"
                  field={"authorizationNumber"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.authorizationNumber ?? " "}
            </Descriptions.Item>
          )}

          {shipping?.country?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Country of Origin"
                  field={"country"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.country ?? " "}
            </Descriptions.Item>
          )}

          {shipping?.otherCharges?.length > 0 && (
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Details of other Charges"
                  field={"authorizationNumber"}
                ></LabelWithErrorComponent>
              }
              span={3}
              contentStyle={{ paddingBottom: 16 }}
            >
              {shipping?.otherCharges ?? " "}
            </Descriptions.Item>
          )}
        </Descriptions>
      ) : (
        <p>
          No data captured under the respective category for this e-invoice.{" "}
        </p>
      )}
    </>
  );
};

export default ShippingView;
