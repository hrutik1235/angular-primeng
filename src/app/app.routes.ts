import { Routes } from '@angular/router';
import { Home } from './home/home';
import { DataTable } from './components/data-table/data-table';
import { Chat } from './components/chat/chat';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'data',
    component: DataTable,
  },
  {
    path: 'chat',
    component: Chat,
  },
];
