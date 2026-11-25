import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';
import axios from 'axios';

const initialState = {
  loading: false,
  message: null,
  isAuthenticated: Cookies.get('isAuthenticated') === 'true',
  name: Cookies.get('name') || null,
  email: Cookies.get('email') || null,
  role: Cookies.get('role') || null,
  error: null
};

export const login = createAsyncThunk(
  'auth/login',
  async ({ formData }, thunkApi) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        formData,
        {
          withCredentials: true,
        }
      );

      const token = res.data?.token;
      if (token) {
        Cookies.set('token', token);
      }

      return {
        ...res.data,
        token,
        authenticated: true,
      };
    } catch (error) {
      return thunkApi.rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const setupInitialPassword = createAsyncThunk(
  'auth/setupInitialPassword',
  async ({ email, tempPassword, newPassword }, thunkApi) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/setup-initial-password`,
        { email, tempPassword, newPassword },
        {
          withCredentials: true,
        }
      );

      const token = res.data?.token;
      if (token) {
        Cookies.set('token', token);
      }

      return {
        ...res.data,
        token,
        authenticated: true,
      };
    } catch (error) {
      return thunkApi.rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const Signout = createAsyncThunk(
  'auth/logout',
  async (_, thunkApi) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/logout`,
        null,
        {
          withCredentials: true,
        }
      );
      return res.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

const clearAuthCookiesAndState = (state) => {
  state.isAuthenticated = false;
  state.name = null;
  state.email = null;
  state.role = null;
  state.error = null;
  state.message = null;

  Cookies.remove('name');
  Cookies.remove('email');
  Cookies.remove('role');
  Cookies.remove('id');
  Cookies.remove('token');
  Cookies.remove('isAuthenticated');
};

const authSlice = createSlice({
  initialState,
  name: 'auth',
  reducers: {
    logout: (state) => {
      clearAuthCookiesAndState(state);
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
        state.isAuthenticated = true;
        const { name, email, role, id } = action.payload.data || {};
        state.name = name;
        state.role = role;
        state.email = email;

        Cookies.set('name', name || '');
        Cookies.set('email', email || '');
        Cookies.set('id', id || '');
        Cookies.set('role', role || '');
        Cookies.set('isAuthenticated', 'true');
        if (action.payload.token) {
          Cookies.set('token', action.payload.token);
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Login failed";
      })

      // Setup Initial Password
      .addCase(setupInitialPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(setupInitialPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
        state.isAuthenticated = true;
        const { name, email, role, id } = action.payload.data || {};
        state.name = name;
        state.role = role;
        state.email = email;

        Cookies.set('name', name || '');
        Cookies.set('email', email || '');
        Cookies.set('id', id || '');
        Cookies.set('role', role || '');
        Cookies.set('isAuthenticated', 'true');
        if (action.payload.token) {
          Cookies.set('token', action.payload.token);
        }
      })
      .addCase(setupInitialPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Password configuration failed";
      })

      // Signout
      .addCase(Signout.pending, (state) => {
        state.loading = true;
      })
      .addCase(Signout.fulfilled, (state) => {
        state.loading = false;
        clearAuthCookiesAndState(state);
      })
      .addCase(Signout.rejected, (state) => {
        state.loading = false;
        // Even if server call fails, clear local credentials
        clearAuthCookiesAndState(state);
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
