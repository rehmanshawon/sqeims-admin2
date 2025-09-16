import {
  ProFormDateTimePicker,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  StepsForm,
} from "@ant-design/pro-components";
import { FormattedMessage, useIntl } from "@umijs/max";
import { Modal } from "antd";
import React from "react";

export type FormValueType = {
  target?: string;
  template?: string;
  type?: string;
  time?: string;
  frequency?: string;
  name?: any;
  desc?: any;
  key?: any;
} & Partial<API.RuleListItem>;

export type UpdateFormProps = {
  onCancel: (flag?: boolean, formVals?: FormValueType) => void;
  onSubmit: (values: FormValueType) => Promise<void>;
  updateModalOpen: boolean;
  values: Partial<API.RuleListItem>;
};

const UpdateForm: React.FC<UpdateFormProps> = (props) => {
  const intl = useIntl();
  return (
    <StepsForm
      stepsProps={{
        size: "small",
      }}
      stepsFormRender={(dom, submitter) => {
        return (
          <Modal
            width={640}
            bodyStyle={{ padding: "32px 40px 48px" }}
            destroyOnClose
            title={intl.formatMessage({
              id: "pages.searchTable.updateForm.ruleConfig",
              defaultMessage: "",
            })}
            open={props.updateModalOpen}
            footer={submitter}
            onCancel={() => {
              props.onCancel();
            }}
          >
            {dom}
          </Modal>
        );
      }}
      onFinish={props.onSubmit}
    >
      <StepsForm.StepForm
        initialValues={{
          name: props.values.name,
          desc: props.values.desc,
        }}
        title={intl.formatMessage({
          id: "pages.searchTable.updateForm.basicConfig",
          defaultMessage: "",
        })}
      >
        <ProFormText
          name="name"
          label={intl.formatMessage({
            id: "pages.searchTable.updateForm.ruleName.nameLabel",
            defaultMessage: "",
          })}
          width="md"
          rules={[
            {
              required: true,
              message: (
                <FormattedMessage
                  id="pages.searchTable.updateForm.ruleName.nameRules"
                  defaultMessage=""
                />
              ),
            },
          ]}
        />
        <ProFormTextArea
          name="desc"
          width="md"
          label={intl.formatMessage({
            id: "pages.searchTable.updateForm.ruleDesc.descLabel",
            defaultMessage: "",
          })}
          placeholder={intl.formatMessage({
            id: "pages.searchTable.updateForm.ruleDesc.descPlaceholder",
            defaultMessage: "",
          })}
          rules={[
            {
              required: true,
              message: (
                <FormattedMessage
                  id="pages.searchTable.updateForm.ruleDesc.descRules"
                  defaultMessage=""
                />
              ),
              min: 5,
            },
          ]}
        />
      </StepsForm.StepForm>
      <StepsForm.StepForm
        initialValues={{
          target: "0",
          template: "0",
        }}
        title={intl.formatMessage({
          id: "pages.searchTable.updateForm.ruleProps.title",
          defaultMessage: "",
        })}
      >
        <ProFormSelect
          name="target"
          width="md"
          label={intl.formatMessage({
            id: "pages.searchTable.updateForm.object",
            defaultMessage: "",
          })}
          valueEnum={{
            0: "表一",
            1: "表二",
          }}
        />
        <ProFormSelect
          name="template"
          width="md"
          label={intl.formatMessage({
            id: "pages.searchTable.updateForm.ruleProps.templateLabel",
            defaultMessage: "",
          })}
          valueEnum={{
            0: "0",
            1: "1",
          }}
        />
        <ProFormRadio.Group
          name="type"
          label={intl.formatMessage({
            id: "pages.searchTable.updateForm.ruleProps.typeLabel",
            defaultMessage: "",
          })}
          options={[
            {
              value: "0",
              label: "",
            },
            {
              value: "1",
              label: "",
            },
          ]}
        />
      </StepsForm.StepForm>
      <StepsForm.StepForm
        initialValues={{
          type: "1",
          frequency: "month",
        }}
        title={intl.formatMessage({
          id: "pages.searchTable.updateForm.schedulingPeriod.title",
          defaultMessage: "",
        })}
      >
        <ProFormDateTimePicker
          name="time"
          width="md"
          label={intl.formatMessage({
            id: "pages.searchTable.updateForm.schedulingPeriod.timeLabel",
            defaultMessage: "",
          })}
          rules={[
            {
              required: true,
              message: (
                <FormattedMessage
                  id="pages.searchTable.updateForm.schedulingPeriod.timeRules"
                  defaultMessage=""
                />
              ),
            },
          ]}
        />
        <ProFormSelect
          name="frequency"
          label={intl.formatMessage({
            id: "pages.searchTable.updateForm.object",
            defaultMessage: "",
          })}
          width="md"
          valueEnum={{
            month: "月",
            week: "周",
          }}
        />
      </StepsForm.StepForm>
    </StepsForm>
  );
};

export default UpdateForm;
