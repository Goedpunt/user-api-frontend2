import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { User } from '../../models/user.model';
import { createUser, updateUser } from '../../store/user.actions';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, SelectModule, ButtonModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  @Input() user: User | null = null;
  @Output() saved = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();

  roles = [
    { label: 'Admin', value: 'admin' },
    { label: 'Editor', value: 'editor' },
    { label: 'Viewer', value: 'viewer' },
  ];

  statuses = [
    { label: 'Active', value: true },
    { label: 'Inactive', value: false },
  ];

  form = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    role: new FormControl('', [Validators.required]),
    isActive: new FormControl(true),
  });

  constructor(private store: Store) {}

  ngOnInit() {
    if (this.user) {
      this.form.patchValue({
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        email: this.user.email,
        role: this.user.role,
        isActive: this.user.isActive,
      });
    }
  }

  get firstName() {
    return this.form.get('firstName');
  }
  get lastName() {
    return this.form.get('lastName');
  }
  get email() {
    return this.form.get('email');
  }
  get role() {
    return this.form.get('role');
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const value: Partial<User> = {
      firstName: raw.firstName ?? undefined,
      lastName: raw.lastName ?? undefined,
      email: raw.email ?? undefined,
      role: raw.role ?? undefined,
      isActive: raw.isActive ?? undefined,
    };

    if (this.user) {
      this.store.dispatch(updateUser({ id: this.user.id, user: value }));
      this.saved.emit(`${value.firstName} ${value.lastName} updated successfully`);
    } else {
      this.store.dispatch(createUser({ user: value }));
      this.saved.emit(`${value.firstName} ${value.lastName} created successfully`);
    }
  }

  cancel() {
    this.cancelled.emit();
  }
}
