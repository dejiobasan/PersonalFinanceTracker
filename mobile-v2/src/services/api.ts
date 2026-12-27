import { endpoints, PAGE_SIZE, REQUEST_METHODS } from "@/constants";
import { apiSlice } from "@/store/slices/apiSlice";
import type { IApiService } from "@/types";

interface ListFilters {
  type?: "CREDIT" | "DEBIT";
  name?: string;
}

const listParams = ({ type, name }: ListFilters, page: number) => ({
  page,
  limit: PAGE_SIZE,
  ...(type ? { type } : {}),
  ...(name?.trim() ? { name: name.trim() } : {}),
});

const pageOptions = {
  initialPageParam: 1,
  getNextPageParam: ({
    data: { meta },
  }: {
    data: { meta: { page: number; totalPages: number } };
  }) => (meta.page < meta.totalPages ? meta.page + 1 : undefined),
};

export const apiService = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation<
      IApiService["schemas"]["RegisterResponseDto"],
      IApiService["schemas"]["RegisterDto"]
    >({
      query: (body) => ({
        url: endpoints.auth.register,
        method: REQUEST_METHODS.POST,
        body,
      }),
    }),
    verifyUser: builder.mutation<
      IApiService["schemas"]["VerifyEmailResponseDto"],
      IApiService["schemas"]["verifyEmailDto"]
    >({
      query: (body) => ({
        url: endpoints.auth.verify,
        method: REQUEST_METHODS.POST,
        body,
      }),
    }),
    resendOtp: builder.mutation<
      IApiService["schemas"]["ResendOtpResponseDto"],
      IApiService["schemas"]["ResendOtpDto"]
    >({
      query: (body) => ({
        url: endpoints.auth.resendOtp,
        method: REQUEST_METHODS.POST,
        body,
      }),
    }),
    forgotPassword: builder.mutation<
      IApiService["schemas"]["ForgotPasswordResponseDto"],
      IApiService["schemas"]["ForgotPasswordDto"]
    >({
      query: (body) => ({
        url: endpoints.auth.forgotPassword,
        method: REQUEST_METHODS.POST,
        body,
      }),
    }),
    resetPassword: builder.mutation<
      IApiService["schemas"]["ResetPasswordResponseDto"],
      IApiService["schemas"]["ResetPasswordDto"]
    >({
      query: (body) => ({
        url: endpoints.auth.resetPassword,
        method: REQUEST_METHODS.POST,
        body,
      }),
    }),
    loginUser: builder.mutation<
      IApiService["schemas"]["LoginResponseDto"],
      IApiService["schemas"]["LoginDto"]
    >({
      query: (body) => ({
        url: endpoints.auth.login,
        method: REQUEST_METHODS.POST,
        body,
      }),
    }),
    logoutUser: builder.mutation<
      IApiService["schemas"]["LogoutResponseDto"],
      void
    >({
      query: () => ({
        url: endpoints.auth.logout,
        method: REQUEST_METHODS.POST,
      }),
    }),
    getAllUsers: builder.infiniteQuery<
      IApiService["schemas"]["UsersListResponseDto"],
      ListFilters,
      number
    >({
      infiniteQueryOptions: pageOptions,
      query: ({ queryArg, pageParam }) => ({
        url: endpoints.users.getAll,
        params: listParams(queryArg, pageParam),
      }),
      providesTags: ["Users"],
    }),
    deleteUser: builder.mutation<
      IApiService["schemas"]["DeleteUserResponseDto"],
      string
    >({
      query: (id) => ({
        url: endpoints.users.deleteById(id),
        method: REQUEST_METHODS.DELETE,
      }),
      invalidatesTags: ["Users", "AdminAnalytics", "Transactions"],
    }),
    getAdminAnalytics: builder.query<
      IApiService["schemas"]["AdminAnalyticsResponseDto"],
      void
    >({
      query: () => ({
        url: endpoints.analytics.admin,
        method: REQUEST_METHODS.GET,
      }),
      providesTags: ["AdminAnalytics"],
    }),
    getAllTransactions: builder.infiniteQuery<
      IApiService["schemas"]["TransactionListResponseDto"],
      ListFilters,
      number
    >({
      infiniteQueryOptions: pageOptions,
      query: ({ queryArg, pageParam }) => ({
        url: endpoints.transactions.admin,
        params: listParams(queryArg, pageParam),
      }),
      providesTags: ["Transactions"],
    }),
    deleteAllTransactions: builder.mutation<
      IApiService["schemas"]["DeleteAllTransactionsResponseDto"],
      void
    >({
      query: () => ({
        url: endpoints.transactions.admin,
        method: REQUEST_METHODS.DELETE,
      }),
      invalidatesTags: [
        "Transactions",
        "AdminAnalytics",
        "UserAnalytics",
        "Users",
      ],
    }),
    getUserAnalytics: builder.query<
      IApiService["schemas"]["UserAnalyticsResponseDto"],
      void
    >({
      query: () => ({
        url: endpoints.analytics.me,
        method: REQUEST_METHODS.GET,
      }),
      providesTags: ["UserAnalytics"],
    }),
    getUserTransactions: builder.infiniteQuery<
      IApiService["schemas"]["TransactionListResponseDto"],
      ListFilters,
      number
    >({
      infiniteQueryOptions: pageOptions,
      query: ({ queryArg, pageParam }) => ({
        url: endpoints.transactions.base,
        params: listParams(queryArg, pageParam),
      }),
      providesTags: ["Transactions"],
    }),
    getRecentTransactions: builder.query<
      IApiService["schemas"]["TransactionListResponseDto"],
      number
    >({
      query: (limit) => ({
        url: endpoints.transactions.base,
        params: { page: 1, limit },
      }),
      providesTags: ["Transactions"],
    }),
    createTransaction: builder.mutation<
      IApiService["schemas"]["TransactionResponseDto"],
      IApiService["schemas"]["CreateTransactionDto"]
    >({
      query: (body) => ({
        url: endpoints.transactions.base,
        method: REQUEST_METHODS.POST,
        body,
      }),
      invalidatesTags: [
        "Transactions",
        "UserAnalytics",
        "AdminAnalytics",
        "Users",
      ],
    }),
    updateTransaction: builder.mutation<
      IApiService["schemas"]["TransactionResponseDto"],
      { id: string; body: IApiService["schemas"]["UpdateTransactionDto"] }
    >({
      query: ({ id, body }) => ({
        url: endpoints.transactions.byId(id),
        method: REQUEST_METHODS.PATCH,
        body,
      }),
      invalidatesTags: ["Transactions", "UserAnalytics", "AdminAnalytics"],
    }),
    deleteTransaction: builder.mutation<
      IApiService["schemas"]["DeleteTransactionResponseDto"],
      string
    >({
      query: (id) => ({
        url: endpoints.transactions.byId(id),
        method: REQUEST_METHODS.DELETE,
      }),
      invalidatesTags: [
        "Transactions",
        "UserAnalytics",
        "AdminAnalytics",
        "Users",
      ],
    }),
    updateProfile: builder.mutation<
      IApiService["schemas"]["UpdateProfileResponseDto"],
      IApiService["schemas"]["UpdateProfileDto"]
    >({
      query: (body) => ({
        url: endpoints.users.updateMe,
        method: REQUEST_METHODS.PATCH,
        body,
      }),
      invalidatesTags: ["Users", "Transactions"],
    }),
    changePassword: builder.mutation<
      IApiService["schemas"]["changePasswordResponseDto"],
      IApiService["schemas"]["changePasswordDto"]
    >({
      query: (body) => ({
        url: endpoints.auth.changePassword,
        method: REQUEST_METHODS.POST,
        body,
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useVerifyUserMutation,
  useResendOtpMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useGetAllUsersInfiniteQuery,
  useDeleteUserMutation,
  useGetAdminAnalyticsQuery,
  useGetAllTransactionsInfiniteQuery,
  useDeleteAllTransactionsMutation,
  useGetUserAnalyticsQuery,
  useGetUserTransactionsInfiniteQuery,
  useGetRecentTransactionsQuery,
  useCreateTransactionMutation,
  useUpdateTransactionMutation,
  useDeleteTransactionMutation,
  useUpdateProfileMutation,
  useChangePasswordMutation,
} = apiService;
