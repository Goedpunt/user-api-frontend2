import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from './user.reducer';

export const selectUserState = createFeatureSelector<UserState>('users');

export const selectAllUsers = createSelector(selectUserState, (state) => state.users);

export const selectTotal = createSelector(selectUserState, (state) => state.total);

export const selectPage = createSelector(selectUserState, (state) => state.page);

export const selectTotalPages = createSelector(selectUserState, (state) => state.totalPages);

export const selectLoading = createSelector(selectUserState, (state) => state.loading);
