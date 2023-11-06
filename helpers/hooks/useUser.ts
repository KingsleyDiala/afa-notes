import { ApiCore } from "@/helpers/api/apiCore";

export default function useUser() {
  const api = new ApiCore();
  const loggedInUser = api.getLoggedInUser();
  return [loggedInUser];
}
