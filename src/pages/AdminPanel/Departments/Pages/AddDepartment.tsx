import { isAllowed } from "@/access";
import { IPermission } from "@/pages/MyProfile/data";
import { PageContainer } from "@ant-design/pro-components";
import { history, useModel } from "@umijs/max";
import { message } from "antd";
import React, { useEffect, useState } from "react";
import DepartmentCommonComponents from "../Components/DepartmentCommonComponents";
import { createDepartmentApi } from "../services";

const AddDepartment: React.FC = () => {
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};
  const [canAddDepartment, setCanAddDepartment] = useState<boolean>(false);
  const [canEditDepartment, setCanEditDepartment] = useState<boolean>(false);

  useEffect(() => {
    const canAddAccess = isAllowed(
      [{ action: "create", possession: "any", resource: "department" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setCanAddDepartment(canAddAccess);
  }, [currentUser?.permissions]);

  const createDepartment = async (values: any): Promise<boolean> => {
    if (!values) return false;
    const valuesKeys = Object.keys(values);
    const formData = new FormData();

    valuesKeys.map((key) => {
      if (key == "logo" && values[key][0]) {
        if (values[key][0]?.originFileObj !== undefined) {
          console.log(values[key][0]?.originFileObj,'originFileObj')
          formData.append(`${key.toString()}`, values[key][0]?.originFileObj);
        } else {
          formData.append(`${key.toString()}`, values[key][0]);
        }
      } else {
        formData.append(key.toString(), values[key]);
      }
    });

    try {
      let isSuccess: boolean = false;
      await createDepartmentApi(formData)
        .then((res) => {
          if (res?.statusCode === 200) {
            message.success("entity added successfully");
            const urlParams = new URL(window.location.href).searchParams;
            history.push(urlParams.get("redirect") ?? "/admin-panel/entities");
            isSuccess = true;
          } else {
            if (typeof res?.message !== "string" && res?.message?.length) {
              res?.message.map((each: any) => message.error(each));
            } else message.error(res?.message);
            const urlParams = new URL(window.location.href).searchParams;
            history.push(urlParams.get("redirect") ?? "/admin-panel/entities");
            isSuccess = true;
          }
        })
        .catch((err: any) => {
          message.error(err.message);
          isSuccess = false;
        });
      return isSuccess;
    } catch (error) {
      message.error("Adding failed, please try again!");
      return false;
    }
  };

  return (
    <PageContainer title="Entity Management" className="department">
      {canAddDepartment && (
        <DepartmentCommonComponents updateDepartment={createDepartment} />
      )}
    </PageContainer>
  );
};
export default AddDepartment;
