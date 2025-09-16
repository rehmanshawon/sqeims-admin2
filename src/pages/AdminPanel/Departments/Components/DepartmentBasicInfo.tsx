import {
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormUploadButton,
} from "@ant-design/pro-components";
import {
  Button,
  Col,
  Divider,
  GetProp,
  Image,
  Row,
  UploadFile,
  UploadProps,
} from "antd";
import { FC, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../departments.less";
import {
  getCityListApi,
  getCountryListApi,
  getStateListApi,
} from "../services";
import ConfirmDepartmentCreation from "./ConfirmDepartmentCreation";

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

interface ModalProps {
  record?: any;
  isEdited?: boolean;
  updateDepartment: (values: any) => Promise<boolean | void>;
}

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () =>
      reject(
        new Error(
          `FileReader error: ${reader.error?.message ?? "Unknown error"}`
        )
      );
  });

const DepartmentBasicInfo: FC<ModalProps> = (props) => {
  const { record, isEdited, updateDepartment } = props;
  const formRef = useRef<ProFormInstance>();
  const [showCreateConfirm, setShowCreateConfirm] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [deparmentData, setDeparmentData] = useState<any>({});
  const [stateField, setStateField] = useState<any>("");
  const [countryField, setCountryField] = useState<any>("");
  const [cityField, setCityField] = useState<any>("");
  const [countryId, setCountryId] = useState<any>("");
  const [stateId, setStateId] = useState<any>("");
  const [stateData, setStateData] = useState<any[]>([]);
  const [cityData, setCityData] = useState<any[]>([]);
  const [logo, setLogo] = useState<string>("");
  const [previewImage, setPreviewImage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (record) {
      const prvFiles: {
        // uid: string;
        // name: any;
        // companyCode: any;
        // url: any;
        // id: any;
        // status: any;
        // type: any;
        // templateCode: any;
        logoUrl: any;
      }[] = [];

      record &&
        prvFiles.push({
          // uid: String(record?.resource.uuid),
          // name: record?.resource.resourceName,
          // companyCode: record?.resource.companyCode,
          // url: record?.resource.resourcePath,
          // id: record?.resource.id,
          // status: record?.resource?.resourceStatus,
          // templateCode: record?.resource?.templateCode,
          logoUrl: record?.logoUrl,
          // type: record?.resource?.resourceMimeType,
        });

      formRef?.current?.setFieldsValue({
        name: record?.name,
        companyCode: record?.companyCode,
        email: record?.email,
        phone: record?.phone,
        TIN: record?.TIN,
        sstRegNo: record?.sstRegNo,
        ttRegNo: record?.ttRegNo,
        bizRegNo: record?.bizRegNo,
        miscCode: record?.miscCode,
        bizActivityDes: record?.bizActivityDes,
        bankAccNo: record?.bankAccNo,
        website: record?.website,
        addressLine1: record?.addressLine1,
        addressLine2: record?.addressLine2,
        addressLine3: record?.addressLine3,
        postCode: record?.postCode,
        city: record?.city?.cityName,
        state: record?.state?.stateName,
        country: record?.country?.countryName,
        sftpStatus: record?.sftpStatus,
        clientSftpStatus: record?.clientSftpStatus,
        issuerDigitalSignature: record?.issuerDigitalSignature,
        issuerPrivateKey: record?.issuerPrivateKey,
        status: !!record?.status,
        logoUrl: [...prvFiles],
      });
      setCityField(record?.city?.id);
      getStateDataLoad(record?.city?.stateCode, record?.city?.countryCode);
      setCountryField(record?.country?.id);
      setStateField(record?.state?.id);
      getCountryDataLoad(record?.state?.countryCode);
      setPreviewImage(record?.logoUrl);
    }
  }, [record]);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onFinish = async (values: any) => {
    const finalData = {
      ...values,
      state: stateField,
      country: countryField,
      city: cityField,
      logoUrl: logo,
    };
    console.log(finalData)
    setDeparmentData(finalData);
    setShowCreateConfirm(true);
  };

  const getCountryDataLoad = async (value: string) => {
    const data: any[] = await getStateListApi(value).then(
      (
        res: {
          id: any;
          name: string;
          stateCode: string;
          countryCode: string;
        }[]
      ) => {
        let state: any[] = res;

        return state.map(
          (state: {
            id: any;
            name: string;
            stateCode: string;
            countryCode: string;
          }) => ({
            label: state?.name.replace(/_/g, " "),
            value: state?.id,
            id: state?.id,
            countryCode: state?.countryCode,
            stateCode: state?.stateCode,
          })
        );
      }
    );
    setStateData(data);
  };

  const getStateDataLoad = async (stateCode: string, countryCode: string) => {
    const data: any[] = await getCityListApi(
      stateCode,
      countryCode
    ).then(
      (
        res: {
          id: any;
          name: string;
          cityCode: string;
        }[]
      ) => {
        let city: any[] = res;

        return city.map((city: { id: any; name: string; cityCode: string }) => {
          console.log(city);
          return {
            label: city?.name.replace(/_/g, " "),
            value: city?.id,
            id: city?.id,
            key: city?.id,
          };
        });
      }
    );
    setCityData(data);
    [countryField, stateField];
  };

  const setCountryData = (
    value?: { value?: any; key?: any; isoCode?: any } | undefined
  ) => {
    if (value?.value == undefined) {
      setCountryField("");
      setCountryId("");
      setStateField("");
      setStateId("");
      setCityField("");
    } else {
      setStateField("");
      setStateId("");
      setCityField("");
      setCountryField(value?.value);
      setCountryId(value?.isoCode);
    }
    getCountryDataLoad(value?.isoCode);
  };

  const setStateValue = (
    value?:
      | { value?: any; id?: any; key?: any; countryCode?: any; stateCode?: any }
      | undefined
  ) => {
    if (value?.value == undefined) {
      setStateField("");
      setStateId("");
      setCityField("");
    } else {
      setStateField(value.value);
      setStateId(value.id);
    }
    getStateDataLoad(value?.stateCode, value?.countryCode);
  };

  const handleDone = async () => {
    setDone(false);
    setShowCreateConfirm(false);
    updateDepartment(record);
  };

  // const handleUpdate = async (values: any) => {
  //   if (await updateDepartment(values)) {
  //     // setFileList([]);
  //     setShowCreateConfirm(true);
  //   }
  // };

  const handleChange: UploadProps["onChange"] = async ({
    fileList: newFileList,
  }) => {
    // setFileList(newFileList);
    const imgPreview =
      newFileList.length > 0
        ? await getBase64(newFileList[0]?.originFileObj as FileType)
        : "";
    setLogo(imgPreview);
    setPreviewImage(imgPreview as string);
    //setPreviewOpen(true);
  };

  const handlePreview = async (file: UploadFile) => {
    console.log(file);
    // if (!file.url && !file.preview) {
    file.preview = await getBase64(file.originFileObj as FileType);
    // }

    //setPreviewImage(file.preview as string);
    // setPreviewOpen(true);
  };

  // const uploadButton = (
  //   <button style={{ border: 0, background: "none" }} type="button">
  //     <PlusOutlined />
  //     <div style={{ marginTop: 8 }}>Upload</div>
  //   </button>
  // );

  return (
    <>
      <ProForm
        formRef={formRef}
        className={styles.departmentCommonProForm}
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
          render: (props: any) => {
            return [
              <Button
                type="default"
                key="rest"
                onClick={() => navigate("/admin-panel/entities")}
                tabIndex={-1}
              >
                Cancel
              </Button>,
              <Button
                type="primary"
                key="submit"
                onClick={() => {
                  props.form?.submit?.();
                }}
              >
                {isEdited ? "Update" : "Create"}
              </Button>,
            ];
          },
        }}
      >
        <Row gutter={24}>
          <Divider orientation="left" orientationMargin={0}>
            Entity Info
          </Divider>

          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="name"
              label="Entity Name"
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/group.svg"
                    src="/icons/group.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 50,
              }}
              rules={[
                {
                  required: true,
                  message: "Please enter a entity name",
                },
              ]}
              placeholder="Ex: Finance"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="companyCode"
              label="Company Code"
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/document.svg"
                    src="/icons/document.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 50,
              }}
              rules={[
                {
                  required: true,
                  message: "Please enter a company code",
                },
              ]}
              placeholder="Ex: 534534534"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="email"
              label="Entity Email"
              rules={[
                {
                  required: false,
                  message: "Please enter a entity email",
                },
                () => ({
                  validator(_, value) {
                    const validRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/g;
                    if (!value || value.match(validRegex)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter valid emails.")
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/email.svg"
                    src="/icons/email.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="Ex: entity@example.com"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="phone"
              label="Phone Number"
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/ph_phone.svg"
                    src="/icons/ph_phone.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              rules={[
                {
                  required: false,
                  message: "Please enter a valid phone number.",
                },
                { min: 10 },
                () => ({
                  validator(_, value) {
                    const validRegex =
                      /^\+?\d{1,6}[-\s.]?\d{3,6}[-\s.]?\d{4,9}$/;

                    if (!value || value.match(validRegex)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid phone number.")
                    );
                  },
                }),
              ]}
              placeholder="Ex: 60123456789"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="TIN"
              label="Tax Identification Numbers(TIN)"
              rules={[
                {
                  required: true,
                  message: "Please enter a entity tax registration number",
                },
                { min: 10 },
                () => ({
                  validator(_, value) {
                    const validRegex = /^[A-Za-z0-9]{10,12}$/g;
                    if (!value || value.match(validRegex)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid tax registration number.")
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/document.svg"
                    src="/icons/document.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="Ex: C2584563202"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="sstRegNo"
              label="SST Registration Number"
              rules={[
                {
                  required: false,
                  message: "Please enter a entity SST registration number",
                },
                () => ({
                  validator(_, value) {
                    const validRegex = /^[A-Z]\d{2}-\d{4}-\d{8}$/g;
                    if (
                      !value ||
                      value.length === 0 ||
                      new RegExp(validRegex).exec(value)
                    ) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid SST registration number.")
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/document.svg"
                    src="/icons/document.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="Ex: A01-2345-67891011"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="ttRegNo"
              label="Tourism Tax Registration Number"
              rules={[
                {
                  required: false,
                  message:
                    "Please enter a entity tourism tax registration number",
                },
                () => ({
                  validator(_, value) {
                    const validRegex = /^\d{3}-\d{4}-\d{8}$/g;
                    if (
                      !value ||
                      value.length === 0 ||
                      new RegExp(validRegex).exec(value)
                    ) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(
                        "Please enter a valid tourism tax registration number."
                      )
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/document.svg"
                    src="/icons/document.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="Ex: 123-4567-89012345"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="bizRegNo"
              label="Business Registration Number"
              rules={[
                {
                  required: false,
                  message: "Please enter a entity business registration number",
                },
                () => ({
                  validator(_, value) {
                    const validRegex = /^\d{12}$/g;
                    if (
                      !value ||
                      value.length === 0 ||
                      new RegExp(validRegex).exec(value)
                    ) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(
                        "Please enter a valid business registration number."
                      )
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/document.svg"
                    src="/icons/document.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="Ex: 123456789012"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="miscCode"
              label="MSIC Code"
              rules={[
                {
                  required: false,
                  message: "Please enter a entity tourism tax MSIC code",
                },
                () => ({
                  validator(_, value) {
                    const validRegex = /^\d{5}$/g;
                    if (
                      !value ||
                      value.length === 0 ||
                      new RegExp(validRegex).exec(value)
                    ) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid tourism tax MSIC code.")
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/document.svg"
                    src="/icons/document.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="Ex: 12345"
            />
          </Col>

          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="bankAccNo"
              label="Bank Account Number"
              rules={[
                {
                  required: false,
                  message: "Please enter a bank account number",
                },
                () => ({
                  validator(_, value) {
                    const validRegex = /^[0-9-]{6,50}$/;
                    if (
                      !value ||
                      value.length === 0 ||
                      new RegExp(validRegex).exec(value)
                    ) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid bank account number.")
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/email.svg"
                    src="/icons/email.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="Ex: 123456789012"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="website"
              label="Website"
              rules={[
                {
                  required: false,
                  message: "Please enter a website address",
                },
                () => ({
                  validator(_, value) {
                    const validRegex = /^www\.[a-zA-Z0-9-]+\.[a-z]{2,}$/g;
                    if (
                      !value ||
                      value.length === 0 ||
                      new RegExp(validRegex).exec(value)
                    ) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid website address.")
                    );
                  },
                }),
              ]}
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/website.svg"
                    src="/icons/website.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 100,
              }}
              placeholder="www.example.com"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Status"
              name="status"
              rules={[
                {
                  required: true,
                  message: "Please select a entity status",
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
              placeholder="Select status"
            />
          </Col>
          {/* <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="officeAddress"
              label="Office Address"
              rules={[
                {
                  required: true,
                  message: "Please enter a entity office address",
                },
              ]}
              placeholder="Office Address"
            />
          </Col> */}
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              name="bizActivityDes"
              label="Business Activity Description"
              rules={[
                {
                  required: false,
                  message:
                    "Please enter a entity business activity description",
                },
              ]}
              placeholder="Business Activity Description"
            />
          </Col>

          {/* <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Template Code"
              name="templateCode"
              rules={[
                {
                  required: true,
                  message: "Please select a template code",
                },
              ]}
              options={[
                {
                  label: "PLAIN",
                  value: "PLAIN",
                },
                {
                  label: "CLASSIC",
                  value: "CLASSIC",
                },
                {
                  label: "BASIC",
                  value: "BASIC",
                },
              ]}
              placeholder="Select template code"
            />
          </Col> */}
          <Col lg={8} md={12} sm={24}>
            <ProFormUploadButton
              tooltip="Only .png .jpg .jpeg file format is allowed."
              fieldProps={{
                beforeUpload: (file) => {
                  //setFileList([file]);
                  return false;
                },
                onPreview: (file) => {
                  handlePreview(file);
                },
                onChange: (file) => {
                  handleChange(file);
                },
                listType: "text",
              }}
              max={1}
              name="logoUrl"
              label="Upload logo(.png .jpg .jpeg only)"
              accept=".png*,.jpg*,.jpeg*"
              title="Click to attach"
              buttonProps={{
                type: "primary",
              }}
              rules={[
                {
                  required: false,
                  message: "Please upload your work logo",
                },
              ]}
            />
            {previewImage && <Image width={100} src={previewImage} />}
          </Col>

          <Divider orientation="left" orientationMargin={0}>
            Address
          </Divider>

          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="addressLine1"
              label="Address Line 1"
              rules={[
                {
                  required: true,
                  message: "Please enter address line 1",
                },
              ]}
              placeholder="Address Line 1"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="addressLine2"
              label="Address Line 2"
              placeholder="Address Line 2"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="addressLine3"
              label="Address Line 3"
              placeholder="Address Line 3"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="postCode"
              label="Postcode"
              rules={[
                {
                  required: true,
                  message: "Please enter postcode",
                },
              ]}
              placeholder="Postcode"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect.SearchSelect
              width="md"
              name="country"
              label="Country"
              mode="single"
              showSearch
              debounceTime={1000}
              fieldProps={{
                onChange: (value: any, data) => {
                  setCountryField("");
                  setCountryId("");
                  formRef.current?.setFieldsValue({
                    state: null,
                    city: null,
                    stateField: "",
                    cityField: "",
                    stateId: "",
                  });
                  setCountryData(value);
                  setStateData([]);
                  setCityData([]);
                  setStateField("");
                  setStateId("");
                  setCityField("");
                },
                clearIcon: false,
                allowClear: false,
              }}
              request={async ({ keyWords }) => {
                return await getCountryListApi().then(
                  (
                    res: {
                      id: any;
                      name: string;
                      code: string;
                      isoCode: string;
                    }[]
                  ) => {
                    let country: any[] = res;
                    return country.map(
                      (country: {
                        id: any;
                        name: string;
                        code: string;
                        isoCode: string;
                      }) => ({
                        label: country?.name.replace(/_/g, " "),
                        value: country?.id,
                        id: country?.id,
                        isoCode: country?.isoCode,
                      })
                    );
                  }
                );
              }}
              rules={[
                {
                  required: true,
                  message: "Please select a Country",
                },
              ]}
              placeholder="Country"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect.SearchSelect
              width="md"
              name="state"
              label="State"
              mode="single"
              showSearch
              fieldProps={{
                onChange: (value: any, data) => {
                  setStateValue(value);
                  formRef.current?.setFieldsValue({
                    city: null,
                    cityField: "",
                  });
                  setCityField("");
                },
                clearIcon: false,
                allowClear: false,
              }}
              dependencies={[countryId]}
              options={stateData}
              rules={[
                {
                  required: true,
                  message: "Please select a state",
                },
              ]}
              placeholder="State"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect.SearchSelect
              width="md"
              name="city"
              label="City"
              mode="single"
              showSearch
              fieldProps={{
                onChange: (value: any, data) => {
                  console.log(value);
                  setCityField(value.value);
                },
                clearIcon: true,
                allowClear: true,
              }}
              dependencies={[stateId]}
              options={cityData}
              rules={[
                {
                  required: true,
                  message: "Please select a city",
                },
              ]}
              placeholder="City"
            />
          </Col>
        </Row>
      </ProForm>

      {showCreateConfirm && (
        <ConfirmDepartmentCreation
          updatedDepartment={updateDepartment}
          departmentData={deparmentData}
          show={showCreateConfirm}
          close={() => setShowCreateConfirm(false)}
          done={done}
          isEdited={isEdited ?? false}
          onDone={handleDone}
          onSubmit={onFinish}
        />
      )}
    </>
  );
};

export default DepartmentBasicInfo;
