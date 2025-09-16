import { Card, Tabs } from "antd";
import { FC } from "react";
import styles from "../departments.less";
import DepartmentBasicInfo from "./DepartmentBasicInfo";
import DepartmentSettings from "./DepartmentSettings";
import FiledMapping from "./FiledMapping";
import InvoiceTemplate from "./InvoiceTemplate";
import StorageConfiguration from "./StorageConfiguration";
interface ModelProps {
  record?: any;
  isEdited?: boolean;
  updateDepartment: (values: any) => Promise<boolean | void>;
}

const DepartmentCommonComponents: FC<ModelProps> = (props) => {
  const { record, isEdited, updateDepartment } = props;

  return (
    <Card className={styles.departmentCommonCard} bordered={false}>
      <Tabs
        tabPosition={"top"}
        type="line"
        items={[
          {
            label: (
              <span
                style={{
                  paddingRight: "2rem",
                  paddingLeft: "2rem",
                  whiteSpace: "nowrap",
                }}
              >
                Basic Info
              </span>
            ),
            style: { color: "#000" },
            key: "1",
            children: (
              <DepartmentBasicInfo
                record={record}
                isEdited={isEdited}
                updateDepartment={updateDepartment}
              />
            ),
            disabled: false,
          },
          {
            label: (
              <span
                style={{
                  paddingRight: "1rem",
                  paddingLeft: "1rem",
                  whiteSpace: "nowrap",
                }}
              >
                Storage Configuration
              </span>
            ),
            style: { color: "#000" },
            key: "3",
            children: (
              <StorageConfiguration
                record={record}
                isEdited={isEdited}
                updateDepartment={updateDepartment}
              />
            ),
            disabled:
              record?.settings?.sftpStatus == "false" &&
              record?.settings?.azureBlobStatus == "false",
          },
          {
            label: (
              <span
                style={{
                  paddingRight: "1rem",
                  paddingLeft: "1rem",
                  whiteSpace: "nowrap",
                }}
              >
                Invoice Template
              </span>
            ),
            style: { color: "#000" },
            key: "2",
            children: (
              <InvoiceTemplate
                record={record}
                isEdited={isEdited}
                updateDepartment={updateDepartment}
              />
            ),
            //disabled: true,
          },
          {
            label: (
              <span
                style={{
                  paddingRight: "1rem",
                  paddingLeft: "1rem",
                  whiteSpace: "nowrap",
                }}
              >
                Field Mapping
              </span>
            ),
            style: { color: "#000" },
            key: "4",
            children: (
              <FiledMapping
                record={record}
                isEdited={isEdited}
                updateDepartment={updateDepartment}
                userRole={""}
              />
            ),
            disabled: record?.settings?.sftpStatus == "false",
          },
          {
            label: (
              <span
                style={{
                  paddingRight: "1rem",
                  paddingLeft: "1rem",
                  whiteSpace: "nowrap",
                }}
              >
                Settings
              </span>
            ),
            style: { color: "#000" },
            key: "5",
            children: (
              <DepartmentSettings
                record={record}
                isEdited={isEdited}
                updateDepartment={updateDepartment}
              />
            ),
            disabled: !isEdited,
          },
        ]}
      />
    </Card>
  );
};

export default DepartmentCommonComponents;
