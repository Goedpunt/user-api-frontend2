import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe, DatePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { User } from '../../models/user.model';
import { loadUsers, deleteUser } from '../../store/user.actions';
import {
  selectAllUsers,
  selectTotal,
  selectPage,
  selectTotalPages,
  selectLoading,
} from '../../store/user.selectors';
import { UserForm } from '../user-form/user-form';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    TableModule,
    ButtonModule,
    TagModule,
    ToastModule,
    ConfirmDialogModule,
    UserForm,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  users$: Observable<User[]>;
  total$: Observable<number>;
  page$: Observable<number>;
  totalPages$: Observable<number>;
  loading$: Observable<boolean>;

  showForm = false;
  editingUser: User | null = null;

  constructor(
    private store: Store,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) {
    this.users$ = this.store.select(selectAllUsers);
    this.total$ = this.store.select(selectTotal);
    this.page$ = this.store.select(selectPage);
    this.totalPages$ = this.store.select(selectTotalPages);
    this.loading$ = this.store.select(selectLoading);
  }

  ngOnInit() {
    this.store.dispatch(loadUsers({ page: 1, limit: 10 }));
  }

  openCreate() {
    this.editingUser = null;
    this.showForm = true;
  }

  openEdit(user: User) {
    this.editingUser = user;
    this.showForm = true;
  }

  confirmDelete(user: User) {
    this.confirmationService.confirm({
      message: `Are you sure you want to delete ${user.firstName} ${user.lastName}?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.store.dispatch(deleteUser({ id: user.id }));
        this.messageService.add({
          severity: 'success',
          summary: 'Deleted',
          detail: `${user.firstName} ${user.lastName} deleted successfully`,
        });
      },
    });
  }

  onFormSaved(message: string) {
    this.showForm = false;
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: message,
    });
    this.store.dispatch(loadUsers({ page: 1, limit: 10 }));
  }

  onFormCancelled() {
    this.showForm = false;
  }

  goToPage(page: number) {
    this.store.dispatch(loadUsers({ page, limit: 10 }));
  }
}
