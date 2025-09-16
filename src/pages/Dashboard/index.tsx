import { isAllowed } from "@/access";
import { durationDate } from "@/utils/day-js";
import { dateFormat } from "@/utils/validators";
import {
  ActionType,
  PageContainer,
  ProFormDateRangePicker,
  ProFormSelect,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Button, Card, Col, message, Row } from "antd";
import dayjs from "dayjs";
import { debounce } from "lodash";
import React, { useEffect, useRef, useState } from "react";
import { getDepartmentListApi } from "../AdminPanel/Departments/services";
import { IPermission } from "../MyProfile/data";
import InvoiceHeader from "./components/InvoiceHeader/InvoiceHeader";
import InvRecDonuteCard from "./components/InvRecDonute/InvRecDonuteCard";
import InvRecStackBarCard from "./components/InvRecStackBar/InvRecStackBarCard";
import InvSentIRBMDonuteCard from "./components/InvSentIrbmDonute/InvSentIRBMDonuteCard";
import InvSentIRBMStackBar from "./components/InvSentIrbmStackBar/InvSentIRBMStackBar";
import styles from "./dashboard.less";

const Dashboard: React.FC = () => {
  const getUrl = new URL(window.location.href);
  let newparams = new URLSearchParams(getUrl.search);
  const [defaultDepartment, setDefaultDepartment] = useState<any>("");
  const [param, setParam] = useState<any>({});
  const actionRef = useRef<ActionType>();
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};
  const [canReadDashboard, setCanReadDashboard] = useState<boolean>(false);
  const [filterEInvoiceDate, setFilterEInvoiceDate] = useState<any>(null);
  const [filterReceivedDate, setFilterReceivedDate] = useState<any>(null);
  const [filterIssuanceDate, setFilterIssuanceDate] = useState<any>(null);

  const [isSupperAdmin, setIsSupperAdmin] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isSystemAdmin, setIsSystemAdmin] = useState<boolean>(false);
  useEffect(() => {
    setLinkURL();
  }, []);

  useEffect(() => {
    setBrowserHistoryState();
  }, [
    filterEInvoiceDate,
    defaultDepartment,
    filterReceivedDate,
    filterIssuanceDate,
  ]);

  useEffect(() => {
    const canAccessDashboard = isAllowed(
      [{ action: "read", possession: "any", resource: "dashboard" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setCanReadDashboard(canAccessDashboard);
  }, [currentUser?.permissions]);
  useEffect(() => {
    const systemAdmin = isAllowed(
      [{ action: "read", possession: "any", resource: "sq-system-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsSystemAdmin(systemAdmin);
    const superAdmin = isAllowed(
      [{ action: "read", possession: "any", resource: "user-super-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsSupperAdmin(superAdmin);
    const admin = isAllowed(
      [{ action: "read", possession: "any", resource: "user-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsAdmin(admin);
  }, [currentUser?.permissions]);

  const setLinkURL = () => {
    for (let p of newparams) {
      switch (p[0]) {
        case "filter.department.id":
          setDefaultDepartment(p[1]);
          break;
        case "filter.eInvoiceDate":
          getEInvoiceDatesFromFilter(p[1]);
          break;
        case "filter.receivedDate":
          getReceivedDatesFromFilter(p[1]);
          break;
        case "filter.issuanceDate":
          getIssuanceDatesFromFilter(p[1]);
          break;
        default:
          window.history.replaceState({}, "", `${window.location.pathname}?`);
        // code block
      }
    }
  };

  const getEInvoiceDatesFromFilter: any = (q: string) => {
    console.log(q);
    const [startDate, endDate] = (q as string)
      .replace("$btw:", "")
      .split(",")
      .map((date) => dayjs(date));
    // return { startDate, endDate };
    // setFilterEInvoiceDate(startDate, endDate);
    setFilterEInvoiceDate([startDate, endDate]);
  };
  const getReceivedDatesFromFilter: any = (q: string) => {
    console.log(q);
    const [startDate, endDate] = (q as string)
      .replace("$btw:", "")
      .split(",")
      .map((date) => dayjs(date));
    // return { startDate, endDate };
    // setFilterEInvoiceDate(startDate, endDate);
    setFilterReceivedDate([startDate, endDate]);
  };
  const getIssuanceDatesFromFilter: any = (q: string) => {
    console.log(q);
    const [startDate, endDate] = (q as string)
      .replace("$btw:", "")
      .split(",")
      .map((date) => dayjs(date));
    // return { startDate, endDate };
    // setFilterEInvoiceDate(startDate, endDate);
    setFilterIssuanceDate([startDate, endDate]);
  };

  const setURLRequest = (params: any, key: any, defaultValue: any) => {
    if (params[key]) {
      newparams.set(key?.toString(), params?.[key]?.toString());
    } else if (defaultValue) {
      newparams.set(key?.toString(), defaultValue.toString());
      params = {
        ...params,
        [key]: defaultValue,
      };
    } else if (
      (params[key] == undefined && !defaultValue) ||
      defaultValue == ""
    ) {
      newparams.delete(key.toString());
    }

    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${newparams}`
    );
    return params;
  };

  const disabledDate = (current: any) => {
    return current && current >= dayjs().add(1, "day").startOf("day");
  };

  const setBrowserHistoryState = () => {
    console.log(
      defaultDepartment,
      filterEInvoiceDate,
      filterReceivedDate,
      filterIssuanceDate,
      "filterIssuanceDate"
    );
    const currentDate = dayjs();
    // Calculate the first day of the previous month
    const startOfYear = dayjs().startOf("year");
    if (
      defaultDepartment != "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate !== null &&
      filterIssuanceDate !== null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",
        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );
      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({
        departmentParam,
        eInvoiceDateParam,
        receivedDateParam,
        issuanceDateParam,
      });
    } else if (
      defaultDepartment != "" &&
      filterEInvoiceDate == null &&
      filterReceivedDate == null &&
      filterIssuanceDate == null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );

      setParam({
        departmentParam,
      });
    } else if (
      defaultDepartment == "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate == null &&
      filterIssuanceDate == null
    ) {
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );

      setParam({ eInvoiceDateParam });
    } else if (
      defaultDepartment == "" &&
      filterEInvoiceDate == null &&
      filterReceivedDate != null &&
      filterIssuanceDate == null
    ) {
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",
        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );

      setParam({ receivedDateParam });
    } else if (
      defaultDepartment == "" &&
      filterEInvoiceDate == null &&
      filterReceivedDate == null &&
      filterIssuanceDate != null
    ) {
      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({ issuanceDateParam });
    } else if (
      defaultDepartment == "" &&
      filterEInvoiceDate == null &&
      filterReceivedDate != null &&
      filterIssuanceDate != null
    ) {
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",
        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );
      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({ receivedDateParam, issuanceDateParam });
    } else if (
      defaultDepartment == "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate == null &&
      filterIssuanceDate != null
    ) {
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );

      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({ eInvoiceDateParam, issuanceDateParam });
    } else if (
      defaultDepartment == "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate != null &&
      filterIssuanceDate == null
    ) {
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",
        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );

      setParam({ eInvoiceDateParam, receivedDateParam });
    } else if (
      defaultDepartment == "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate != null &&
      filterIssuanceDate != null
    ) {
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",
        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );
      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({ eInvoiceDateParam, receivedDateParam, issuanceDateParam });
    } else if (
      defaultDepartment != "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate == null &&
      filterIssuanceDate == null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );

      setParam({
        departmentParam,
        eInvoiceDateParam,
      });
    } else if (
      defaultDepartment != "" &&
      filterEInvoiceDate == null &&
      filterReceivedDate != null &&
      filterIssuanceDate == null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",

        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );
      setParam({
        departmentParam,
        receivedDateParam,
      });
    } else if (
      defaultDepartment != "" &&
      filterEInvoiceDate == null &&
      filterReceivedDate == null &&
      filterIssuanceDate != null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );
      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({
        departmentParam,
        issuanceDateParam,
      });
    } else if (
      defaultDepartment != "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate != null &&
      filterIssuanceDate == null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",
        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );
      setParam({
        departmentParam,
        eInvoiceDateParam,
        receivedDateParam,
      });
    } else if (
      defaultDepartment != "" &&
      filterEInvoiceDate != null &&
      filterReceivedDate == null &&
      filterIssuanceDate != null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );
      let eInvoiceDateParam = setURLRequest(
        newparams,
        "filter.eInvoiceDate",
        `$btw:${filterEInvoiceDate[0].format(
          "YYYY-MM-DD"
        )},${filterEInvoiceDate[1].format("YYYY-MM-DD")}`
      );
      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({
        departmentParam,
        eInvoiceDateParam,
        issuanceDateParam,
      });
    } else if (
      defaultDepartment != "" &&
      filterEInvoiceDate == null &&
      filterReceivedDate != null &&
      filterIssuanceDate != null
    ) {
      let departmentParam = setURLRequest(
        newparams,
        "filter.department.id",
        defaultDepartment
      );
      let receivedDateParam = setURLRequest(
        newparams,
        "filter.receivedDate",

        `$btw:${filterReceivedDate[0].format(
          "YYYY-MM-DD"
        )},${filterReceivedDate[1].format("YYYY-MM-DD")}`
      );
      let issuanceDateParam = setURLRequest(
        newparams,
        "filter.issuanceDate",
        `$btw:${filterIssuanceDate[0].format(
          "YYYY-MM-DD"
        )},${filterIssuanceDate[1].format("YYYY-MM-DD")}`
      );
      setParam({
        departmentParam,
        receivedDateParam,
        issuanceDateParam,
      });
    } else {
    
      // let receivedDateParam = setURLRequest(
      //   newparams,
      //   "filter.receivedDate",
      //   `$btw:${startOfYear.format("YYYY-DD-MM")},${currentDate.format(
      //     "YYYY-MM-DD"
      //   )}`
      // );
      // setParam({
      //   receivedDateParam,
      // });
    }
  };

  const handleDateRangeChange = debounce((selectedDates) => {
    // Your API call or any other logic here
    // Make API call or update state here
    actionRef.current?.reload(); // Reload data after debounce
  }, 500);

  return (
    <PageContainer
      header={{
        title: "Dashboard",
        className: "sqPageHeader",
      }}
    >
      <Card>
        <Row gutter={24} className={styles.SQPageHeaderRow}>
          <InvoiceHeader />
        </Row>
        <Row gutter={24} className={styles.firstRow}>
          <Col span={4}>
            {canReadDashboard && (
              <span className={styles.proFormSelect} key={"01"}>
                <ProFormSelect
                  label="Entity"
                  name="Entity"
                  width="lg"
                  labelCol={{ span: 24 }} // Adjust label span to move it to the top
                  wrapperCol={{ span: 24 }} // Adjust input span
                  request={async () => {
                    return await getDepartmentListApi().then(
                      (res: {
                        data: {
                          id: any;
                          name: string;
                        }[];
                      }) => {
                        const allDepartments: any =
                          !isSupperAdmin && !isSystemAdmin
                            ? currentUser?.departments
                            : res.data;
                        let departments = allDepartments.map(
                          (items: { id: any; name: string }) => ({
                            label: items?.name,
                            value: items?.id,
                            key: items?.id,
                          })
                        );
                        return [
                          {
                            label: "All",
                            value: "",
                            key: "",
                          },
                          ...departments,
                        ];
                      }
                    );
                  }}
                  fieldProps={{
                    value: defaultDepartment,
                    onChange(value: any, option: any) {
                      setDefaultDepartment(value);
                      actionRef.current?.reload();
                    },
                    style: {
                      textTransform: "capitalize",
                      marginBottom: 0,
                    },
                  }}
                  placeholder="Entity"
                />
              </span>
            )}
          </Col>
          <Col span={5}>
            <span className={styles.proFormDateRange}>
              <ProFormDateRangePicker
                name="Date Range"
                label="Invoice date"
                width="xl"
                labelCol={{ span: 24 }} // Adjust label span to 24, making it full-width
                wrapperCol={{ span: 24 }} // Adjust wrapper span
                fieldProps={{
                  format: dateFormat(),
                  disabledDate: disabledDate,
                  placeholder: ["Start Date", "End Date"],
                  value: filterEInvoiceDate,

                  onChange: (selectedDates) => {
                    setFilterEInvoiceDate(null);
                    if (selectedDates && selectedDates.length > 0) {
                      const dateDuration = durationDate(
                        selectedDates[0],
                        selectedDates[1]
                      );
                      if (!dateDuration || dateDuration <= 365) {
                        // Update state or perform any other logic
                        setFilterEInvoiceDate(selectedDates);
                        // Call debounced function
                        handleDateRangeChange(selectedDates);
                      } else {
                        setFilterEInvoiceDate(null);
                        message.error(
                          "Please select a timeframe within 12 months."
                        );
                      }
                    } else {
                      setFilterEInvoiceDate(null);
                    }
                  },
                  onClick: () => {
                    // Clear selected dates when the date picker is clicked
                    setFilterEInvoiceDate(null);
                  },
                  bordered: true,
                  style: {
                    color: "#1a5c4b",
                    fontWeight: 19,
                    marginBottom: 0,
                  },
                }}
              />
            </span>
          </Col>
          <Col span={6}>
            <span className={styles.proFormDateRange}>
              <ProFormDateRangePicker
                name="Date Range"
                label="Received date"
                width="xl"
                labelCol={{ span: 24 }} // Adjust label span to 24, making it full-width
                wrapperCol={{ span: 24 }} // Adjust wrapper span
                fieldProps={{
                  format: dateFormat(),
                  disabledDate: disabledDate,
                  placeholder: ["Start Date", "End Date"],
                  value: filterReceivedDate,

                  onChange: (selectedDates) => {
                    setFilterReceivedDate(null);
                    if (selectedDates && selectedDates.length > 0) {
                      const dateDuration = durationDate(
                        selectedDates[0],
                        selectedDates[1]
                      );
                      if (!dateDuration || dateDuration <= 365) {
                        // Update state or perform any other logic
                        setFilterReceivedDate(selectedDates);
                        // Call debounced function
                        handleDateRangeChange(selectedDates);
                      } else {
                        setFilterReceivedDate(null);
                        message.error(
                          "Please select a timeframe within 12 months."
                        );
                      }
                    } else {
                      setFilterReceivedDate(null);
                    }
                  },
                  onClick: () => {
                    // Clear selected dates when the date picker is clicked
                    setFilterReceivedDate(null);
                  },
                  bordered: true,
                  style: {
                    color: "#1a5c4b",
                    fontWeight: 19,
                    marginBottom: 0,
                  },
                }}
              />
            </span>
          </Col>
          <Col span={6}>
            <span className={styles.proFormDateRange}>
              <ProFormDateRangePicker
                name="Date Range"
                label="Issuance date"
                width="xl"
                labelCol={{ span: 24 }} // Adjust label span to 24, making it full-width
                wrapperCol={{ span: 24 }} // Adjust wrapper span
                fieldProps={{
                  format: dateFormat(),
                  disabledDate: disabledDate,
                  placeholder: ["Start Date", "End Date"],
                  value: filterIssuanceDate,

                  onChange: (selectedDates) => {
                    setFilterIssuanceDate(null);
                    if (selectedDates && selectedDates.length > 0) {
                      const dateDuration = durationDate(
                        selectedDates[0],
                        selectedDates[1]
                      );
                      if (!dateDuration || dateDuration <= 365) {
                        // Update state or perform any other logic
                        setFilterIssuanceDate(selectedDates);
                        // Call debounced function
                        handleDateRangeChange(selectedDates);
                      } else {
                        setFilterIssuanceDate(null);
                        message.error(
                          "Please select a timeframe within 12 months."
                        );
                      }
                    } else {
                      setFilterIssuanceDate(null);
                    }
                  },
                  onClick: () => {
                    // Clear selected dates when the date picker is clicked
                    setFilterIssuanceDate(null);
                  },
                  bordered: true,
                  style: {
                    color: "#1a5c4b",
                    fontWeight: 19,
                    marginBottom: 0,
                  },
                }}
              />
            </span>
          </Col>
          <Col span={3}>
            <Button
              htmlType="button"
              size="middle"
              className={styles.SQDashboardResetButton}
              onClick={() => {
                setDefaultDepartment("");
                setFilterReceivedDate(null);
                setFilterEInvoiceDate(null);
                setFilterIssuanceDate(null);
                actionRef.current?.reloadAndRest?.();
              }}
              key="reset"
            >
              Reset
            </Button>
            ,
          </Col>
        </Row>
        <Row gutter={[24, 24]} className={styles.secondRow}>
          <Col xs={24} sm={24} md={24} lg={8}>
            <InvRecDonuteCard
              param={param}
              title={"Total e-Invoices Received"}
            />
          </Col>
          <Col xs={24} sm={24} md={24} lg={16}>
            <InvRecStackBarCard
              param={param}
              title={"Total e-Invoices Received by Type versus Status"}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={24} md={24} lg={8}>
            <InvSentIRBMDonuteCard
              param={param}
              title={"Total e-Invoices Sent to IRBM"}
            />
          </Col>
          <Col xs={24} sm={24} md={24} lg={16}>
            <InvSentIRBMStackBar
              param={param}
              title={"Total e-Invoices Sent to IRBM by Type versus Status"}
            />
          </Col>
        </Row>
      </Card>
    </PageContainer>
  );
};

export default Dashboard;
