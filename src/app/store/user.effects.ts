import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import { UserService } from '../services/user.service';
import {
  loadUsers,
  loadUsersSuccess,
  loadUsersFailure,
  createUser,
  createUserSuccess,
  updateUser,
  updateUserSuccess,
  deleteUser,
  deleteUserSuccess,
} from './user.actions';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UserService);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadUsers),
      switchMap(({ page, limit }) =>
        this.userService.getAll(page, limit).pipe(
          map((result) => loadUsersSuccess({ result })),
          catchError((error) => of(loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  createUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(createUser),
      mergeMap(({ user }) =>
        this.userService.create(user).pipe(
          map((newUser) => createUserSuccess({ user: newUser })),
          catchError((error) => of(loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(updateUser),
      mergeMap(({ id, user }) =>
        this.userService.update(id, user).pipe(
          map((updatedUser) => updateUserSuccess({ user: updatedUser })),
          catchError((error) => of(loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteUser),
      mergeMap(({ id }) =>
        this.userService.delete(id).pipe(
          map(() => deleteUserSuccess({ id })),
          catchError((error) => of(loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );
}
