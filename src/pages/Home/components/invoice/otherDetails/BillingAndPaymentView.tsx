import { FC, Fragment } from "react"
import styles from "../SingleInvoice.module.less";
import { Descriptions } from "antd";
import LabelWithErrorComponent from "../LabelWithError";

interface IBillingAndPayment {
  billingInfo?: {
    freqOfBill?: string
    billingStartDate?: string
    billingEndDate?: string
    paymentMode?: string
    paymentTerms?: string
    prepaymentAmount?: number
    prepaymentDate?: Date
    prepaymentTime?: string
    prepaymentReferenceNumber?: string
    billRefNumber?: string
  }
  isShowError: boolean;
  error: any;
}

const BillingAndPaymentView: FC<IBillingAndPayment> = (props) => {
  const { billingInfo, isShowError, error } = props
  return (
    <Fragment>
      <h3 className={styles.sectionTitle}>BILLING & PAYMENT</h3>
      {(billingInfo && (billingInfo?.prepaymentAmount ?? 0) <= 0) ? (
        <Descriptions
          style={{ marginBottom: 32 }}
          colon={false}
          labelStyle={{ width: "250px", color: "#504C4C", fontSize: 12, fontWeight: 600 }}
          contentStyle={{ color: "#504C4C", fontSize: 14, fontWeight: 400 }}
          size={"small"}
          layout="vertical"
        >
          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Frequency of Billing"
                field={"freqOfBill"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.freqOfBill ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Billing Period Start Date"
                field={"billingStartDate"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.billingStartDate ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Billing Period End Date"
                field={"billingEndDate"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.billingEndDate ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Payment Mode"
                field={"paymentMode"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.paymentMode ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Payment Terms"
                field={"paymentTerms"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.paymentTerms ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Prepayment Amount"
                field={"prepaymentAmount"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.prepaymentAmount ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Prepayment Date"
                field={"prepaymentDate"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.prepaymentDate ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Prepayment Time"
                field={"prepaymentTime"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.prepaymentTime ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Prepayment Reference Number"
                field={"prepaymentReferenceNumber"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.prepaymentReferenceNumber ?? "- "}
          </Descriptions.Item>

          <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Bill Reference Number"
                field={"billRefNumber"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {billingInfo?.billRefNumber ?? "- "}
          </Descriptions.Item>
        </Descriptions>
      ) : <p>No data captured under the respective
        category for this e-invoice. </p>}
    </Fragment>
  )
}

export default BillingAndPaymentView
