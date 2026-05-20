import { Component, OnInit } from '@angular/core';
@Component({
    selector: 'app-root',
    template: '<router-outlet></router-outlet>',
    standalone: false
})
export class AppComponent implements OnInit {
  constructor(
    // private languageService: LanguageService,
    // private authService: AuthService,
  ) {}
  ngOnInit(): void {
    // console.log('app-root');
    // this.languageService.initialLanguage();
    // this.authService.updateTitleTab();

  }
}
  
  