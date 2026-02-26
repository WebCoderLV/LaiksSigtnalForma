import { signal, WritableSignal } from '@angular/core';
import { required, SchemaPathTree, validate } from '@angular/forms/signals';

export interface AllreadyModel {
  id?: number;
  email: string;
  password: string;
  confirmPassword: string;
}

export function creatAllredyForm(): WritableSignal<AllreadyModel> {
  return signal<AllreadyModel>({
    email: '',
    password: '',
    confirmPassword: '',
  });
}


