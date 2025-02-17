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
  //meternumber:any='04333333336';
  //pin:any='1234';
  //cell:any='0831111111';
  meternumber:any;
  pin:any;
  cell:any;
  watermeterno:any;
  LocalAppVersion:any;
  MinAppVersion:any;
  new_sqlite = new SQLiteConnection(CapacitorSQLite);
  dbname = "ignitemobile";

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

  //console.log("WTFs")
  
    console.log(this.new_sqlite);

    this.initializeDatabase();

   //this.CreateResourceTable();

  //this.CreateTenantLoginTable();
  //this.Validation();
  //this.CreateTokenTable();
  //this.GetTenantInfo();

  //this.CreateUserTable();
  //this.GetUserInfo();

  //this.CreateUserRightsTable();
  //this.CreateMessageTable();
  //this.CreateRegionsTable();
  this.CheckMobileAppVersion();
 })
}

async initializeDatabase() {
  await this.new_sqlite.createConnection(this.dbname, false, 'no-encryption', 1, false).then(async (r) => {
    r.open();
        
     r.execute('create table if not exists ResourceNew(id TEXT Primary Key,Resource Text)')
    .then(res => {
      console.log('Table ResourceNew created... OK');
    }).catch(err => {
      console.log('Error: ', err);
    });

     r.execute("Insert into ResourceNew(id,Resource) values('1','None')")
    .then(res => {
      console.log('Inserted into ResourceNew');
    }).catch(err => {
      console.log('Error: ', err);
    });


    //await r.execute("Insert into Resource(id,Resource) values('1','None')");
    //console.log('resource created');

    await r.execute("create table if not exists TokenHistory(Resource TEXT NOT NULL PRIMARY KEY,MeterNo Text,Currency Text,Guid Text,TokenMade Text)");
    console.log('Token History created');

    await r.execute('create table if not exists TenantDetailsNew(id TEXT NOT NULL PRIMARY KEY,meterno TEXT,watermeterno,pin Text,cell Text)');
    console.log('TenantDetailsNew New created with Primary Key');

    //await r.execute('insert into TenantDetailsNew(id) values(1)');
    //console.log('TenantDetailsNew New created');

    CapacitorSQLite.query({database: this.dbname, statement: "Select * from TenantDetailsNew where ID=1", values: []})
    .then(res => {
     console.log('Tenant Data : ', res);
     this.meternumber = res.values[1].meterno;
     this.pin = res.values[1].pin;
     this.cell = res.values[1].cell;

    }).catch(e => {
     console.log('Error getting tenant data : ', e);
    });


    

    this.InsertIntoWaterTokenHistory();
    this.InsertIntoElectricityTokenHistory(); // Please navigate to that method..
  }).catch(e => {
    console.log('Error creating connection', e.toString());
  });
  console.log('db created...');
}



CreateResourceTable()
{
 console.log("In create resource table")
 this.platform.ready().then(()=>{
 this.sqlite.create({
   name: 'data.db',
   location: 'default'
 }).then((db: SQLiteObject) => {

     //this.platform.ready().then(()=>{
     //db.executeSql('create table if not exists Resource(id TEXT,Resource Text)', [])
       //.then(() => console.log('Resource Table Created'))
       //.catch(e => console.log("Error creating resource table : "+e));
     //})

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
        console.log("MinAppVersion : "+i.minIosVersion);
        console.log("Version :"+version);
        if(version<i.minIosVersion)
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


/*CreateTokenTable()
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
}*/

InsertIntoWaterTokenHistory()
{
  this.platform.ready().then(()=>{

    CapacitorSQLite.execute({database: this.dbname, statements: "insert into TokenHistory(Resource) values ('Water')"})
       .then(() => console.log('Water inserted into Token History'))
       .catch(error => {
        console.log("Error is : water", error);
       });
  })
}

InsertIntoElectricityTokenHistory()
{
  this.platform.ready().then(()=>{
    console.log("Inside insert function...");
    CapacitorSQLite.execute({database: this.dbname, statements: "insert into TokenHistory(Resource) values ('Electricity')"})
       .then(() => console.log('Water inserted into Token History'))
       .catch(error => {
        console.log("Error is : Electricity", error);
       });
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

 GetTenantInfo()
 {
  console.log("In GetTenant Info 1");
  this.platform.ready().then(()=>{
  CapacitorSQLite.query({database: this.dbname, statement: "Select * from TenantDetailsNew", values: []})
  .then(res => {
   console.log('Tenant Data 1 : ', res.values[1]);
   this.meternumber = res.values[1].meterno;
   this.pin = res.values[1].pin;
   this.cell = res.values[1].cell;


  }).catch(e => {
   console.log('Error getting tenant data : ', e);
  });
})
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
  //convert this method,here, ok 

  CapacitorSQLite.execute({database: this.dbname, statements: 'create table if not exists TenantDetailsNew(meterno TEXT,watermeterno,pin Text,cell Text)'})
   .then(r => {
     console.log('Tenant Detials tbale created');
   }).catch(e => {
     console.log('Error creating tenant detials table. ');
   })

  /* DOne? yes, ok, 
  this.sqlite.create({
    name: 'data.db',
    location: 'default'
  })
    .then((db: SQLiteObject) => {

      db.executeSql('create table if not exists TenantDetailsNew(meterno TEXT,watermeterno,pin Text,cell Text)', [])
        .then(() => {
          console.log('TenantDetailsNew Table Created');
           //this.GetTenantInfo(); // this one is not needed? yes
        })
        .catch(e => console.log(e));
    })
    .catch(e => console.log(e));*/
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
  console.log('Inserting into tenant table')
  //not called correctly i assume, Not sure, about it, let's debug it then,
  /*CapacitorSQLite.execute({database: this.dbname, statements: "delete from TenantDetailsNew"})
  .then (res => {
    console.log('Data delete from Tenant Details table '+res);
  })
  .catch(e => {
    console.log('Error deleting data: ', e);
  });*/
  CapacitorSQLite.execute({database: this.dbname, statements: "insert into TenantDetailsNew(id,meterno,watermeterno,pin,cell) values(1,'"+meternumber+"','"+watermeterno+"','"+pin+"','"+cell+"')"})
  .then(res => {
    console.log('Tenant Data INSERTED...');
  }).catch(e => {
    console.log("Error inserting data to tenatn table: ", e);
  })

  console.log('Update query: ', "update TenantDetailsNew set meterno='"+meternumber+"',watermeterno='"+watermeterno+"',pin='"+pin+"',cell='"+cell+"' where id=1");
  CapacitorSQLite.execute({database: this.dbname, statements: "update TenantDetailsNew set meterno='"+meternumber+"',watermeterno='"+watermeterno+"',pin='"+pin+"',cell='"+cell+"' where id=1"})
  .then(res => {
    console.log('Tenant Data UPDATED...');
  }).catch(e => {
    console.log("Error updating data to tenatn table: ", e);
  })

  /*console.log('Insert query: ', "insert into TenantDetailsNew(meterno,watermeterno,pin,cell) values('"+meternumber+"','"+watermeterno+"','"+pin+"','"+cell+"')");
  CapacitorSQLite.execute({database: this.dbname, statements: "insert into TenantDetailsNew(meterno,watermeterno,pin,cell) values('"+meternumber+"','"+watermeterno+"','"+pin+"','"+cell+"')"})
  .then(res => {
    console.log('Tenant Data inserted...');
  }).catch(e => {
    console.log("Error inserting data to tenatn table: ", e);
  })*/

  //udate TenantDetailsNew set meterno='"+meternumber+"',watermeterno='"+watermeterno+"',pin='"+pin+"',cell='"+cell+"'
  
  return;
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

       console.log("1 "+this.LocalClearCredit);
       console.log("2 "+stringifiedData);
       console.log("3 "+parsedData);
       console.log("4 "+parsedData.length);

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
         console.log('InsertIntoTenantTable')
         this.InsertIntoTenantTable(i.unitMeterNumber,this.watermeterno,this.pin,this.cell)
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
