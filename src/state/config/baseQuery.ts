import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
// import * as Sentry from '@sentry/react-native';
// import { Mutex } from 'async-mutex';
// import axios from 'axios';
// import { isProduction } from 'config/env';
// import { logout, logoutCarer, saveAuthTokens } from 'redux/slices/AuthSlice';
// import { RenewSessionSuccessResponse } from 'types/auth';
// import Environment from 'types/envConfig';
// import { QueryTags } from '../consts/queryTags';
import { RootState } from './types';

const baseUrl = 'https://dummyjson.com/';

// Helper function to get tokens from Redux store
const getTokensFromStore = (
  getState: () => RootState,
  args: string | FetchArgs,
) => {
  if (typeof args !== 'string') {
    if (
      args.url.includes('carer-login') ||
      args.url.includes('carers?numberOfItems') ||
      args.url.includes('organization/push-registration-token')
    ) {
      return getState().auth.accessToken;
    }
  }
  return null;
};

// const axiosBaseQuery =
//   ({ baseUrl } = { baseUrl: '' }) =>
//   async (args: any) => {
//     const { url, method, data, params, onUploadProgress, headers } = args;
//     try {
//       // For uploads with progress, try axios with proper configuration
//       if (onUploadProgress && method === 'POST' && data instanceof FormData) {
//         try {
//           const result = await axios({
//             url: baseUrl + url,
//             method,
//             data,
//             params,
//             headers,
//             timeout: 300000,
//             maxContentLength: Infinity,
//             maxBodyLength: Infinity,
//             // Try to enable progress tracking
//             onUploadProgress: progressEvent => {
//               onUploadProgress(progressEvent);
//             },
//             // Add additional configuration for React Native
//             transformRequest: [data => data], // Don't transform FormData
//             validateStatus: status => status < 500, // Don't throw on 4xx errors
//           });
//           return { data: result.data };
//         } catch (error) {
//           throw error;
//         }
//       } else {
//         // For non-upload requests, use axios normally

//         const result = await axios({
//           url: baseUrl + url,
//           method,
//           data,
//           params,
//           headers,
//           timeout: 300000,
//           maxContentLength: Infinity,
//           maxBodyLength: Infinity,
//         });
//         return { data: result.data };
//       }
//     } catch (error) {
//       let err: any = error;
//       const errorData = {
//         status: err.response?.status,
//         data: err.response?.data || err.message,
//       };

//       return {
//         error: errorData,
//       };
//     }
//   };

/**
 * for when you want to have the refresh token you should uncomment these codes
 */

// Async baseQuery to get tokens from Redux store
type ExtraOptionsWithAxios = {
  useAxios?: boolean;
};

const asyncBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  ExtraOptionsWithAxios
> = async (args, api, extraOptions) => {
  // const accessToken = getTokensFromStore(
  //   () => api.getState() as RootState,
  //   args,
  // );
  // let headers = typeof args === 'string' ? {} : { ...(args.headers || {}) };
  // headers = {
  //   'teatime-api-version': '2',
  //   'x-api-key': 'ZWxlcGhhbnQgdGVhdGltZSBtb2JpbGU=',
  //   ...headers,
  // };
  // if (accessToken) {
  //   headers = { ...headers, Authorization: `Bearer ${accessToken}` };
  // }
  // if (extraOptions?.useAxios) {
  //   const finalArgs = { ...(args as FetchArgs), headers };
  //   return axiosBaseQuery({ baseUrl })(finalArgs);
  // }
  const finalArgs =
    // typeof args === 'string' ? { url: args, headers } : { ...args, headers };
    typeof args === 'string' ? { url: args } : { ...args };
  return fetchBaseQuery({ baseUrl })(finalArgs, api, extraOptions);
};

// const mutex = new Mutex();
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  //   await mutex.waitForUnlock();
  let result = await asyncBaseQuery(args, api, extraOptions);
  // Report API errors to Sentry in production
  //   if (result.error) {
  //     const url = typeof args === 'string' ? args : args.url;
  //     const method = typeof args === 'string' ? 'GET' : args.method || 'GET';
  //     // Only report non-401 errors (401 is handled by refresh token logic)
  //     if (
  //       result.error.status !== 401 &&
  //       result.error.status !== 'PARSING_ERROR'
  //     ) {
  //       Sentry.captureException(new Error(`API Error: ${url}`), {
  //         contexts: {
  //           api: {
  //             url,
  //             method,
  //             status: result.error.status,
  //             error: result.error.data,
  //           },
  //         },
  //         tags: {
  //           api_call: 'rtk_query',
  //           endpoint: url,
  //         },
  //         level: result.error.status === 500 ? 'error' : 'warning',
  //       });
  //     }
  //   }

  // Handle 401 Unauthorized and PARSING_ERROR (which can occur on 401 responses)
  if (
    result.error &&
    (result.error.status === 401 || result.error.status === 'PARSING_ERROR')
  ) {
    // if (!mutex.isLocked()) {
    //   const release = await mutex.acquire();
    try {
      let isLogoutCarer = false;
      if (typeof args !== 'string') {
        if (
          args.url.includes('carer-login') ||
          args.url.includes('carers?numberOfItems') ||
          args.url.includes('organization/push-registration-token')
        ) {
          isLogoutCarer = false;
        } else {
          isLogoutCarer = true;
        }
      } else {
        if (args.includes('carers?numberOfItems')) {
          isLogoutCarer = false;
        } else {
          isLogoutCarer = true;
        }
      }

      if (!isLogoutCarer) {
        const tokens = getTokensFromStore(
          () => api.getState() as RootState,
          args,
        );
        // const originalUrl = typeof args === 'string' ? args : args.url;
        // const originalMethod =
        //   typeof args === 'string' ? 'GET' : args.method || 'GET';

        const refreshResult = await asyncBaseQuery(
          {
            url: 'user/token',
            method: 'POST',
            body: {
              refreshToken: tokens ?? '',
            },
          },
          api,
          extraOptions,
        );
        if (refreshResult.error) {
          // Report refresh token API error to Sentry
          // if (isProduction) {
          //   Sentry.captureException(new Error('Refresh Token API Failed'), {
          //     contexts: {
          //       api: {
          //         url: 'user/token',
          //         method: 'POST',
          //         status: refreshResult.error.status,
          //         error: refreshResult.error.data,
          //       },
          //       original_request: {
          //         url: originalUrl,
          //         method: originalMethod,
          //         triggered_refresh: true,
          //       },
          //     },
          //     tags: {
          //       api_call: 'refresh_token',
          //       endpoint: 'user/token',
          //       error_type: 'token_refresh_failed',
          //     },
          //     level: 'error',
          //   });
          // }
          // Worst case scenario - logout main user if refresh token API fails
          // api.dispatch(logout());
        } else if (refreshResult.data) {
          // const refreshData =
          //   refreshResult.data as RenewSessionSuccessResponse;
          // api.dispatch(
          //   saveAuthTokens({
          //     accessToken: refreshData.accessToken,
          //     refreshToken: refreshData.refreshToken,
          //   }),
          // );
          result = await asyncBaseQuery(args, api, extraOptions);
        } else {
          // Worst case scenario - logout main user if refresh data unavailable
          // if (isProduction) {
          //   Sentry.captureException(
          //     new Error('Refresh Token API Returned No Data'),
          //     {
          //       contexts: {
          //         api: {
          //           url: 'user/token',
          //           method: 'POST',
          //           status: 'no_data',
          //         },
          //         original_request: {
          //           url: originalUrl,
          //           method: originalMethod,
          //           triggered_refresh: true,
          //         },
          //       },
          //       tags: {
          //         api_call: 'refresh_token',
          //         endpoint: 'user/token',
          //         error_type: 'token_refresh_no_data',
          //       },
          //       level: 'error',
          //     },
          //   );
          // }
          // api.dispatch(logout());
        }
      } else {
        // logout carer becuase not refresh token api for Carer
        //   api.dispatch(logoutCarer());
      }
    } finally {
      // release();
    }
  } else {
    //   await mutex.waitForUnlock();
    result = await asyncBaseQuery(args, api, extraOptions);
  }
  //   }
  return result;
};

// TODO: there's unknown issues with this as it calls all retries
// const baseQueryWithRetry = retry(baseQuery, { maxRetries: 6 });

/**
 * Create a base API to inject endpoints into elsewhere.
 * Components using this API should import from the injected site,
 * in order to get the appropriate types,
 * and to ensure that the file injecting the endpoints is loaded
 */
export const api = createApi({
  /**
   * A bare bones base query would just be `baseQuery: fetchBaseQuery({ baseUrl: '/' })`
   */
  baseQuery: baseQueryWithReauth,
  /**
   * Tag types must be defined in the original API definition
   * for any tags that would be provided by injected endpoints
   */
  //   tagTypes: Object.values(QueryTags),
  /**
   * This api has endpoints injected in adjacent files,
   * which is why no endpoints are shown below.
   * If you want all endpoints defined in the same file, they could be included here instead
   */
  endpoints: () => ({}),
  /**
   * Global configuration to reduce caching by default
   * Individual endpoints can override these settings
   */
  keepUnusedDataFor: 0, // Don't keep unused data in cache
  refetchOnMountOrArgChange: true, // Always refetch when component mounts or args change
  refetchOnFocus: true, // Refetch when window regains focus
  refetchOnReconnect: true, // Refetch when network reconnects
});
