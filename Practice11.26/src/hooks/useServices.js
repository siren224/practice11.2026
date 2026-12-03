import { api } from "../api/index.js";
import useResource from "./useResource.js";

export function useServices() {
  const { data: services, ...rest } = useResource(api.services.getAll);
  return { services, ...rest };
}
