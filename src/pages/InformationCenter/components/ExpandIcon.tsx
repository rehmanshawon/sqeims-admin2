import React from 'react';
import { UpOutlined, DownOutlined } from '@ant-design/icons';

interface Props {
  isActive: boolean;
}

const ExpandIcon: React.FC<Props> = ({ isActive }) => {
  return isActive ? <UpOutlined /> : <DownOutlined />;
};

export default ExpandIcon;