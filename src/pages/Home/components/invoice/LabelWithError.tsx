import { Tooltip } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";

interface Props {
    isShowError: boolean;
    error: any;
    field: string;
    label?: string;
    isHighlighted?: boolean;
}

const LabelWithErrorComponent : React.FC<Props> = ( props ) => {
    const { isShowError, error, field, label, isHighlighted } = props;
    const color = isHighlighted? '#FFFF00': '#F6514D';

    return (
        <span>
            { label } 
            { isShowError && error?.[field] && error[field]?.length > 0 && 
                <Tooltip title={error[field]?.join(", ")}>
                    <ExclamationCircleOutlined style={{ marginLeft: 8, color }} />
                </Tooltip>
            }
        </span>
    );
};

export default LabelWithErrorComponent;