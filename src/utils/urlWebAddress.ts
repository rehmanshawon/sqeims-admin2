const getUrl = new URL(window.location.href);
let newparams = new URLSearchParams(getUrl.search);
export const setURLRequest = (params: any, key: any, defaultValue: any) => {
  if (params[key]) {
    newparams.set(key?.toString(), params?.[key]?.toString());
  } else if (defaultValue) {
    // newparams.set(key?.toString(), defaultValue.toString());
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
  params.current && newparams.set("page", params.current?.toString());
  params.pageSize && newparams.set("limit", params.pageSize?.toString());

  window.history.replaceState(
    {},
    "",
    `${window.location.pathname}?${newparams}`
  );
  return params;
};
