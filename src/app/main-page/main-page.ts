import { Component, signal } from '@angular/core';
import { MainPageModel } from './main_page_model';
import { creatAllredyForm } from '../allready/allready_model';
import { form } from '@angular/forms/signals';
import { Allready } from '../allready/allready';

@Component({
  selector: 'app-main-page',
  imports: [Allready],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
  mainSignal = signal<MainPageModel>({
    already: creatAllredyForm()(),
  });

  mainForm = form(this.mainSignal);
}
