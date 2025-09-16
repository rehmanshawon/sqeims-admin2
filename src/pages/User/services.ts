import request1 from "@/utils/request";

//forget password post
export async function forgetPasswordApi(body: any) {
  const list = await request1(`auth/forgotPassword`, {
    method: "POST",
    data: body,
  });
  return list;
}

//forget password post valid
export async function forgetPasswordValidationApi(body: any) {
  const list = await request1(`auth/forgotPassword/validate`, {
    method: "POST",
    data: body,
  });
  return list;
}

//reset password post
export async function resetPasswordApi(body: any) {
  const list = await request1(`auth/forgotPassword/update`, {
    method: "PATCH",
    data: body,
  });
  return list;
}
