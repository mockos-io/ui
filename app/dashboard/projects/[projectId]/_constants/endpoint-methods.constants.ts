import { EndpointMethod } from "../_enum/endpoint-methods.enum";

export const methodOptions = Object.values(EndpointMethod).map((value) => ({
  label: value,
  value,
}));
