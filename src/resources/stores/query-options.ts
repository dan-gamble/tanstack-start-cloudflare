import { queryOptions } from "@tanstack/react-query";
import { fetchStores } from "./functions";

export const StoreListQueryOptions = () => queryOptions({
  queryKey: ["stores"],
  queryFn: () => fetchStores()
})
