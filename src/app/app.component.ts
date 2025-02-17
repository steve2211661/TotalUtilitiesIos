import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController,Platform } from '@ionic/angular';
import { SQLite, SQLiteObject } from '@ionic-native/sqlite/ngx';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  resource:string="None";
  ElectColor:any;
  WaterColor:any;
  dbname = "ignitemobile";

  public appPages = [
    { title: 'Credit', url: '/credit', icon: 'cash' },
    { title: 'Vending History', url: '/previouse-vends', icon: 'eye' }
  ];

  public labels = [
    { title: 'Electricity', icon: 'flash', color: "primary"},
    { title: 'Water', icon: 'water', color: "secondary"}
  ];

  //public labels = ['Electricity', 'Water'];
  constructor(private platform:Platform,public alertController: AlertController,private router : Router,private sqlite: SQLite)
  {
    
  }

  initializeApp() {
    console.log('Routed to login');
      this.router.navigateByUrl('login');
  }

  ionViewWillEnter()
  {
    console.log("IonViewWillEnter()");
    this.resource="None";
  }

  resourceSelected(resource)
  {
    console.log('Resource clicked : '+resource)
    this.platform.ready().then(()=>{
      console.log(resource);
      this.UpdateResource(resource);
        if(resource=="Electricity")
        {
          this.ElectColor = "success"
          console.log("Success");
        }
        else
        {
          this.ElectColor  = ""
          console.log("Blank");
        }
  
        if(resource=="Water")
        {
          this.WaterColor = "success"
          console.log("Success");
        }
        else
        {
          this.WaterColor = ""
          console.log("Blank");
        }
        //console.log(value);
      this.resource=resource;
    })

  }

  async presentResourceAlert()
  {
    const alert = await this.alertController.create({
      header: 'Resource',
      subHeader: '',
      message: 'Please select resource first.',
      buttons: ['OK']
    });
 
    await alert.present();
  }

  UpdateResource(Resource:any)
  {
    //that simple, let me do that for you, 
    console.log("In Update ResourceNew :"+Resource);
    this.platform.ready().then(()=>{
      console.log('in update resourceNew pt ready')

      CapacitorSQLite.execute({database: this.dbname, statements: "Update ResourceNew set Resource = '"+Resource+"' where id=1"})
      .then(res => {
        console.log('ResourceNew updated successfully');
      })
      .catch(e => {
        console.log("Error : ", e);
      })

    // this.sqlite.create({
    //   name: 'data.db',
    //   location: 'default'
    // }).then((db: SQLiteObject) => {
    //   console.log('In')
    //     db.executeSql("Update Resource set Resource = '"+Resource+"'", []).then(() =>{
    //       console.log("Resource update in DB");
    //     }).catch(e => console.log('www '+e));
    //   }).catch(e => console.log('AAA '+e));
    })
    console.log('Not sure resource updated');
  }

  pageSelected(page)
  {
    //this.GetUserInfo(page);
    console.log('in Page selected');
    if(this.resource=="None")
    {
      this.presentResourceAlert();
    }
    else
    {
      console.log("page1 : "+page);
      if(page=="Credit")
      {
        console.log("Not routings")
        this.router.navigateByUrl('/credit');
      }
      else
      {
        this.router.navigateByUrl('/previouse-vends');
      }
    }
  }
}
