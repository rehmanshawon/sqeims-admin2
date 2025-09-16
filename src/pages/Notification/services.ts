import request1 from "../../utils/request";




export async function getNotifications(id: any) {

  return await request1(`notifications`, {
    method: "GET",
  });
  
}
