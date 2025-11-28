import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Premier } from './premier/premier';
import { Appareil } from './appareil/appareil';
import { AppareilDashboard } from './appareil-dashboard/appareil-dashboard';
import { Authentif } from './authentif/authentif';
import { Welcome } from './welcome/welcome';
import { Contact } from './contact/contact';
import { AppareilDetail } from './appareil-detail/appareil-detail';

@NgModule({
  declarations: [
    App,
    Premier,
    Appareil,
    AppareilDashboard,
    Authentif,
    Welcome,
    Contact,
    AppareilDetail
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
