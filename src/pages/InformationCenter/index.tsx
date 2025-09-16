import { PageContainer } from "@ant-design/pro-components";
import { Card, Col, Collapse, Input, Row, Spin } from "antd";
import React, { ChangeEvent, useEffect, useState } from "react";
import ExpandIcon from "./components/ExpandIcon";
import FAQData from "./components/FAQData";
import FAQsHeader from "./components/FAQsHeader";
import "./components/index.less";
import NoMatchingResults from "./components/NoMatchingResults";
import UserGuideDocument from "./components/UserGuideDocument";
import UserGuideHeader from "./components/USERGuideHeader";
const { Panel } = Collapse;

interface FAQ {
  [x: string]: string | number;
  question: string;
  answer: string;
}

const InformationCenter: React.FC = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const [filteredFAQs, setFilteredFAQs] = useState<FAQ[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [defaultFAQs, setDefaultFAQs] = useState<FAQ[]>([]);
  useEffect(() => {
    const storedDefaultFAQs = localStorage.getItem("defaultFAQs");
    if (storedDefaultFAQs) {
      setDefaultFAQs(JSON.parse(storedDefaultFAQs));
    } else {
      const defaultFAQsFromData = FAQData.slice(0, 3);
      setDefaultFAQs(defaultFAQsFromData);
      localStorage.setItem("defaultFAQs", JSON.stringify(defaultFAQsFromData));
    }
  }, []);

  useEffect(() => {
    setFilteredFAQs(defaultFAQs);
  }, [defaultFAQs]);

  const handleSearch = (value: string) => {
    setSearchValue(value);
    setSearching(true);
    if (value.trim() === "") {
      setFilteredFAQs(defaultFAQs);
      setSearching(false);
    } else {
      const filtered = FAQData.filter((faq) =>
        faq.question.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredFAQs(filtered);
      setSearching(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    handleSearch(e.target.value);
  };

  const getResultMessage = (): string => {
    if (filteredFAQs.length > 0) {
      return `${filteredFAQs.length} Results "${searchValue}"`;
    } else if (searchValue && defaultFAQs.length === 0) {
      return `0 Results "${searchValue}"`;
    } else if (searchValue || defaultFAQs.length === 0) {
      return `0 Results "${searchValue}"`;
    } else {
      return `3 Results`;
    }
  };

  return (
    <PageContainer title="Information Center">
      <Card>
        <Row gutter={24}>
          <Col span={16} xs={15} sm={16}>
            <FAQsHeader />
            <Row gutter={24} style={{ paddingTop: "10px" }}>
              <Col span={20} xs={24} sm={20}>
                <div>
                  <div>
                    <Input
                      className="faq-input"
                      placeholder="Type keywords to find answers"
                      value={searchValue}
                      onChange={handleChange}
                      allowClear
                      suffix={
                        <img src="icons/heroicons-solid_search.svg" alt="" />
                      }
                    />
                  </div>
                  <span className="faq-search-count">{getResultMessage()}</span>
                </div>
                <div style={{ paddingTop: "20px" }}></div>
                {searching && <Spin />}
                <Collapse
                  accordion
                  ghost
                  expandIconPosition="right"
                  expandIcon={ExpandIcon as any}
                  defaultActiveKey={["0"]}
                >
                  {filteredFAQs.map((faq) => (
                    <Panel
                      header={faq.question}
                      key={faq.id}
                      className="faq-questions"
                    >
                      <p className="faq-answers">{faq.answer}</p>
                    </Panel>
                  ))}
                </Collapse>

                {!searching && filteredFAQs.length === 0 && (
                  <NoMatchingResults />
                )}
              </Col>
            </Row>
          </Col>
          <Col span={8} xs={9} sm={8}>
            <UserGuideHeader />
            <Row gutter={24} style={{ paddingTop: "10px" }}>
              <Col span={24} xs={24} sm={24}>
                <div>
               <UserGuideDocument />
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>
    </PageContainer>
  );
};

export default InformationCenter;
