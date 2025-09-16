import { PageContainer } from "@ant-design/pro-components";
import { history, useParams } from "@umijs/max";
import { message } from "antd";
import React, { useEffect, useState } from "react";
import DepartmentCommonComponents from "../Components/DepartmentCommonComponents";
import {
  getDepartmentDetailByIdApi,
  getStorageProvider,
  updateDepartmentApi,
} from "../services";

const EditDepartment: React.FC = () => {
  const { id } = useParams();
  const [departmentData, setDepartmentData] = useState<any>();

  useEffect(() => {
    Promise.all([getDepartmentDetailByIdApi(id), getStorageProvider()]).then(
      ([departmentRes, storageRes]) => {
        console.log("get-env", storageRes);
        setDepartmentData({
          ...departmentRes,
          providerSettings: storageRes,
        });
      }
    );
  }, [id]);

  const updateDepartment = async (values: any): Promise<boolean> => {
    const valuesKeys = Object.keys(values);
    const formData = new FormData();

    valuesKeys.map((key, index) => {
      if (key === "settings") {
        const settingsKeys = Object.keys(values[key]);
        settingsKeys.map((settingKey) => {
          formData.append(`settings[${settingKey}]`, values[key][settingKey]);
        });
      }
      //  else if (key === "resource" && values[key][0]) {
      //   // Handle the resource field if it's a file
      //   if (values[key][0]?.originFileObj !== undefined) {
      //     formData.append(`${key.toString()}`, values[key][0]?.originFileObj);
      //   } else {
      //     formData.append(`${key.toString()}`, values[key][0]);
      //   }
      // }
      else {
        // Append other fields to formData
        formData.append(key.toString(), values[key]);
        // Special case for divisionStatus
        if (key.toString() === "divisionStatus") {
          formData.append("status", values[key]);
        }
      }
    });

    try {
      for (let p of formData) {
        let name = p[0];
        let value = p[1];
      }

      await updateDepartmentApi(id, formData)
        .then((res) => {
          if (res?.uuid) {
            message.success("Entity Updated successfully");
            const urlParams = new URL(window.location.href).searchParams;
            history.push(urlParams.get("redirect") ?? "/admin-panel/entities");
          } else {
            if (typeof res?.message !== "string" && res?.message?.length) {
              res?.message.map((each: any) => message.error(each));
            } else message.error(res?.message);
            const urlParams = new URL(window.location.href).searchParams;
            history.push(urlParams.get("redirect") ?? "/admin-panel/entities");
          }
        })
        .catch((err: any) => {
          message.error(err.message);
        });
      return true;
    } catch (error) {
      message.error("Adding failed, please try again!");
      return false;
    }
  };

  return (
    <PageContainer title="Entity Management" className="department">
      <DepartmentCommonComponents
        updateDepartment={updateDepartment}
        record={departmentData}
        isEdited={true}
      />
    </PageContainer>
  );
};
export default EditDepartment;
