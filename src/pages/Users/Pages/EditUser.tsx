import { getDepartmentListApi } from "@/pages/AdminPanel/Departments/services";
import { PageContainer } from "@ant-design/pro-components";
import { history, useParams } from "@umijs/max";
import { message } from "antd";
import React, { useEffect, useMemo, useState } from "react";
import UsersCommonComponent from "../components/UsersCommonComponent";
import { UserCreateDto } from "../data";
import { getUserApiIdApi, updateUserApi } from "../service";

const AddUser: React.FC = () => {
  const [userData, setUserData] = useState<UserCreateDto | null>();
  const [departmentData, setDepartmentData] = useState<any | null>();

  const { id } = useParams();

  useEffect(() => {
    getUserApiIdApi(id).then((res) => {
      setUserData(res);
    });
  }, [id]);

  useEffect(() => {
    getDepartmentListApi().then((res) => {
      setDepartmentData(res.data);
    });
  }, []);

  const oldData = useMemo(() => {
    return { userData, departmentData };
  }, [userData, departmentData]);

  const updateUsers = async (values: any) => {
    try {
      const roles: any[] =
        oldData?.userData?.roles.map((role) => role.id) || [];
      const departments: any[] =
        oldData?.departmentData.map((dept: { id: any }) => dept.id) || [];
      const isDataChanged =
        oldData?.userData?.email !== values?.email ||
        oldData?.userData?.lastName !== values?.lastName ||
        oldData?.userData?.phone !== values?.phone ||
        !values.roles.every((role: any) => roles.includes(role)) ||
        oldData?.userData?.status !== values?.status ||
        values.department.every((dept: any) => departments.includes(dept)) ||
        oldData?.userData?.firstName !== values?.firstName;

      console.log(isDataChanged);

      if (!isDataChanged) {
        message.error("You have not made any changes in the User information.");
        const redirectUrl =
          new URL(window.location.href).searchParams.get("redirect") ??
          "/admin-panel/users";
        history.push(redirectUrl);
        return false;
      }
      const body = {
        email: values?.email,
        firstName: values?.firstName,
        lastName: values?.lastName,
        phone: values?.phone,
        roles: values?.roles,
        status: values?.status,
        departments: values?.department,
      };
      const data = await updateUserApi(body, id);
      console.log({ data });
      if (data?.firstName) {
        message.success("User updated successfully");
        const redirectUrl =
          new URL(window.location.href).searchParams.get("redirect") ??
          "/admin-panel/users";
        history.push(redirectUrl);
        return true;
      } else {
        const errorMessage = Array.isArray(data?.message)
          ? data?.message.join(", ")
          : data?.message;
        message.error(errorMessage || "Updating failed, please try again!");
        return false;
      }
    } catch (error: any) {
      console.log({ error });
      const errorMessage =
        error?.response?.data?.statusCode === 400
          ? error?.response?.data?.message
              ?.toString()
              ?.replace(/(\b[a-z](?!\s))/g, (x: string) => x.toUpperCase())
          : "Updating failed, please try again!";
      message.error(errorMessage);
      return false;
    }
  };

  return (
    <PageContainer title="Edit Users">
      <UsersCommonComponent
        updateUsers={updateUsers}
        record={userData}
        isEdited={true}
      />
    </PageContainer>
  );
};
export default AddUser;
