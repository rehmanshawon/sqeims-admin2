import React from "react";

const NoMatchingResults: React.FC = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <img className="faq-img" src="image1.png" alt="" />
      <p className="faq-no-matching">
        Sorry... There is no matching
        <br />
        questions or answers based on your search criteria
      </p>
    </div>
  );
};

export default NoMatchingResults;
