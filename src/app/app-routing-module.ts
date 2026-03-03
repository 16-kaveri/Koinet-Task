import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Landingcomponent } from './components/landingcomponent/landingcomponent';

const routes: Routes = [
  {path: '' , component:Landingcomponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
