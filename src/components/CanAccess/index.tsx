import React from "react";
import { useModel } from "@umijs/max";
import { IPermission } from "@/pages/MyProfile/data";
import { isAllowed } from "@/access";

interface IProps {
    permissions: IPermission[];
    children: React.ReactNode;
}

const CanAccess: React.FC<IProps> = ({children, permissions}) => {
    const { initialState } = useModel("@@initialState");
    const { currentUser }: any = initialState || {};
    const canAccess = isAllowed(permissions, currentUser?.permissions as unknown as IPermission[]);
    return (
        <>{canAccess ? children : ''}</>
    );
};

export default CanAccess;
