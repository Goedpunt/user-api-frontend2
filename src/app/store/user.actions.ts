import { createAction, props } from '@ngrx/store';
import { User, PaginatedResult } from '../models/user.model';

export const loadUsers = createAction(
  '[User] Load Users',
  props<{ page: number; limit: number }>(),
);

export const loadUsersSuccess = createAction(
  '[User] Load Users Success',
  props<{ result: PaginatedResult }>(),
);

export const loadUsersFailure = createAction(
  '[User] Load Users Failure',
  props<{ error: string }>(),
);

export const createUser = createAction('[User] Create User', props<{ user: Partial<User> }>());

export const createUserSuccess = createAction(
  '[User] Create User Success',
  props<{ user: User }>(),
);

export const updateUser = createAction(
  '[User] Update User',
  props<{ id: string; user: Partial<User> }>(),
);

export const updateUserSuccess = createAction(
  '[User] Update User Success',
  props<{ user: User }>(),
);

export const deleteUser = createAction('[User] Delete User', props<{ id: string }>());

export const deleteUserSuccess = createAction(
  '[User] Delete User Success',
  props<{ id: string }>(),
);
