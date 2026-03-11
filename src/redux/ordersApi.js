import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const ordersApi = createApi({
  reducerPath: "ordersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001"
  }),
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: () => "/orders"
    }),
    deleteOrder: builder.mutation({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "DELETE"
      })
    })
  })
});
export const { useGetOrdersQuery, useDeleteOrderMutation } = ordersApi;
