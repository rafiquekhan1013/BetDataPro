import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { ServerResponse } from "../types"

interface authParams {
  email: string
  password: string
}

interface forgotParams {
  email?: string
  password?: string
  token?: string
}

export interface SignupParams {
  first_name: string,
  last_name: string,
  email: string,
  password: string,
  contactNumber: string,
  refferByCode: string,
}

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_SERVER_URL,
  }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    userLogin: builder.mutation<any, authParams>({
      query: ({ email, password }: authParams) => {
        return {
          url: `/auth/login`,
          method: "POST",
          body: {
            email,
            password,
          },
        }
      },
      invalidatesTags: ["Auth"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
    userForgotPassword: builder.mutation<any, forgotParams>({
      query: ({ email}: forgotParams) => {
        return {
          url: `/auth/forgot_password`,
          method: "POST",
          body: {
            email,
          },
        }
      },
      invalidatesTags: ["Auth"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
    userResetPassword: builder.mutation<any, forgotParams>({
      query: ({ token,password}: forgotParams) => {
        return {
          url: `/auth/reset_password`,
          method: "POST",
          body: {
            token,
            password,
          },
        }
      },
      invalidatesTags: ["Auth"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
    userSignup: builder.mutation<any, SignupParams>({
      query: (signupParams : SignupParams) => {
        return {
          url: `/auth/customer/signup`,
          method: "POST",
          body: signupParams,
        }
      },
      invalidatesTags: ["Auth"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
  }),
})

export const { useUserLoginMutation,useUserSignupMutation,useUserForgotPasswordMutation ,useUserResetPasswordMutation} = authApi
