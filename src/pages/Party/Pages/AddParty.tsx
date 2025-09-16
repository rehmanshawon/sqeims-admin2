import { PageContainer } from "@ant-design/pro-components";
import { history } from "@umijs/max";
import { message } from "antd";
import React from "react";
import PartyCommonComponents from "../Components/PartyCommonComponents";
import { createPartyApi } from "../services";

const AddParty: React.FC = () => {
  const createParty = async (values: any) => {
    const valuesKeys = Object.keys(values);
    const formData = new FormData();

    valuesKeys.map((key) => {
      if (key == "resource" && values[key][0]) {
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
      await createPartyApi(formData)
        .then((res) => {
          if (res?.statusCode === 200) {
            message.success("Party added successfully");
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
    <PageContainer title="Add Party">
      <PartyCommonComponents updateParty={createParty} />
    </PageContainer>
  );
};
export default AddParty;
