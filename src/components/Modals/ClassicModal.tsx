import React from 'react';
import { Button, Modal, Typography } from 'antd';
import { CloseOutlined } from '@ant-design/icons';

import styles from './index.less';
import Loading from '../Loading';

interface IProps {
  visible: boolean;
  title?: string;
  subtitle?: string;
  contentLoading?: boolean;
  confirmLoading?: boolean;
  centered?: boolean;
  okText?: string;
  cancelText?: string;
  onOk?: () => void;
  onCancel: () => void;
  width?: string | number;
  height?: string | number;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

const ClassicModal: React.FC<IProps> = (props) => {
  const {
    visible,
    title,
    subtitle,
    contentLoading,
    confirmLoading,
    centered,
    okText,
    cancelText,
    onOk,
    onCancel,
    footer,
    width,
    height,
    children,
  } = props;

  const modalHeader = (
    <div className={styles.modal_header}>
      <Button size="small" type="text" icon={<CloseOutlined />} onClick={onCancel} />
      <Typography.Title level={5}>{subtitle}</Typography.Title>
      <Typography.Title level={4}>{title}</Typography.Title>
    </div>
  );

  return (
    <Modal
      visible={visible}
      title={contentLoading ? null : modalHeader}
      closable={false}
      centered={centered}
      confirmLoading={confirmLoading}
      okText={okText}
      cancelText={cancelText}
      onOk={onOk}
      onCancel={onCancel}
      footer={footer}
      maskClosable={false}
      //style={width ? { width: width } : { minWidth: 600, maxWidth: 1000 }}
      width={width ? width : 600}
      bodyStyle={{
        height: height || '50vh',
        overflowY: 'auto',
      }}
      className="classic_modal"
    >
      {contentLoading ? <Loading /> : children}
    </Modal>
  );
};

export default ClassicModal;
