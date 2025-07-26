import { Routes } from '@angular/router';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { AuthGuard } from './guards/auth.guard';
import { EditorComponent } from './pages/editor/editor.component';
import { HomeComponent } from './pages/home/home.component';
import { ReadBlogComponent } from './pages/read-blog/read-blog.component';
import { UserAuthFormComponent } from './pages/user-auth-form/user-auth-form.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'blog/:slug', component: ReadBlogComponent },
  { path: 'signin', component: UserAuthFormComponent },
  { path: 'signup', component: UserAuthFormComponent },
  { path: 'editor', component: EditorComponent },
  { path: '404', component: NotFoundComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: '404', pathMatch: 'full' }
];
