import React from 'react';
import { Spin } from 'antd';
import styles from './index.less';

const Loading: React.FC = () => {
  return (
    <div className={styles.loading}>
      <Spin size="large" />
    </div>
  );
};

export default Loading;
