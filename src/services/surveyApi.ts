import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { storageService } from "./storage.service"

export interface ServerResponse<T> {
  statusCode: number
  message: string
  data: T
}

export interface IgamingRequestParams {
  name: string,
  company_name: string,
  email: string,
  message: string,
}

interface updatePasswordParams {
  new_password: string
  old_password: string
}

export const surveyApi = createApi({
  reducerPath: "surveyApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_SERVER_URL,
    prepareHeaders: (headers) => {
        const token = storageService.getAccessToken()
        headers.set("Authorization", `Bearer ${token}`)
        return headers
      },
  }),
  tagTypes: ["Survey","User"],
  endpoints: (builder) => ({
    getSingleSurvey: builder.query<any, number>({
      query: (id) => {
        return {
          url: `/user/survey/${id}`,
        }
      },
    }),
    getUser: builder.query<any, void>({
      query: () => {
        return {
          url: `/user/me`,
        }
      },
      providesTags: ['User'],
    }),
    getUserBa: builder.query<any, void>({
      query: () => {
        return {
          url: `user/customer/ba`,
        }
      },
      providesTags: ['User'],
    }),
    getUserSurvey: builder.query<any, void>({
      query: () => {
        return {
          url: `/user/customers/getsurvey`,
        }
      },
    }),
    saveSurvey: builder.mutation<ServerResponse<any>, any>({
      query: (body) => {
        return {
          url: `/user/customer/survey`,
          method: "POST",
          body,
          //formData: true,
        }
      },
      invalidatesTags: ["Survey"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
    updateSurvey: builder.mutation<ServerResponse<any>, any>({
      query: (body) => {
        return {
          url: `/user/customer/survey/update`,
          method: "POST",
          body,
          //formData: true,
        }
      },
      invalidatesTags: ["Survey"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
    sendIgamingRequest: builder.mutation<ServerResponse<any>, IgamingRequestParams>({
      query: (body:IgamingRequestParams) => {
        return {
          url: `/user/igaming/request`,
          method: "POST",
          body,
        }
      },
      invalidatesTags: ["User"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
    userUpdatePassword: builder.mutation<any, updatePasswordParams>({
      query: ({ old_password,new_password}: updatePasswordParams) => {
        return {
          url: `/user/update/password`,
          method: "PUT",
          body: {
            old_password,
            new_password,
          },
        }
      },
      invalidatesTags: ["User"],
      transformResponse: (response: ServerResponse<any>) => response,
    }),
  }),
})

export const {useGetUserBaQuery, useSaveSurveyMutation,useUpdateSurveyMutation,useGetUserSurveyQuery, useGetSingleSurveyQuery ,useGetUserQuery,useSendIgamingRequestMutation,useUserUpdatePasswordMutation} = surveyApi
