import { api } from "../api/index.js";
import useResource from "./useResource.js";

export function useServices() {
  const {
    data: services,
    setData: setServices,
    ...rest
  } = useResource(api.services.getAll);

  const removeService = async (id) => {
    await api.services.remove(id);
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  return { services, ...rest, removeService };
}
