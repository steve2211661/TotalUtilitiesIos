import { Component, OnInit } from '@angular/core';
import { InAppBrowser} from '@ionic-native/in-app-browser/ngx';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-incompatible-app-version',
  templateUrl: './incompatible-app-version.page.html',
  styleUrls: ['./incompatible-app-version.page.scss'],
})
export class IncompatibleAppVersionPage implements OnInit {

  constructor(private theInAppBrowser: InAppBrowser,private plt: Platform)
  {

  }

  ngOnInit() 
  {
  }

  Upgrade()
  {
    console.log('Upgrade Clicked');
    this.openWithInAppBrowser('https://apps.apple.com/us/app/ignite-utilities/id1614220083');
  }

    public openWithInAppBrowser(url : string)
    {
      //this is not workin, you can continue.ok 
  
        this.plt.ready().then(()=>{
          console.log("Browser platform is ready")
        let target = "_blank";
        const browser =this.theInAppBrowser.create(url,target,'location=no,clearcache=yes,clearsessioncache=yes,hideurlbar=yes');
        browser.on('loadstop').subscribe((e) => { 
            console.log("load start Url : "+e.url);
            if (this.plt.is('ios'))
            {
  
              console.log("In App Browser platform is IOS");
              if (e.url.includes("https://www.google.com/"))
                {
                  console.log('URL after : '+e.url);
                  browser.close();
                }
                else if(e.url.includes("https://www.speedtest.net"))
                {
                  browser.close();
                }
            }
            console.log("load End Url : "+e.url);
          });
        })
    }

  /*public openWithInAppBrowser()
  {
    var url = 'https://apps.apple.com/us/app/ignite-utilities/id1614220083'
      let target = "_blank";
      this.plt.ready().then(()=>{
        const browser = this.theInAppBrowser.create(url,target, 'location=no,clearcache=yes,clearsessioncache=yes,hideurlbar=yes');
        browser.on('loadstop').subscribe((e) => { 
          console.log("load start Url : "+e.url);
          if (this.plt.is('ios'))
          {
          }
        })
      })
  }*/
}
