import { getRolesListApi } from "@/pages/Roles/services";
import { PageContainer } from "@ant-design/pro-components";
import { history } from "@umijs/max";
import { message } from "antd";
import React from "react";
import UsersCommonComponent from "../components/UsersCommonComponent";
import { createUserApi } from "../service";

const AddUser: React.FC = () => {
  const isSQEmail = (email: string): boolean => {
    const validDomains = ["skillquotient.net", "skillquotientgroup.com"];
    const emailDomain = email.split("@")[1];
    return validDomains.includes(emailDomain);
  };

  const createUsers = async (values: any) => {
    try {
      // Fetch roles to identify the system admin role ID
      const rolesResponse = await getRolesListApi();
      const roles = rolesResponse.data;
      const systemAdminRole = roles.find(
        (role: { title: string }) => role.title.toUpperCase() === "SYSTEM_ADMIN"
      );

      // Check if the user's RoleList includes the system admin role ID
      // const isSystemAdmin = values?.roles?.includes(systemAdminRole?.id);
      // console.log(isSystemAdmin,'===isSystemAdmin===')

      // // Validate email domain if the user is a system admin
      // if (isSystemAdmin && !isSQEmail(values?.email)) {
      //   message.error("Invalid email domain. Only SQ company emails are allowed for System Admin.");
      //   return false;
      // }

      //body
      let body = {
        email: values?.email,
        firstName: values?.firstName,
        lastName: values?.lastName,
        phone: values?.phone,
        RoleList: values?.RoleList,
        status: values?.status,
        password: values?.password,
        confirmPassword: values?.confirmPassword,
        roles: values?.roles,
        departments: values?.department,
      };
      //api Add user
      const data = await createUserApi({ ...body });
      if (data?.status || data?.id) {
        const urlParams = new URL(window.location.href).searchParams;
        history.push(urlParams.get("redirect") ?? "/admin-panel/users");
        message.success("User added successfully");
      } else {
        if (typeof data?.message !== "string" && data?.message?.length) {
          data?.message.map((each: any) => message.error(each));
        } else message.error(data?.message);
        const urlParams = new URL(window.location.href).searchParams;
        history.push(urlParams.get("redirect") ?? "/admin-panel/users");
      }
      return true;
    } catch (error: any) {
      //Error
      if (error && error?.response?.data?.statusCode === 400) {
        message.error(
          error?.response?.data?.message
            .toString()
            .replace(/(\b[a-z](?!\s))/g, (x: string) => x.toUpperCase())
        );
      } else message.error("Adding failed, please try again!");
      return false;
    }
  };

  return (
    <PageContainer>
      <UsersCommonComponent updateUsers={createUsers} />
    </PageContainer>
  );
};
export default AddUser;
