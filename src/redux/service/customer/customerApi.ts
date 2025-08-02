import baseApi from "../../api/baseApi";

const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get All
    getCustomer: builder.query({
      query: () => ({
        url: "/customers",
        method: "GET",
      }),
      providesTags: ['Customer'],
    }),

    // Update Category API (PATCH)
    updateProfile: builder.mutation({
      query: (body) => ({
        url: "/users/update-me",
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Customer'],
    }),

    addCustomer: builder.mutation({
      query: (body) => ({
        url: "/users/create-customer",
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Customer'],
    }),

    deleteDocument: builder.mutation({
      query: (id) => ({
        url: `/users/delete-user-document/${id}`,
        method: 'DeLETE',
      }),
      invalidatesTags: ['Customer'],
    }),
  }),
  overrideExisting: false,
});

export const {
    useAddCustomerMutation,
    useGetCustomerQuery

 
} = customerApi;

export default customerApi;
