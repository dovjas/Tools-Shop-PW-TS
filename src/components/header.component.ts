import {Page, Locator} from '@playwright/test';

export class HeaderComponent {
    readonly signInBtn:Locator;
    
    constructor(readonly page:Page){
        this.signInBtn = this.page.getByRole('link',{name:'Sign in'});
    };
    
    async openSignIn(){
        await this.signInBtn.click();
    }
}