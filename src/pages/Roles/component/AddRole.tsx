import { PlusOutlined } from "@ant-design/icons";
import {
  ModalForm,
  ProForm,
  ProFormDateRangePicker,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-components";
import { Button, Form, message } from "antd";
import { FC } from "react";
import { history, useParams } from "@umijs/max";
import { addRolesApi, getRolesListApi } from "../services";

interface ModelProps {
  updatedRole: any;
}

const waitTime = (time: number = 100) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
};

const AddRole: FC<ModelProps> = (props) => {
  const { updatedRole } = props;
  const [form] = Form.useForm<{ name: string; company: string; superior: string }>();

  const handleSubmit = async (values: any) => {
    let finalValues = {
      ...values,
      parentId:values?.parent?.value,
      permissions: [],
    };
    try {
      addRolesApi(finalValues)
        .then((res: any) => {
          if (res?.status) {
            message.success("Role is successfully Added");
            updatedRole();
          } else {
            if (typeof res?.message !== "string" && res?.message?.length) {
              res?.message.map((each: any) => message.error(each));
            } else message.error(res?.message);
          }
        })
        .catch((error) => {
          if (typeof error?.message !== "string" && error?.message?.length) {
            error?.message.map((each: any) => message.error(each));
          } else message.error(error?.message);
        });
    } catch (e) {
      message.error("something wrong, please try agian later!");
      updatedRole();
      return e;
    }
  };

  return (
    <ModalForm<{
      title: string;
      roleStatus: string;
      parent:string;
    }>
      title="Add Role"
      trigger={
        <Button type="primary">
          <PlusOutlined />
          Add Role
        </Button>
      }
      form={form}
      autoFocusFirstInput
      submitter={{
        searchConfig: {
          submitText: "Submit",
          resetText: "Cancel",
        },
      }}
      modalProps={{
        destroyOnClose: true,
        onCancel: () => console.log("run"),
      }}
      submitTimeout={2000}
      onFinish={async (values) => {
        handleSubmit(values);
        // message.success("Added");
        return true;
      }}
    >
      <ProForm.Group>
        <ProFormText
          width={"md"}
          label="Role Title"
          name="title"
          rules={[
            {
              required: true,
              message: "Please enter role title",
            },
          ]}
          placeholder="Please enter role title"
        />
        <ProFormSelect
          width={"md"}
          label="Role Status"
          name="roleStatus"
          rules={[
            {
              required: true,
              message: "Please enter a client status",
            },
          ]}
          options={[
            {
              label: "Active",
              value: "active",
            },
            {
              label: "Inactive",
              value: "inactive",
            },
          ]}
          placeholder="Please enter a client status"
        />
        <ProFormSelect.SearchSelect
          name="parent"
          label="Superior Role"
          width="md"
          mode="single"
          showSearch
          debounceTime={1000}
          fieldProps={{
            onChange: (value: any, data) => {
              return value.value;
              },
             }}
            
          request={async ({ keyWords }) => {
            return await getRolesListApi().then(
                (res: {
                      data: {
                        id: any;
                        title: string;
                      }[];
                    }) => {
                      let roles: any[] = res.data;
                      return roles.map((items: { id: any; title: string }) => ({
                        label: items?.title.replace(/_/g, " "),
                        value: items?.id,
                        key: items?.id,
                   }));
                 }
              );
            }}
          placeholder="Please choose role"
          rules={[{ required: true, message: "Please select role" }]}
        />
      </ProForm.Group>
    </ModalForm>
  );
};

export default AddRole;
