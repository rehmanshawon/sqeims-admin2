import {
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormUploadButton,
} from "@ant-design/pro-components";

import { history } from "@umijs/max";
import { Button, Card, Col, Row } from "antd";
import type { RcFile, UploadFile, UploadProps } from "antd/es/upload/interface";
import { FC, useEffect, useRef, useState } from "react";

interface ModelProps {
  record?: any;
  isEdited?: boolean;
  updateParty: (values: any) => Promise<boolean | void>;
}

const PartyCommonComponents: FC<ModelProps> = (props) => {
  const { record, isEdited, updateParty } = props;
  const formRef = useRef<ProFormInstance>();
  const [partyType, setPartyType] = useState(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  useEffect(() => {
    if (record) {
      const prvFiles: {
        uid: string;
        name: any;
        url: any;
        id: any;
        status: any;
        type: any;
      }[] = [];

      record?.resource &&
        prvFiles.push({
          uid: String(record?.resource.uuid),
          name: record?.resource.resourceName,
          url: record?.resource.resourcePath,
          id: record?.resource.id,
          status: record?.resource?.resourceStatus,
          type: record?.resource?.resourceMimeType,
        });
      console.log(prvFiles[0]);
      formRef?.current?.setFieldsValue({
        partyName: record?.partyName,
        partyCategory: record?.partyCategory,
        partyIdentificationType: record?.partyIdentificationType,
        partyEmail: record?.partyEmail,
        partyStatus: record?.status ? true : false,
        partyTIN: record?.partyTIN,
        partyRegistrationNo: record?.partyRegistrationNo,
        partyTourismTaxRegistrationNumber:
          record?.partyTourismTaxRegistrationNumber,
        partyMykadIdNo: record?.partyMykadIdNo,
        partyPassportNumber: record?.partyPassportNumber,
        partySstRegistrationNumber: record?.partySstRegistrationNumber,
        partyAddress: record?.partyAddress,
        partyWebsite: record?.partyWebsite,
        partyContactNumber: record?.partyContactNumber,
        partyBankAccountNumber: record?.partyBankAccountNumber,
        resource: [...prvFiles],
      });
    }
  }, [record]);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onFinish = async (values: any) => {
    console.log('====party edit onFinish====',values);
    
    updateParty(values);
  };

  const handleBack = (submit_type: any) => {
    formRef?.current?.setFieldsValue({ submit_type });
    if (!formRef?.current) {
      return;
    }
    const urlParams = new URL(window.location.href).searchParams;
    history.push(urlParams.get("redirect") || "/administrator/user/permission/list");
  };

  const onChange: UploadProps["onChange"] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const onPreview = async (file: UploadFile) => {
    let src = file.url as string;
    console.log("file::", file, src);

    if (!src) {
      src = await new Promise((resolve) => {
        if (file.originFileObj) {
          const reader = new FileReader();
          reader.readAsDataURL(file.originFileObj as RcFile);
          reader.onload = () => resolve(reader.result as string);
        } else {
          const reader = new FileReader();
          reader.readAsDataURL(file as RcFile);
          reader.onload = () => resolve(reader.result as string);
        }
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  return (
    <Card style={{ width: "100%" }} bordered={false}>
      <ProForm
        formRef={formRef}
        style={{ margin: "auto", marginTop: 8 }}
        name="basic"
        layout="vertical"
        initialValues={{}}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        submitter={{
          // configure button text
          searchConfig: {
            resetText: "Reset",
            submitText: "submit",
          },
          // Configure the properties of the button
          resetButtonProps: {
            style: {
              // hide reset button
              display: "none",
            },
          },
          submitButtonProps: {},

          // fully customize the entire region
          render: (props: any, doms: any) => {
            return [
              <Button
                type="default"
                key="rest"
                onClick={() =>
                  isEdited
                    ? history.push("/administrator/party/party-list")
                    : props.form?.resetFields()
                }
                tabIndex={-1}
              >
                {isEdited ? "Back" : "Reset"}
              </Button>,
              <Button
                type="primary"
                key="submit"
                onClick={() => {
                  props.form?.submit?.();
                }}
              >
                {isEdited ? "Update" : "Submit"}
              </Button>,
            ];
          },
        }}
      >
        <Row gutter={24}>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyName"
              label="Name"
              rules={[
                {
                  required: true,
                  message: "Please enter a party name",
                },
              ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party name"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Category"
              name="partyCategory"
              rules={[
                {
                  required: true,
                  message: "Please select a party category",
                },
              ]}
              options={[
                // {
                //   label: "Buyer",
                //   value: "buyer",
                // },
                {
                  label: "Supplier",
                  value: "supplier",
                },
              ]}
              placeholder="Party category"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Type"
              name="partyIdentificationType"
              rules={[
                {
                  required: true,
                  message: "Please select a party type",
                },
              ]}
              fieldProps={{
                onChange: (e: any) => {
                  setPartyType(e);
                },
              }}
              options={[
                {
                  label: "Business",
                  value: "business",
                },
                {
                  label: "Malaysian Individual",
                  value: "malay_individual",
                },
                {
                  label: "Non Malaysian Individual",
                  value: "non_malay_individual",
                },
              ]}
              placeholder="Party type"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyEmail"
              label="Email"
              rules={[
                {
                  required: true,
                  message: "Please enter a party email",
                },
              ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party email"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Status"
              name="partyStatus"
              rules={[
                {
                  required: true,
                  message: "Please select a party status",
                },
              ]}
              options={[
                {
                  label: "Active",
                  value: true,
                },
                {
                  label: "Inactive",
                  value: false,
                },
              ]}
              placeholder="Party status"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyTIN"
              label="TIN"
              rules={[
                {
                  required: true,
                  message: "Please enter a party TIN",
                  //   validator: checkName,
                },
              ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party TIN"
            />
          </Col>
          {partyType == "business" && (
            <Col lg={8} md={12} sm={24}>
              <ProFormText
                width="md"
                name="partyRegistrationNo"
                label="Registration No"
                fieldProps={{ maxLength: 100 }}
                rules={[
                  {
                    required: true,
                    message: "Please enter a party registration no",
                    //   validator: checkName,
                  },
                ]}
                placeholder="Party registration no"
              />
            </Col>
          )}
          {partyType == "malay_individual" && (
            <Col lg={8} md={12} sm={24}>
              <ProFormText
                width="md"
                name="partyMykadIdNo"
                label="My Kad Id No"
                fieldProps={{ maxLength: 100 }}
                placeholder="Party my Kad id no"
                rules={[
                  {
                    required: true,
                    message: "Please enter a party my Kad id no",
                    //   validator: checkName,
                  },
                ]}
              />
            </Col>
          )}
          {partyType == "non_malay_individual" && (
            <Col lg={8} md={12} sm={24}>
              <ProFormText
                width="md"
                name="partyPassportNumber"
                label="Passport Number"
                fieldProps={{ maxLength: 100 }}
                placeholder="Party passport number"
                rules={[
                  {
                    required: true,
                    message: "Please enter a party passport number",
                    //   validator: checkName,
                  },
                ]}
              />
            </Col>
          )}
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partySstRegistrationNumber"
              label="SST Registration Number"
              rules={[
                {
                  required: true,
                  message: "Please enter a party SST registration number",
                },
              ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party SST registration number"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyTourismTaxRegistrationNumber"
              label="Tourism Tax Registration Number"
              // rules={[
              //   {
              //     required: true,
              //     message:
              //       "Please enter a party tourism tax registration number",
              //   },
              // ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party tourism tax registration number"
            />
          </Col>

          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyAddress"
              label="Address"
              rules={[
                {
                  required: true,
                  message: "Please enter a party address",
                },
              ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party address"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyWebsite"
              label="Website"
              rules={[
                {
                  required: true,
                  message: "Please enter a party website",
                },
              ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party website"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyContactNumber"
              label="Contact Number"
              rules={[
                {
                  required: true,
                  message: "Please enter a party contact number",
                },
              ]}
              fieldProps={{ maxLength: 100 }}
              placeholder="Party contact number"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="partyBankAccountNumber"
              label="Bank Account Number"
              fieldProps={{ maxLength: 100 }}
              placeholder="Party bank account number"
            />
          </Col>
          <Col lg={16} md={12} sm={24}>
            <ProFormTextArea
              name="party_digital_signature"
              label="Digital Signature"
              // rules={[{ message: "Please enter party digital signature" }]}
              fieldProps={{ maxLength: 1000, showCount: true }}
              placeholder="Party digital signature"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormUploadButton
              tooltip="png file only"
              fieldProps={{
                beforeUpload: (file) => {
                  setFileList([file]);
                  console.log(file);
                  return false;
                },
                onPreview: onPreview,
              }}
              max={1}
              name="resource"
              label="Party Logo (PNG)"
              accept=".png"
              title="Choose Logo"
              rules={[
                {
                  required: false,
                  message: "Please upload your Logo",
                },
              ]}
            />
          </Col>
        </Row>
      </ProForm>
    </Card>
  );
};

export default PartyCommonComponents;
