import React from "react";
import { PageContainer } from "@ant-design/pro-components";
import { history } from "@umijs/max";
import { message } from "antd";
import { createPermissionApi } from "../services";
import PermissionCommonComponent from "../Components/PermissionCommonComponents";

const AddPermission: React.FC = () => {

  const createPermission = async (values: any) => {
    try {
      await createPermissionApi(values)
        .then((res) => {
          if (res?.id || res?.status === true) {
            message.success("Permission added successfully");
            const urlParams = new URL(window.location.href).searchParams;
            history.push(urlParams.get("redirect") || "/administrator/user/permission/list");
          } else {
            if (typeof res?.message !== "string" && res?.message?.length) {
              res?.message.map((each: any) => message.error(each));
            } else message.error(res?.message);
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
    <PageContainer title="Add Permission">
      <PermissionCommonComponent updatePermission={createPermission} />
    </PageContainer>
  );
};
export default AddPermission;
