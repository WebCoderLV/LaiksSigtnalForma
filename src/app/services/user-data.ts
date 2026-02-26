import { Injectable, signal } from '@angular/core';
import { AllreadyDTOModel } from '../allready/allready_model';

@Injectable({
  providedIn: 'root',
})
export class UserDataService {
  userData = signal<AllreadyDTOModel>({
    id: 0,
    email: '',
  });
}
