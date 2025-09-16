import { FC, Fragment } from "react"
import styles from "../SingleInvoice.module.less"
import { Descriptions } from "antd"
import LabelWithErrorComponent from "../LabelWithError"

interface ITaxExemption {
  taxExemptionDetails?: {
    amountExemptedTax?: number
    detailsOfExemption?: string
  }
  isShowError: boolean;
  error?: any
}

const TaxExemptionView: FC<ITaxExemption> = (props) => {
  const { taxExemptionDetails, isShowError, error } = props

  return (
    <Fragment>
      <h3 className={styles.sectionTitle}>Tax Exemption</h3>
      {((taxExemptionDetails?.amountExemptedTax ?? 0) > 0 && (taxExemptionDetails?.detailsOfExemption?.length ?? 0) <= 0) ? (
        <Descriptions
          style={{ marginBottom: 32 }}
          colon={false}
          labelStyle={{ width: "250px", color: "#504C4C", fontSize: 12, fontWeight: 600 }}
          contentStyle={{ color: "#504C4C", fontSize: 14, fontWeight: 400 }}
          size={"small"}
          layout="vertical"
        >
          {(taxExemptionDetails?.detailsOfExemption ?? '')?.length > 0 && <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Detail of Tax Exemption"
                field={"detailsOfExemtion"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            {taxExemptionDetails?.detailsOfExemption ?? "- "}
          </Descriptions.Item>}

          {Number(taxExemptionDetails?.amountExemptedTax) > 0 && <Descriptions.Item
            label={
              <LabelWithErrorComponent
                isShowError={isShowError}
                error={error}
                label="Amount Exempted from Tax"
                field={"amountExemptedTax"}
              >

              </LabelWithErrorComponent>
            }

            span={3}
            contentStyle={{ paddingBottom: 16 }}
          >
            RM {taxExemptionDetails?.amountExemptedTax}
          </Descriptions.Item>}
        </Descriptions>
      ) : <p>No data captured under the respective
        category for this e-invoice. </p>}
    </Fragment>
  )
}

export default TaxExemptionView
