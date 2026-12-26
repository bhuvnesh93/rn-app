import { UserData } from '@/types/todoData';
import { api } from '../config/baseQuery';

export const usersApi = api.injectEndpoints({
  overrideExisting: true,
  endpoints: builder => ({
    getUsers: builder.query<{ users: UserData[] }, void>({
      query: () => 'users',
    }),
  }),
});

export const { useGetUsersQuery } = usersApi;
