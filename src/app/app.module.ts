import {NgModule} from '@angular/core';

import { registerLocaleData} from '@angular/common';
import en from '@angular/common/locales/en';

import {BrowserModule} from "@angular/platform-browser";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from './ng-zorro-antd.module';
import { PageComponent } from './pages/page.component';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';
import { NoResultFoundComponent } from './utils/components/no-result-found.component';
import { BaseSelectComponent } from './utils/components/base-select.component';
registerLocaleData(en);
@NgModule({
  declarations: [
    AppComponent,
    PageComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    NgZorroAntdModule,
    HttpClientModule,
    NoResultFoundComponent,
    BaseSelectComponent
    
  
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
