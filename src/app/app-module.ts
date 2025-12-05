import { provideHttpClient } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { Footer } from './components/commons/footer/footer';
import { Header } from './components/commons/header/header';
import { Menu } from './components/commons/menu/menu';
import { Firebase } from './components/pages/firebase/firebase';
import { Home } from './components/pages/home/home';
import { Pages } from './components/pages/pages';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    Menu,
    Pages,
    Firebase,
    Home
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
