import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';

export class Setting {
  LANG_URL: string = '';
  BASE_API_URL: string = '';
  AUTH_API_URL: string = '';
  AUTH_UI_URL: string = '';
  APP_NAME: string = '';
  MQTT_URL: string = '';
  MQTT_USERNAME: string = '';
  MQTT_PASSWORD: string = '';
  IS_DEVELOPMENT: boolean = true;
  APP_ICON: string = 'https://core.sgx.bz/files/22/12/logo_text-black-02_.png';
  TENANT: any;
  PDF_URL: string = '';
  REFRESH_TIME: number = 0;
}

@Injectable({ providedIn: 'root' })
export class SettingService {
  public setting: Setting;
  constructor() {
    this.setting = new Setting();
  }
}

@Injectable({ providedIn: 'root' })
export class SettingHttpService {
  public setting!: Setting;

  constructor(
    private http: HttpClient,
    private settingsService: SettingService
  ) {
    // console.log('initialize httpSetting service');
  }

  initializeApp(): Promise<any> {
    return new Promise(async (resolve) => {
      const setting = await lastValueFrom(this.http.get('assets/setting.json'));
      if (setting) {
        this.settingsService.setting = <Setting>setting;
        resolve(null);
      }
    });
  }
}
