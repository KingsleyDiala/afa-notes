import { ApiCore } from "@/api/helpers/apiCore";


export default function useUser() {
  const api = new ApiCore();
  const user = api.getLoggedInUser();
  return [user];
};