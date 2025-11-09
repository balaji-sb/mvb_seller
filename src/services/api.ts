import {NKConstants} from '@utils/NKConstants';
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {retrieveItem} from '@utils/NKSessionUtils';

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: NKConstants.API_BASE_URL + 'api/',
    prepareHeaders: async (headers, {}) => {
      const language = await retrieveItem(NKConstants.SELECTED_LANGUAGE);
      headers.append('Accept-Language', language);
      return headers;
    },
  }),
  reducerPath: 'api',
  endpoints: () => ({}),
  tagTypes: [],
});
