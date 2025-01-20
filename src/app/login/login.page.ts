import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { SQLite, SQLiteObject } from '@ionic-native/sqlite/ngx';
//import { Share } from '@capacitor/share';
import { SocialSharing } from '@ionic-native/social-sharing/ngx';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { App } from '@capacitor/app'
import { AlertController,Platform } from '@ionic/angular';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';



@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  email:any;
  password:any;
  public photos: Photo[] = [];
  meternumber:any='04333333336';
  pin:any='1234';
  cell:any='0831111111';
  watermeterno:any;
  LocalAppVersion:any;
  MinAppVersion:any;
  new_sqlite = new SQLiteConnection(CapacitorSQLite);


  public PersonalForm: FormGroup;
  
constructor(
  private platform:Platform,
  public alertController: AlertController,
  public httpClient: HttpClient,
  private router: Router,
  private sqlite: SQLite,
  private socialSharing: SocialSharing,
  public formBuilder: FormBuilder)
{
  this.platform.ready().then(()=>{

  console.log("WTF")
  
    console.log(this.new_sqlite);

    this.initializeDatabase();

  // this.CreateResourceTable();

  //this.CreateTenantLoginTable();
  //this.Validation();
  //this.CreateTokenTable();

  //this.CreateUserTable();
  //this.GetUserInfo();

  //this.CreateUserRightsTable();
  //this.CreateMessageTable();
  //this.CreateRegionsTable();
  //this.CheckMobileAppVersion();
 })
}

async initializeDatabase() {
  this.new_sqlite.createConnection('test_db', false, 'no-encryption', 1, false).then(r => {
    console.log('Connection Created...');
  }).catch(e => {
    console.log('Error creating connection', e.toString());
  });
  console.log('db created...');
  // await db.open();
  // let abc = await db.execute(`
  //     CREATE TABLE IF NOT EXISTS users (
  //         id INTEGER PRIMARY KEY AUTOINCREMENT,
  //         name TEXT
  //     )
  // `);

  console.log('===========');
  // console.log(abc);
  console.log('===========');
}

CreateResourceTable()
{
 console.log("In create resource table")
 this.platform.ready().then(()=>{
 this.sqlite.create({
   name: 'data.db',
   location: 'default'
 }).then((db: SQLiteObject) => {

     this.platform.ready().then(()=>{
     db.executeSql('create table if not exists Resource(id TEXT,Resource Text)', [])
       .then(() => console.log('Resource Table Created'))
       .catch(e => console.log("Error creating resource table : "+e));
     })

     /*this.platform.ready().then(()=>{
       db.executeSql("delete from Resource", [])
       .then(() => console.log('Resource Records deleted SQL'))
       .catch(e => console.log(e));
     })

     this.platform.ready().then(()=>{
       db.executeSql("Insert into Resource(id,Resource) values('1','None')", [])
       .then(() => console.log('Resource Inserted'))
       .catch(e => console.log(e));
     })*/
   })
   .catch(e => console.log("Error Error Create resource table"+e));
 })
 console.log("End create resource table")
}

async CheckMobileAppVersion()
{
  console.log("CheckMobileAppVersion");
  const { version } = await App.getInfo();
  console.log('Version: ' + version);
  this.GetMinAppVersion(version);
}

GetMinAppVersion(version:any)
{
  try
  {
    console.log("GetMeterInfo");
    this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/MobileAppVersion?ID=1");
    this.ClearCredit.subscribe((data) => 
    {
      this.LocalClearCredit = Object.values(data);
      var stringifiedData = JSON.stringify(data);
      var parsedData = JSON.parse(stringifiedData);
      //this.localUser = data;
      //console.log('my data constructor: ', data);

      //console.log(this.LocalClearCredit);
      //console.log(stringifiedData);
      //console.log(parsedData);

      //console.log("Meter Info");

      var qp = []
      for (var i of parsedData)
      {
        //qp.push(i.quantity_produced);
        //console.log(i);
        //console.log(i.unitMeterNumber);
        //console.log(i.waterMeterNumber);
        console.log("MinAppVersion : "+i.minAndroidVersion);
        if(version<i.minAndroidVersion)
        {
          console.log("App is not compatible appversion is lower than min version");
          this.router.navigateByUrl("/incompatible-app-version")
        }

      } 
    });
  }
  catch(e)
  {
    //console.log('Error Clearing Credit : '+e)
  }
}


CreateTokenTable()
{
  this.platform.ready().then(()=>{
 this.sqlite.create({
   name: 'data.db',
   location: 'default'
   })
   .then((db: SQLiteObject) => {

     db.executeSql('create table if not exists TokenHistory(Resource TEXT NOT NULL PRIMARY KEY,MeterNo Text,Currency Text,Guid Text,TokenMade Text)', [])
       .then(() => console.log('Token History Table Created'))
       this.InsertIntoWaterTokenHistory();
       this.InsertIntoElectricityTokenHistory();

   })
   .catch(e => console.log("Error CreateTokenTable"))
  })
}

InsertIntoWaterTokenHistory()
{
  this.platform.ready().then(()=>{
 this.sqlite.create({
   name: 'data.db',
   location: 'default'
   })
   .then((db: SQLiteObject) => {

     db.executeSql("insert into TokenHistory(Resource) values ('Water')", [])
       .then(() => console.log('Water inserted into Token History'))
   })
   .catch(e => console.log("Error CreateInsertIntoWaterTokenHistory"));
  })
}

InsertIntoElectricityTokenHistory()
{
  this.platform.ready().then(()=>{
 this.sqlite.create({
   name: 'data.db',
   location: 'default'
   })
   .then((db: SQLiteObject) => {

     db.executeSql("insert into TokenHistory(Resource) values ('Electricity')", [])
       .then(() => console.log('Electricity inserted into Token History'))
   })
   .catch(e => console.log("Error CreateInsertIntoElectricityTokenHistory"));
  })
}

ClearCredit:any;
LocalClearCredit:any;

async BasicShare()
{
  /*await Share.share({
    title: 'Share',
    text: 'Test',
    url: null,
  });*/
}

Validation()
{
  this.PersonalForm = this.formBuilder.group({
    MeterNum: ['',[Validators.required,Validators.minLength(11)] ],
    Pin: ['',[Validators.required,Validators.maxLength(4)] ],
    Cell: ['',[Validators.required,Validators.maxLength(10)]],
});
}

ContactsWhatsapp()
{
  console.log("Whatsapp Clicked");
  //this.router.navigateByUrl('/whatsapp-contact');
   this.socialSharing.canShareVia('whatsapp', 'Hi', null, null, null).then( () => {
 //console.log("Can share via whatssapp");
 this.socialSharing.shareViaWhatsApp('Hi', null, null).then( () => {
   //console.log("Whatsapp sent");
}).catch(e => console.log("Error sending whatsapp"+e));
}).catch(e => console.log("Cant send whatssapp "+e));
}

 Login()
 {
   console.log("Login Clicked");
   //MM Undo
   this.InsertRateCard();
   //this.router.navigateByUrl('/folder');
 }

 CheckIfIgniteMeter()
 {
   console.log("CheckIfIgniteMeter()");
   console.log("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo="+this.meternumber+"");
   try
   {
     
     this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo="+this.meternumber+"");
     this.ClearCredit.subscribe((data) => 
     {
       this.LocalClearCredit = Object.values(data);
       var stringifiedData = JSON.stringify(data);
       var parsedData = JSON.parse(stringifiedData);
       //this.localUser = data;
       //console.log('my data constructor: ', data);

       console.log(this.LocalClearCredit);
       console.log(stringifiedData);
       console.log(parsedData);
       console.log(parsedData.length);

       if(parsedData=="Fail")
       {
        this.presentNotIgniteMeter();
       }
       else
       {
        this.Login()
       }

     });
   }
   catch(e)
   {
     console.log('Error Clearing Credit : '+e)
   }
 }

 async presentNotIgniteMeter()
 {
   const alert = await this.alertController.create({
     header: 'Invalid Meter',
     subHeader: '',
     message: 'This is not an Ignite meter number, You cannot vend to this meter number.',
     buttons: [
       {
         text: 'Ok',
         role: 'Ok',
         handler: () => {
           console.log('Ok clicked');
           this.meternumber = "";
           this.pin="";
           this.cell="";
         }
       }
     ]
   });

   await alert.present();
 }

 CreateMessageTable()
 {
  //console.log("In Get Info");
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {

      db.executeSql("create table if not exists Message(id Text,Message Text)", [])
      .then((data:any) =>
      {
        //console.log('Message Table Created');

        db.executeSql("Delete from Message", [])
        .then((data:any) =>
        {
          db.executeSql("Insert into Message(id,Message) values('1','')", [])
          .then((data:any) =>
          {
            console.log("Message table sorted");
          })
            .catch(e => console.log(e));
        })
          .catch(e => console.log(e));
      })
        .catch(e => console.log(e));
    })
    .catch(e => console.log(e));
 }

 GetUserInfo()
 {
  //console.log("In Get Info");
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {

      db.executeSql("Select * from Users", [])
      .then((data:any) =>
      {
        console.log('Setting Record');
        console.log('data length : '+data.rows.length);
        console.log('Data item : '+data.rows.item(0).username);
        console.log('Data item : '+data.rows.item(0).Password);

        this.email = data.rows.item(0).username;
        this.password = data.rows.item(0).Password;
        console.log(data.rows.item(0));
    
      })
        .catch(e => console.log(e));
    })
    .catch(e => console.log(e));
 }

 GetTenantInfo()
 {
  //console.log("In GetTenant Info");
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {

      db.executeSql("Select * from TenantDetailsNew", [])
      .then((data:any) =>
      {
        console.log('Setting Record');
        console.log('data length : '+data.rows.length);
        console.log('Data item : '+data.rows.item(0).meterno);
        console.log('Data item : '+data.rows.item(0).cell);
      

        this.meternumber = data.rows.item(0).meterno;
        this.pin = data.rows.item(0).pin;
        this.cell = data.rows.item(0).cell;
        console.log(data.rows.item(0));
    
      })
        .catch(e => console.log(e));
    })
    .catch(e => console.log(e));
 }

 CreateUserTable()
 {
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {

      //db.executeSql('Drop Table Users', [])
        //.then(() => console.log('User table dropped'))
        //.catch(e => console.log(e));

      db.executeSql('create table if not exists Users(UserID TEXT,UserName Text,EstateID Text,UnitID Text)', [])
        .then(() => console.log('Table Created'))
        .catch(e => console.log(e));
  
  
    })
    .catch(e => console.log(e));
 }

 CreateRegionsTable()
 {
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {

      db.executeSql('create table if not exists Regions(id TEXT,Region Text)', [])
        .then(() => console.log('User Regions Table Created'))
        .catch(e => console.log(e));

        db.executeSql("delete from Regions", [])
        .then(() => console.log('Regions Records deleted SQL'))
        .catch(e => console.log(e));

    })
    .catch(e => console.log(e));
 }

 CreateUserRightsTable()
 {
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
    })
    .then((db: SQLiteObject) => {

      db.executeSql('create table if not exists UserRights(UserRight Text)', [])
        .then(() => console.log('User Rights Table Created'))
        .catch(e => console.log(e));

        db.executeSql("delete from UserRights", [])
        .then(() => console.log('UserRights Records deleted SQL'))
        .catch(e => console.log(e));

    })
    .catch(e => console.log(e));
 }

 CreateTenantLoginTable()
 {
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {

      db.executeSql('create table if not exists TenantDetailsNew(meterno TEXT,watermeterno,pin Text,cell Text)', [])
        .then(() => {
          console.log('TenantDetailsNew Table Created');
           this.GetTenantInfo();
        })
        .catch(e => console.log(e));
    })
    .catch(e => console.log(e));
 }

 InsertIntoUserTable(userID,userName,estateID,unitID)
 {
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {
  
      this.CreateUserTable();
  
      db.executeSql("delete from Users", [])
      .then(() => console.log('Records deleted SQL'))
      .catch(e => console.log(e));

      //console.log("insert into Users(UserID,UserName,EstateID,UnitID) values('"+userID+"','"+userName+"','"+estateID+"','"+unitID+"')");
      
      db.executeSql("insert into Users(UserID,UserName,EstateID,UnitID) values('"+userID+"','"+userName+"','"+estateID+"','"+unitID+"')", [])
        .then(() => console.log('Executed SQL'))
        .catch(e => console.log(e));
  
  
    })
    .catch(e => console.log(e));
 }

 InsertIntoTenantTable(meternumber,watermeterno,pin,cell)
 {
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {
  
      this.CreateUserTable();
  
      db.executeSql("delete from TenantDetailsNew", [])
      .then(() => console.log('TenantDetailsNew Records deleted SQL'))
      .catch(e => console.log(e));

      console.log("insert into TenantDetailsNew(meterno,watermeterno,pin,cell) values('"+meternumber+"','"+watermeterno+"','"+pin+"','"+cell+"')");
      
      db.executeSql("insert into TenantDetailsNew(meterno,watermeterno,pin,cell) values('"+meternumber+"','"+watermeterno+"','"+pin+"','"+cell+"')", [])
        .then(() => console.log('Executed SQL'))
        .catch(e => console.log(e));
    })
    .catch(e => console.log(e));
 }

 InsertIntoUserRightsTable(UserRights)
 {
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {
  
      this.CreateUserTable();

      db.executeSql("insert into UserRights(UserRight) values('"+UserRights+"')", [])
        .then(() => console.log('Executed SQL '+UserRights))
        .catch(e => console.log(e));
  
  
    })
    .catch(e => console.log(e));
 }

 GetUserRights(UserID:string)
 {
   console.log("Insert");
   try
   {
     this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/UserRights?UserID="+UserID+"");
     this.ClearCredit.subscribe((data) => 
     {
       this.LocalClearCredit = Object.values(data);
       var stringifiedData = JSON.stringify(data);
       var parsedData = JSON.parse(stringifiedData);
       //this.localUser = data;
       //console.log('my data constructor: ', data);

       //console.log(this.LocalClearCredit);
       //console.log(stringifiedData);
       //console.log(parsedData);
       //console.log(parsedData.length);
       for (var i of parsedData)
       {
         //qp.push(i.quantity_produced);
         //console.log(i);
         //console.log(i.userRight);
         this.InsertIntoUserRightsTable(i.userRight);
       }
       //console.log("Login");

     });
   }
   catch(e)
   {
     //console.log('Error Clearing Credit : '+e)
   }
 }

 InsertRateCard()
 {
   //console.log("Insert Tenant Called");
   console.log("http://services.webvend.co.za/MobileAppService/api/LoginWebvendTenant?MeterNumber="+this.meternumber+"&pin="+this.pin+"&cell="+this.cell+"");
   try
   {
     
     this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/LoginWebvendTenant?MeterNumber="+this.meternumber+"&pin="+this.pin+"&cell="+this.cell+"");
     this.ClearCredit.subscribe((data) => 
     {
       this.LocalClearCredit = Object.values(data);
       var stringifiedData = JSON.stringify(data);
       var parsedData = JSON.parse(stringifiedData);
       //this.localUser = data;
       //console.log('my data constructor: ', data);

       console.log(this.LocalClearCredit);
       console.log(stringifiedData);
       console.log(parsedData);
       console.log(parsedData.length);

       var count=0;
        
       for (var i of parsedData)
       {
         count=1;

         //qp.push(i.quantity_produced);
         console.log(i);
         console.log(i.unitMeterNumber);
         console.log(i.waterMeterNumber);
         console.log(i.perPassword);
         console.log(i.perPhone);
         this.watermeterno=i.waterMeterNumber;
         this.meternumber=i.unitMeterNumber;

       } 

       if(count==1)
       {
         console.log('Credit routed');
         this.router.navigateByUrl('/folder');
         //this.router.navigateByUrl('/folder');
         //this.InsertIntoTenantTable(this.meternumber,this.watermeterno,this.pin,this.cell)
       }
       else
       {
         this.presentLoginAlert();
       }
       console.log("Login");

     });
   }
   catch(e)
   {
     console.log('Error InsertRateCard : '+e)
   }
 }

 async presentLoginAlert()
 {
   const alert = await this.alertController.create({
     header: 'Invalid Credentials',
     subHeader: '',
     message: 'Invalid Credentials Supplied.',
     buttons: ['OK']
   });

   await alert.present();
 }

  ngOnInit() 
  {
  }

}

export interface Photo {
  filepath: string;
  webviewPath: string;
}
