import {
  AfterViewInit,
  Component,
  DOCUMENT,
  Inject,
  OnDestroy,
  OnInit,
  ViewEncapsulation,
} from '@angular/core';
import { Router } from '@angular/router';
import { LANGUAGES } from '../const';

@Component({
  selector: 'app-page',
  template: `
    <nz-layout class="app-layout" [ngStyle]="{ 'min-width': isDashboard ? '0px' : '1280px' }">
      <nz-sider
        class="menu-sidebar"
        nzTheme="light"
        nzCollapsible
        nzWidth="90px"
        [nzTrigger]="null"
      >
        <div class="sidebar-logo">
          <div id="img">
            <!-- <img
              [src]="authService.app?.iconUrl || '../../assets/image/image-skeleton.jpg'"
              alt="logo"
            /> -->
          </div>
          <a target="_blank">
            <h1 class="modal-header-ellipsis">
              <!-- {{ appName }} -->
            </h1>
          </a>
        </div>
        <div class="scrollbar">
          <ul nz-menu nzMode="inline" class="custom-menu custom-color" style="color: #fff;">
            <li nz-menu-item routerLink="/home" [nzMatchRouter]="isActive" *ngIf="isHome">
              <i nz-icon nzType="dashboard"></i>
              <span>{{ 'Dashboard' }}</span>
            </li>
            <li
              nz-menu-item
              routerLink="/customer"
              [nzMatchRouter]="isActive"
              *ngIf="isCustomerList"
            >
              <i nz-icon nzType="user"></i>
              <span>{{ 'Customer' }}</span>
            </li>

            <li nz-menu-item routerLink="/setting" [nzMatchRouter]="isActive" *ngIf="isSettingList">
              <i nz-icon nzType="setting"></i>
              <span>{{ 'Setting' }}</span>
            </li>
          </ul>
        </div>
        <div
          style="padding-bottom: 28px;
                 position: absolute;
                 bottom: 0;
                 left: 0;
                 right: 0; 
                 "
        >
          <div class="app-version" nz-tooltip="{{ '20-05-2026' }}" nzTooltipTrigger="click">
            <span>1.0.0</span>
          </div>
          <div style="display: flex; align-items: center; justify-content: center;">
            <!-- <nz-avatar
              style="cursor: pointer; display: flex; align-items: center; justify-content: center; "
              nz-dropdown
              nzTrigger="click"
              [nzDropdownMenu]="menu"
              nzIcon="user"
              [nzSrc]="authService.clientInfo.profile"
            ></nz-avatar> -->
          </div>
          <p style=" text-align: center; color: #fff;">Admin</p>

          <span
            nzTrigger="click"
            nzPlacement="bottomRight"
            nz-dropdown
            style="
                cursor: pointer;
                display: flex;
                gap: 6px;
                color: #ffffff;
                background: #7d2ce0;
                font-size: 12px;
                align-items: center;
                justify-content: space-evenly;
            "
          >
            <!-- <img class="img-head" [src]="getLanguage.image" />
            <p style="margin-bottom: 0;">
              {{ getLanguage.label }}
            </p> -->
            <i nz-icon nzType="down"></i>
            <nz-dropdown-menu #language="nzDropdownMenu">
              <ul nz-menu style="width: 125px;">
                <!-- <li
                  nz-menu-item
                  *ngFor="let lang of languages"
                  (click)="languageService.switchLanguage(lang.key)"
                >
                  <img class="img" [src]="lang.image" alt="language" />
                  <span>{{ lang.label }}</span>
                  <i
                    style="position: absolute; right: 5px;"
                    class="primary-color"
                    *ngIf="lang.key.localId == translateService.currentLang"
                    nz-icon
                    nzType="check"
                    nzTheme="outline"
                  ></i>
                </li> -->
              </ul>
            </nz-dropdown-menu>
          </span>

          <nz-dropdown-menu #menu="nzDropdownMenu">
            <ul nz-menu style="width: 128px;">
              <li nz-menu-item>
                <span nz-icon nzType="user"></span>
                ith sokny
              </li>
              <li nz-menu-item (click)="switchScreen()">
                <span nz-icon nzType="fullscreen"></span>
                {{ 'Fullscreen' }}
              </li>
              <!-- <li nz-menu-item (click)="redirectToMainUrl()">
                <span nz-icon nzType="appstore"></span>
                {{ 'App Center' }}
              </li> -->
              <!-- <li nz-menu-item (click)="logout()">
                <span nz-icon nzType="logout"></span>
                {{ 'Logout' }}
              </li> -->
            </ul>
          </nz-dropdown-menu>
        </div>
      </nz-sider>
      <nz-layout>
        <nz-content>
          <div
            class="inner-content"
            style="display: flex; flex-direction: column; overflow: auto;"
            [ngStyle]="{
              padding: isDashboard ? '0' : '0',
            }"
          >
            <nz-spin *ngIf="loading" style="position: absolute; top: 50%; left: 50%"></nz-spin>
            <div style="flex: 1; ">
              <router-outlet *ngIf="!loading"></router-outlet>
            </div>
          </div>
        </nz-content>
      </nz-layout>
    </nz-layout>
  `,
  standalone: false,
  styleUrls: [`../../assets/scss/layout-style.scss`],
  styles: [
    `
      ::ng-deep .ant-menu-inline .ant-menu-item:not(:last-child).custom-menu {
        margin-bottom: 2px !important;
      }
      ::ng-deep .ant-menu-inline > .ant-menu-item.custom-menu {
        line-height: 40px !important;
      }
      .title {
        font-size: 10px;
        font-weight: bold;
        color: #606060;
        padding: 12px 12px 4px 12px;
        margin-bottom: 0;
        white-space: nowrap; /* Prevent text from wrapping */
        overflow: hidden; /* Hide the overflow */
        text-overflow: ellipsis; /* Show ellipsis (...) */
      }
      ::ng-deep .ant-drawer-mask {
        background-color: transparent !important;
      }
      ::ng-deep .ant-drawer {
        left: 90px;
      }
      ::ng-deep .ant-drawer-content-wrapper.custom-drawer {
       /* animation: slide-in 0.3s ease-out 0.01s forwards !important; */
      }

      @keyframes slide-in {
        0% {
          visibility: visible; /* Make it visible at the very start of the animation */
        }
        100% {
          width: 260px;
        }
      }

      .menu-sidebar {
        background-color: #7d2ce0;
      }
      :host ::ng-deep .custom-color > .ant-menu-item:hover {
        color: #fff !important;
        background-color: #ffffff21 !important;
      }
      :host ::ng-deep .custom-color > .ant-menu-item > .ant-menu-title-content {
        color: #fff !important;
      }
      :host ::ng-deep .custom-color > .ant-menu-item-selected {
        background-color: #ffffff21 !important;
        color: #fff !important;
      }
      :host ::ng-deep .custom-color > .ant-menu-item-selected::after {
        border-right: 0px solid #fff !important;
      }
      .modal-header-ellipsis {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 75%;
        margin: auto;
      }
      .app-version {
        position: absolute;
        bottom: 8px;
        text-align: center;
        width: 100%;
        font-size: 0.7em;
        color: #ffffff61;
        line-height: 12px;

        > span:last-of-type {
          font-size: 0.8em;
          color: rgba(238, 238, 238, 0.5);
        }
      }

      .version {
        text-align: center;
        font-size: 12px;
        margin-top: 8px;
      }

      .tenant {
        user-select: none;
        height: 32px;
        position: absolute;
        bottom: 0;
        right: 16px;
        border: 1px solid #7d2ce0;
        border-bottom: none;
        z-index: 10000;
        display: flex;
        align-items: center;
        padding: 8px 16px;
        border-radius: 4px 4px 0 0;
        gap: 8px;
        p {
          font-size: 16px;
          color: #7d2ce0;
        }
      }
      li {
        -webkit-user-select: none; /* Safari */
        -ms-user-select: none; /* IE 10 and IE 11 */
        user-select: none; /* Standard syntax */
      }
      ::ng-deep .cdk-global-scrollblock {
        position: fixed;
        width: 100%;
        overflow-y: auto;
      }
      .logo-link {
        margin: 0 20.5px;
      }
      .sider {
        background-color: #7d2ce0;
      }
      .ant-menu {
        background-color: transparent;
      }
      .user-info {
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      }
      .user-info-container {
        margin: 0 16px;
        padding: 4px 8px;
        border-radius: 8px;
        background-color: #e0e0e0;
      }
      .sidebar-menu {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: calc(100vh - 64px);
      }
      :host ::ng-deep .custom-menu > li > .ant-menu-title-content {
        display: grid;
        justify-items: center;
      }
      .mr {
        margin-right: 4px;
      }
      p {
        margin-bottom: 0 !important;
      }
      :host ::ng-deep .ant-badge-count {
        z-index: auto;
        min-width: 14px;
        height: 14px;
        padding: 0 4px;
        color: #fff;
        font-weight: bold;
        font-size: 10px;
        line-height: 14px;
        white-space: nowrap;
        text-align: center;
        background: #ff4d4f;
        border-radius: 10px;
        box-shadow: 0 0 0 1px #fff;
      }
      .text-ellipsis {
        width: 100px;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
      }
    `,
  ],
})
export class PageComponent implements OnInit, AfterViewInit, OnDestroy {
  constructor(
    private router: Router,
    @Inject(DOCUMENT) private document: Document,
  ) {}
  loading = false;
  isDashboard = false;
  isCollapsed = false;
  isHome = true;
  isActive = true;
  isSettingList = true;
  isCustomerList = true;

  languages = LANGUAGES;
  isFullScreen = false;
  ngOnInit(): void {}

  ngAfterViewInit(): void {}

  switchScreen() {
    if (this.isFullScreen) {
      this.exitFullScreen();
    } else {
      this.enterFullScreen();
    }
  }
  enterFullScreen() {
    if (this.document.documentElement.requestFullscreen) {
      this.document.documentElement.requestFullscreen().then();
    }
    this.isFullScreen = true;
  }

  exitFullScreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen().then();
    }
    this.isFullScreen = false;
  }

  ngOnDestroy(): void {}
}
