import { Col, ConfigProvider, Descriptions, Row } from "antd";
import enUS from "antd/lib/locale/en_US";
import { useEffect, useState } from "react";
import LabelWithErrorComponent from "./LabelWithError";
interface Props {
  party: any;
  issuerDigitalSignature?: string;
  type: any;
  isShowError: boolean;
  error: any;
}

const PartyView: React.FC<Props> = (props) => {
  const { party, type, isShowError, error } = props;
  const labelPrefix = `${type}Details.`;
  const [addressError, setAddressError] = useState<any[]>([]);
  const addressFields = [
    "addressLine1",
    "addressLine2",
    "addressLine3",
    "city",
    "postCode",
    "state",
    "country",
  ];

  const isAllFieldsEmpty = (partyDetails: any, fields: string[]): boolean => {
    return fields.every((field) => !partyDetails?.[field]);
  };

  useEffect(() => {
    let addressErrorList: any[] = [];
    addressFields.forEach((field) => {
      if (error?.[labelPrefix + field]?.length) {
        addressErrorList.push(...error[labelPrefix + field]);
      }
    });
    setAddressError(addressErrorList);
  }, [error, labelPrefix]);

  const allFieldsEmpty = isAllFieldsEmpty(party, [
    "name",
    "tin",
    "sstRegistrationNumber",
    "tourismTaxRegistrationNumber",
    "otherCharges",
    "registrationNo",
    "email",
    "contactNumber",
    "authorizationNumber",
    "refNumber",
    ...addressFields,
  ]);
  console.log(type);
  const getNoDetailsMessage = (type: string): string => {
    switch (type) {
      case "supplier":
        return "No supplier Details";
      case "buyer":
        return "No buyer Details";
      case "shippingDetails":
        return "No shipping Details";
      default:
        return "";
    }
  };
  return (
    <ConfigProvider locale={enUS}>
      <Row gutter={24}>
        {allFieldsEmpty ? (
          <Col span={24} style={{ textAlign: "center" }}>
            <p>{getNoDetailsMessage(type)}</p>
          </Col>
        ) : (
          <Row gutter={24}>
            <Col span={8}>
              <Descriptions
                style={{ marginBottom: 32 }}
                colon={false}
                labelStyle={{
                  width: "250px",
                  color: "#504C4C",
                  fontSize: 12,
                  fontWeight: 600,
                }}
                contentStyle={{
                  color: "#504C4C",
                  fontSize: 14,
                  fontWeight: 400,
                }}
                size={"small"}
                layout="vertical"
              >
                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={error}
                      label="Name"
                      field={labelPrefix + "name"}
                    ></LabelWithErrorComponent>
                  }
                  span={3}
                  contentStyle={{ paddingBottom: 16 }}
                >
                  {party?.name || "-"}
                </Descriptions.Item>

                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={error}
                      label="Tax Identification Number (TIN)"
                      field={labelPrefix + "tin"}
                    ></LabelWithErrorComponent>
                  }
                  contentStyle={{ width: "70px", paddingBottom: 16 }}
                  span={3}
                >
                  {party?.tin || "-"}
                </Descriptions.Item>

                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={error}
                      label="SST Registration Number"
                      field={labelPrefix + "sstRegistrationNumber"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.sstRegistrationNumber || "-"}
                </Descriptions.Item>

                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={error}
                      label="Tourism Tax Number"
                      field={labelPrefix + "tourismTaxRegistrationNumber"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.tourismTaxRegistrationNumber || "-"}
                </Descriptions.Item>
                {type === "buyer" && (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        label="Buyer’s MykadID No"
                        field={labelPrefix + "mykadIdNo"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      // fontWeight: "bold",
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {party?.mykadIdNo || "-"}
                  </Descriptions.Item>
                )}
                {/* <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={{ "address": addressError }}
                      label="Address"
                      field={"address"}
                    >

                    </LabelWithErrorComponent>
                  }

                  style={{
                    // fontWeight: "bold",
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.address || ""}
                </Descriptions.Item> */}
                {/*
                        <Descriptions.Item
                            label={
                                <LabelWithErrorComponent
                                    isShowError={isShowError}
                                    error={error}
                                    label="Business Activity Description"
                                    field={labelPrefix + "businessActivityDescription"}
                                >

                                </LabelWithErrorComponent>
                            }
                            style={{
                                width: "70px",
                            }}
                            contentStyle={{ paddingBottom: 16 }}
                            span={3}
                        >
                            {party?.businessActivityDescription}
                        </Descriptions.Item> */}

                {type === "shippingDetails" && (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        label="Details of other Charges"
                        field={labelPrefix + "otherCharges"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {party?.otherCharges ||"-"}
                  </Descriptions.Item>
                )}

                {type === "shippingDetails" && (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        label="Country of Origin"
                        field={"address.country"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {party?.country || "-"}
                  </Descriptions.Item>
                )}
              </Descriptions>
            </Col>
            <Col span={8}>
              <Descriptions
                style={{ marginBottom: 32 }}
                colon={false}
                labelStyle={{
                  width: "200px",
                  color: "#504C4C",
                  fontSize: 12,
                  fontWeight: 600,
                }}
                contentStyle={{
                  color: "#504C4C",
                  fontSize: 14,
                  fontWeight: 400,
                }}
                size={"small"}
                layout="vertical"
                // bordered
              >
                <Descriptions.Item
                  // label="Registration no"
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={error}
                      label="Registration no"
                      field={labelPrefix + "registrationNo"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    // fontWeight: "bold",
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.registrationNo || "-"}
                </Descriptions.Item>

                {type === "supplier" && (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        label="MSIC code"
                        field={labelPrefix + "msicCode"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      // fontWeight: "bold",
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {party?.msicCode || "-"}
                  </Descriptions.Item>
                )}

                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={error}
                      label="Email"
                      field={labelPrefix + "email"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    // fontWeight: "bold",
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.email || "-"}
                </Descriptions.Item>

                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={error}
                      label="Contact Number"
                      field={labelPrefix + "contactNumber"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    // fontWeight: "bold",
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.contactNumber || "-"}
                </Descriptions.Item>
                {/* <Descriptions.Item
                  label={
                      <LabelWithErrorComponent
                          isShowError={isShowError}
                          error={{ "address": addressError }}
                          label="Address"
                          field={"address"}
                      >

                      </LabelWithErrorComponent>
                  }

                  style={{
                      // fontWeight: "bold",
                      width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
              >
                  {party?.address || ""}
              </Descriptions.Item> */}

                {type === "shippingDetails" && (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        label="Free Trade Agreement (FTA) Information"
                        field={labelPrefix + "ftaInformation"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      // fontWeight: "bold",
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {party?.ftaInformation || "-"}
                  </Descriptions.Item>
                )}

                {type === "shippingDetails" && (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        label="Authorization Number for Certified Exporter"
                        field={labelPrefix + "authorizationNumber"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      // fontWeight: "bold",
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {(type === "shippingDetails" &&
                      party?.authorizationNumber) ||
                      "-"}
                  </Descriptions.Item>
                )}

                {type === "shippingDetails" && (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        label="Reference Number of Customs Form No.2"
                        field={labelPrefix + "refNumber"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      // fontWeight: "bold",
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {(type === "shippingDetails" && party?.refNumber) || "-"}
                  </Descriptions.Item>
                )}
              </Descriptions>
            </Col>
            <Col span={8}>
              <Descriptions
                style={{ marginBottom: 32 }}
                colon={false}
                labelStyle={{
                  width: "200px",
                  color: "#504C4C",
                  fontSize: 12,
                  fontWeight: 600,
                }}
                contentStyle={{
                  color: "#504C4C",
                  fontSize: 14,
                  fontWeight: 400,
                }}
                size={"small"}
                layout="vertical"
                // bordered
              >
                {/* {type === "supplier" && (
                  <Descriptions.Item
                      label={
                          <LabelWithErrorComponent
                              isShowError={isShowError}
                              error={error}
                              label="Issuer's Digital Signature"
                              field={labelPrefix + "issuerDigitalSignature"}
                          >
                          </LabelWithErrorComponent>
                      }

                      span={3}
                      contentStyle={{ paddingBottom: 16 }}
                  >
                      {""}

                  </Descriptions.Item>
              )} */}
                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={{ address: addressError }}
                      label="AddressLine1"
                      field={"addressLine1"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    // fontWeight: "bold",
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.addressLine1 || "-"}
                </Descriptions.Item>
                {party?.addressLine2 ? (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={{ address: addressError }}
                        label="AddressLine2"
                        field={"addressLine2"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      // fontWeight: "bold",
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {party?.addressLine2 || "-"}
                  </Descriptions.Item>
                ) : null}

                {party?.addressLine3 ? (
                  <Descriptions.Item
                    label={
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={{ address: addressError }}
                        label="AddressLine3"
                        field={"addressLine3"}
                      ></LabelWithErrorComponent>
                    }
                    style={{
                      // fontWeight: "bold",
                      width: "70px",
                    }}
                    contentStyle={{ paddingBottom: 16 }}
                    span={3}
                  >
                    {party?.addressLine3 || "-"}
                  </Descriptions.Item>
                ) : null}
                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={{ address: addressError }}
                      label="City"
                      field={"city"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    // fontWeight: "bold",
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.city || "-"}
                </Descriptions.Item>
                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={{ address: addressError }}
                      label="State"
                      field={"state"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    // fontWeight: "bold",
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.state || "-"}
                </Descriptions.Item>

                <Descriptions.Item
                  label={
                    <LabelWithErrorComponent
                      isShowError={isShowError}
                      error={{ address: addressError }}
                      label="Country"
                      field={"country"}
                    ></LabelWithErrorComponent>
                  }
                  style={{
                    width: "70px",
                  }}
                  contentStyle={{ paddingBottom: 16 }}
                  span={3}
                >
                  {party?.country || "-"}
                </Descriptions.Item>
              </Descriptions>
            </Col>
          </Row>
        )}
      </Row>
    </ConfigProvider>
  );
};

export default PartyView;
