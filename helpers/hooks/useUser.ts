import { ApiCore } from "@/api/helpers/apiCore";


export default function useUser() {
  const api = new ApiCore();
  const loggedInUser = api.getLoggedInUser();
  return [loggedInUser];
};