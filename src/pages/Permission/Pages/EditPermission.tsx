import { PageContainer } from "@ant-design/pro-components";
import { useParams } from "@umijs/max";
import { history } from "@umijs/max";
import { message } from "antd";
import React, { useEffect, useState } from "react";
import PermissionCommonComponent from "../Components/PermissionCommonComponents";
import { getPermissionByIdApi, updatePermissionApi } from "../services";

const EditPermission: React.FC = () => {
  // const [form] = ProForm.useForm<FormRule>();
  const [messageApi, contextHolder] = message.useMessage();
  const [permissionData, setPermissionData] = useState<String | null>();

  const { id } = useParams();
  useEffect(() => {
    getPermissionByIdApi(id).then((res: any) => {
      setPermissionData(res);
    });
  }, []);

  const updatePermission = async (values: any) => {
    const finalValues = {
      ...values,
    };
    try {
      await updatePermissionApi(finalValues, id)
        .then((res: any) => {
          if (res.status === true || res?.id) {
            message.success("Permission updated successfully");
            const urlParams = new URL(window.location.href).searchParams;
            history.push(urlParams.get("redirect") || "/administrator/user/permission/list");
          } else {
            if (typeof res?.message !== "string" && res?.message?.length) {
              res?.message.map((each: any) => message.error(each));
            } else message.error(res?.message);
          }
        })
        .catch((err) => {
          message.error(err.message);
        });
    } catch (error) {
      // hide();
      message.error("Adding failed, please try again!");
      return false;
    }
  };

  return (
    <PageContainer title="Edit Permission">
      <PermissionCommonComponent
        updatePermission={updatePermission}
        record={permissionData}
      />
    </PageContainer>
  );
};
export default EditPermission;
