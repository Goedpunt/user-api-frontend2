import { createReducer, on } from '@ngrx/store';
import { User } from '../models/user.model';
import {
  loadUsers,
  loadUsersSuccess,
  loadUsersFailure,
  createUserSuccess,
  updateUserSuccess,
  deleteUserSuccess,
} from './user.actions';

export interface UserState {
  users: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
}

export const initialState: UserState = {
  users: [],
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  loading: false,
  error: null,
};

export const userReducer = createReducer(
  initialState,

  on(loadUsers, (state) => ({
    ...state,
    loading: true,
  })),

  on(loadUsersSuccess, (state, { result }) => ({
    ...state,
    users: result.data,
    total: result.total,
    page: result.page,
    limit: result.limit,
    totalPages: result.totalPages,
    loading: false,
  })),

  on(loadUsersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(createUserSuccess, (state, { user }) => ({
    ...state,
    users: [user, ...state.users],
    total: state.total + 1,
  })),

  on(updateUserSuccess, (state, { user }) => ({
    ...state,
    users: state.users.map((u) => (u.id === user.id ? user : u)),
  })),

  on(deleteUserSuccess, (state, { id }) => ({
    ...state,
    users: state.users.filter((u) => u.id !== id),
    total: state.total - 1,
  })),
);
