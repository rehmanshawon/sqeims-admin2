import { List } from "antd";
interface Props {
    title: any;
    errors: any;
}

const InvoiceError : React.FC<Props> = ( props ) => {
    const { title, errors } = props;

    const getHeader = () => {
        return (
            <span  style={{color: '#F6514D', fontSize: 16, fontWeight: '700', wordWrap: 'break-word'}} >{title}</span>
        )
    }

    return (
        <>
        
            {
                errors && errors.length > 0 && (
                <List
                className="errorListContainer"
                    size="small"
                    style={{width: "100%"}}
                    header={getHeader()}
                    dataSource={errors}
                    renderItem={(item) => <List.Item  className="errorListItem"><span style={{fontSize: 16,padding: 5}}> &#x2022;</span> {item}</List.Item>}
                />
                )

            }  
        </>  
    );
};
export default InvoiceError;