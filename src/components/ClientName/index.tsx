import styles from './index.less'

const ClientName = ({ title }: any) => {
  return (
    <div className={styles.sqClientNameDiv}>
      <span className={styles.sqClientNameTitle}>{title}</span>
    </div>
  );
};

export default ClientName;
