import type { FC } from 'react';
import {
  ModalForm,
  ProFormSelect,
  ProFormDateTimePicker,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-form';
import type { BasicListItemDataType } from '../data.d';
import styles from '../style.less';
import { Button, Result } from 'antd';

type OperationModalProps = {
  done: boolean;
  visible: boolean;
  current: Partial<BasicListItemDataType> | undefined;
  onDone: () => void;
  onSubmit: (values: BasicListItemDataType) => void;
};

const OperationModal: FC<OperationModalProps> = (props) => {
  const { done, visible, current, onDone, onSubmit, children } = props;
  if (!visible) {
    return null;
  }
  return (
    <ModalForm<BasicListItemDataType>
      visible={visible}
      title={done ? null : `User ${current ? 'Edit' : 'Add to'}`}
      className={styles.standardListForm}
      width={640}
      onFinish={async (values) => {
        onSubmit(values);
      }}
      initialValues={current}
      submitter={{
        render: (_, dom) => (done ? null : dom),
      }}
      trigger={<>{children}</>}
      modalProps={{
        onCancel: () => onDone(),
        destroyOnClose: true,
        bodyStyle: done ? { padding: '72px 0' } : {},
      }}
    >
      {!done ? (
        <>
          <ProFormText
            name="title"
            label="Title"
            rules={[{ required: true, message: '请输入任务名称' }]}
            placeholder="asd"
          />
          <ProFormDateTimePicker
            name="createdAt"
            label="Date"
            rules={[{ required: true, message: 'd' }]}
            fieldProps={{
              style: {
                width: '100%',
              },
            }}
            placeholder="Choose date"
          />
          <ProFormSelect
            name="owner"
            label="type"
            rules={[{ required: true, message: 'dfh' }]}
            options={[
              {
                label: 'Admin',
                value: 'Admin',
              },
              {
                label: 'SuperAdmin',
                value: 'SuperAdmin',
              },
            ]}
            placeholder="User Type"
          />
          <ProFormTextArea
            name="subDescription"
            label="Description"
            rules={[{ message: 'asd', min: 5 }]}
            placeholder="Description"
          />
        </>
      ) : (
        <Result
          status="success"
          title="asd"
          subTitle="asd"
          extra={
            <Button type="primary" onClick={onDone}>
              知道了
            </Button>
          }
          className={styles.formResult}
        />
      )}
    </ModalForm>
  );
};

export default OperationModal;
