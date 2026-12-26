import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../config/types';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

const initialState: AuthTokens = {
  accessToken: '',
  refreshToken: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  // extraReducers: (builder) => {
  //   builder.addCase(logoutAction, () => initialState);
  // },
  reducers: {
    saveAuthTokens: (state, action: PayloadAction<AuthTokens>) => {
      state.accessToken = action.payload?.accessToken;
      state.refreshToken = action.payload?.refreshToken;
    },
  },
});

const { saveAuthTokens } = authSlice.actions;

// Selectors
const selectAccessToken = (state: RootState) => state.auth.accessToken;

const authSliceReducer = authSlice.reducer;

export { authSliceReducer, saveAuthTokens, selectAccessToken };
