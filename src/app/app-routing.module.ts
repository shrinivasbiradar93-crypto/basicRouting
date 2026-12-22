import { RouterModule, Routes } from "@angular/router";
import { FairsComponent } from "./components/fairs/fairs.component";
import { HomedashboardComponent } from "./components/homedashboard/homedashboard.component";
import { ProductsComponent } from "./components/products/products.component";
import { UsersComponent } from "./components/users/users.component";
import { NgModule } from "@angular/core";
import { ReactiveFormComponent } from "./components/reactive-form/reactive-form.component";

const routes: Routes = [
  { path: 'home',
     component: HomedashboardComponent },

  { path: 'users',
     component: UsersComponent },

  { path: 'products',
     component: ProductsComponent  },

  { path: 'fairs',
     component: FairsComponent },

   { path: 'ReactiveForm',
      component: ReactiveFormComponent },

  { path: '',
     redirectTo: 'home',
      pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }