import { PageContainer } from "@ant-design/pro-components";
import { history, useParams } from "@umijs/max";
import { message } from "antd";
import React, { useEffect, useState } from "react";
import PartyCommonComponents from "../Components/PartyCommonComponents";
import { getPartyDetailByIdApi, updatePartyApi } from "../services";

const EditParty: React.FC = () => {
  const { id } = useParams();
  const [partyData, setPartyData] = useState<any>();

  useEffect(() => {
    getPartyDetailByIdApi(id).then((res) => {
      // console.log('===party res===',res);
      
      setPartyData(res);
    });
  }, []);
  const updateParty = async (values: any) => {
    // console.log('===party update values====',values);

    const valuesKeys = Object.keys(values);
    const formData = new FormData();

    valuesKeys.map((key) => {
      if (key == "resource" && values[key][0]) {
        console.log(values[key][0], values);
        if (values[key][0]?.originFileObj !== undefined) {
          formData.append(`${key.toString()}`, values[key][0]?.originFileObj);
        } else {
          formData.append(`${key.toString()}`, values[key][0]);
        }
      } else {
        formData.append(key.toString(), values[key]);
        if(key.toString()=='partyStatus')
          formData.append('status', values[key]);
      }
    });

    try {
      for (var p of formData) {
        let name = p[0];
        let value = p[1];

        console.log(name, value);
      }

      // console.log('===formData=====',formData);
      
      await updatePartyApi(id, formData)      
        .then((res) => {
          if (res?.partyName) {
            message.success("Party Edited successfully");
            const urlParams = new URL(window.location.href).searchParams;
            history.push(urlParams.get("redirect") || "/administrator/party/party-list");
          } else {
            if (typeof res?.message !== "string" && res?.message?.length) {
              res?.message.map((each: any) => message.error(each));
            } else message.error(res?.message);
          }
        })
        .catch((err: any) => {
          message.error(err.message);
        });
      return true;
    } catch (error) {
      message.error("Adding failed, please try again!");
      return false;
    }
  };

  return (
    <PageContainer title="Edit Party">
      <PartyCommonComponents
        updateParty={updateParty}
        record={partyData}
        isEdited={true}
      />
    </PageContainer>
  );
};
export default EditParty;
