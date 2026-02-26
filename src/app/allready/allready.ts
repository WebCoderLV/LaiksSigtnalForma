import { Component, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
import { AllreadyModel } from './allready_model';

@Component({
  selector: 'app-allready',
  imports: [],
  templateUrl: './allready.html',
  styleUrl: './allready.css',
})
export class Allready {
  fromMain = input.required<AllreadyModel>();
}
