import { Component, OnInit } from '@angular/core';
import { InAppBrowser , InAppBrowserOptions } from '@ionic-native/in-app-browser/ngx';

@Component({
  selector: 'app-incompatible-app-version',
  templateUrl: './incompatible-app-version.page.html',
  styleUrls: ['./incompatible-app-version.page.scss'],
})
export class IncompatibleAppVersionPage implements OnInit {

  constructor(private theInAppBrowser: InAppBrowser)
  {

  }

  ngOnInit() 
  {
  }

  Upgrade()
  {
    console.log('Upgrade Clicked');
    this.openWithInAppBrowser();
  }

  public openWithInAppBrowser()
  {
    var url = 'https://play.google.com/store/apps/details?id=ignite1.co.za'
      let target = "_system";
      this.theInAppBrowser.create(url,target, '');
  }

}
