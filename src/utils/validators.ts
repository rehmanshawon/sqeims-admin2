import moment from "moment";
import { durationDate } from "./day-js";

export const checkEmail = (_: any, values: string) => {
  var validRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/g;
  if (!values || values.match(validRegex)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter valid email."));
};

export const checkAlphabet = (_: any, values: string) => {
  var validRegex = /^[A-Za-z]+$/g;
  if (!values || values.match(validRegex)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter alphabet only."));
};

export const checkAlphNumSpec = (_: any, values: string) => {
  var validRegex = /^[A-Za-z0-9( )#/]+$/g;
  if (!values || values.match(validRegex)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter valild detail"));
};

export const checkPhoneNumber = (_: any, values: string) => {
  var validRegex =
    /^[\+]?[(]?[0-9]{3,5}[)]?[-\s\.]?[0-9]{3,5}[-\s\.]?[0-9]{3,5}$/g;
  if (!values || values.match(validRegex)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter valid phone number."));
};

export const checkName = (_: any, values: string) => {
  var validRegex = /^[\w'\-,.][^0-9_!¡?÷?¿/\\+=@#$%ˆ&*(){}|~<>;:[\]]{0,}$/g;
  if (!values || values.match(validRegex)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter valid name."));
};

export const checkNumeric = (_: any, values: string) => {
  var validRegex = /^[0-9]$/;
  if (!values || values.match(validRegex)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter valid number."));
};

export const checkSpecialChar = (_: any, values: string) => {
  var validRegex = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* ).{8,16}$/;
  if (!values || values.match(validRegex)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Password is not strong enough."));
};

export const checkDecNumeric = (_: any, values: string) => {
  var validRegex = /^\d+(\.\d{0,2})?$/g;
  if (!values || (values && values.toString().match(validRegex))) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter valid number."));
};

export const checkTwoDecAfterpoint = (_: any, values: string) => {
  var validRegex = /^\d+(\.\d{0,2})?$/g;
  if (!values || (values && values.toString().match(validRegex))) {
    return Promise.resolve();
  }
  return Promise.reject(
    new Error("Rate cannot have more than 2 decimal number..")
  );
};
// start & end date validation
export const checkStartEndDateMonth = (_: any, values: string) => {
  const month = new Date().getMonth();
  const startDate = new Date(values[0]).getMonth();
  const endDate = new Date(values[1]).getMonth();
  if (startDate == endDate) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("From & To date should be in same month."));
};

export const checkTotalDate = (_: any, values: string) => {
  // var dateDuration = durationDate(values[0], values[1]);
  // if (!dateDuration || dateDuration <= 365) {
  if (
    values &&
    values.length > 0 &&
    values[0] &&
    values[1] &&
    new Date(values[0]).getMonth() == new Date(values[1]).getMonth()
  ) {
    return Promise.resolve();
  } else if (values == undefined || values == "undefined") {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please select date between same month."));
};

export const checkTotalDateForYear = (_: any, values: string) => {
  console.log('value',values[0], values[1])
  var dateDuration = durationDate(values[0], values[1]);
  console.log(dateDuration)
  if (!dateDuration || dateDuration <= 365) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please select date between 365 days."));
};

export const dateFormat = () => {
  return "DD-MM-YYYY";
};

export const dateOldFormat = () => {
  return "YYYY-MM-DD";
};

export const dateFormater = (values: string) => {
  return moment(values).format(dateFormat());
};
