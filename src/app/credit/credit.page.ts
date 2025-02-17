import { Component, OnInit,NgZone } from '@angular/core';
import { Platform } from '@ionic/angular';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
//import { SMS } from '@ionic-native/sms/ngx';
//import { SocialSharing } from '@ionic-native/social-sharing/ngx';
//import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { SQLite, SQLiteObject } from '@ionic-native/sqlite/ngx';
import { AlertController } from '@ionic/angular';
//import { Share } from '@capacitor/share';
import { InAppBrowser} from '@ionic-native/in-app-browser/ngx';
import * as sha512 from 'js-sha512';
import { v4 as uuidv4 } from 'uuid';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';

@Component({
  selector: 'app-credit',
  templateUrl: './credit.page.html',
  styleUrls: ['./credit.page.scss'],
})
export class CreditPage implements OnInit {
  MeterNum:any;
  SGC:any;
  KRN:any;
  TI:any;
  ClearCredit:any;
  LocalClearCredit:any;
  Token:any="";
  gotResponse:boolean=true;
  Message:any;
  CreditType:any
  CreditType1:any;
  CreditTypeCurrency:any;
  Currency:any;
  Currency1:number;
  Rate:number=1;
  Units:number;
  HasMeterRights:boolean=false;
  PermissionGroupID:any;
  Resource:any;
  userRole:any;
  TokenMade:boolean=true;
  TokenMessage:string;
  kwh:any;
  UserName:any;
  Password:any;
  //public PersonalForm: FormGroup;
  unitNumber:any;
  Estate:any;
  unitID:any;
  UserUnitID:any;
  EstateID:any;
  UserID:any;
  transactionID:string;
  test:any=true;
  TenantCell:any="";
  Guid:any;
  RegenerateToken:any;
  TokenFailed:boolean=true;
  ShowConfirm:boolean=false;
  new_sqlite = new SQLiteConnection(CapacitorSQLite);
  dbname = "ignitemobile";

  constructor(readonly ngZone: NgZone,public alertController: AlertController,private plt: Platform,private sqlite: SQLite,private router: Router,public httpClient: HttpClient,private theInAppBrowser: InAppBrowser)
  { 
    console.log("Credit Constructor");
    //this.plt.backButton.subscribeWithPriority(10, () => {
      //console.log('Handler was called!');
      //this.router.navigateByUrl('/folder');
    //});
    
    //this.Validation();
    this.GetResourceInfo();
    //this.GetUserInfo();
    //this.Currency="Rand";
    //this.CreditType1 = "Currency";
    //this.radioChecked("Currency");
    
  }

  GetTenantInfo()
  {
   //convert this method, Ok

   CapacitorSQLite.query({database: this.dbname, statement: "Select * from TenantDetailsNew", values: []})
   .then(res => {
    console.log('Tenant Data : ', res);

    this.TenantCell = res.values[1].cell;
    console.log('Teanant Info Elect : '+res.values[1].meterno)
    console.log('Teanant Info Water : '+res.values[1].watermeterno)
    console.log("this.Resource : "+this.Resource)

        if(this.Resource=="Electricity")
        {
          console.log('Resource is electricity')
          this.MeterNum = res.values[1].meterno;
        }
        else
        {
          console.log('Resource is water')
          if(res.values[1].watermeterno!="null")
          {
            this.MeterNum = res.values[1].watermeterno; //That's it, : 1 more let me show you
          }
        }
   }).catch(e => {
    console.log('Error getting tenant data : ', e);
   });


   /*
   this.sqlite.create({
     name: 'data.db',
     location: 'default'
   })
     .then((db: SQLiteObject) => {
 
       db.executeSql("Select * from TenantDetailsNew", [])
       .then((data:any) =>
       {
         //console.log('Setting Record');
         //console.log('data length : '+data.rows.length);
         //console.log('Data item : '+data.rows.item(0).meterno);
         //console.log('Data item : '+data.rows.item(0).cell);

        this.TenantCell = data.rows.item(0).cell;

        if(this.Resource=="Electricity")
        {
          this.MeterNum = data.rows.item(0).meterno;
        }
        else
        {
          this.MeterNum = data.rows.item(0).watermeterno;
        }
       })
         .catch(e => console.log(e));
     })
     .catch(e => console.log(e));*/
  }

  Enable()
  {
    this.test = false;
  }

  public openWithInAppBrowser(url : string)
  {
    //this is not workin, you can continue.ok
      this.Guid=uuidv4();
      console.log("Guid before Credit Currency : "+this.Guid);  

      this.plt.ready().then(()=>{
        console.log("Browser platform is ready")
      let target = "_blank";
      const browser =this.theInAppBrowser.create(url,target,'location=no,clearcache=yes,clearsessioncache=yes,hideurlbar=yes');
      browser.on('loadstop').subscribe((e) => { 
          console.log("load start Url : "+e.url);
          if (this.plt.is('ios'))
          {

            console.log("In App Browser platform is IOS");
            if (e.url.includes("http://czone.webvend.co.za/Ignite/ignitelogo.png"))
              {
                console.log('URL after : '+e.url);
                browser.close();
                this.TokenMade=false;
                this.CreditCurrency();
              }
              else if(e.url.includes("http://czone.webvend.co.za/Ignite/ignitelogoError.png"))
              {
                browser.close();
              }
          }
          console.log("load End Url : "+e.url);
        });
      })
  }

  PayFast()
  {
    //console.log("Pay Clicked");
    //this.router.navigateByUrl('/folder/'+SpecialID);
    //this.GetSpecials();
    this.openWithInAppBrowser("https://www.payfast.co.za/eng/process?merchant_id=18711449&merchant_key=m051ymrjsspkw&amount="+this.Currency1+"&item_name=Electricity&return_url=https://www.example.com/success&cancel_url=https://www.example.com/cancel&notify_url=https://www.example.com/notify")
    this.gotResponse=false;
  }

  Ozow()
  {
    console.log("New Ozow Clicked");
    let dateTime = new Date().toLocaleString();
    //console.log("UserID : "+this.UserID);
    //console.log("DateTime : "+dateTime.toString().replace(/\s+/g, ''));
    this.transactionID = "D"+dateTime.toString().replace(/\s+/g, '').replace(":","").replace(":","").replace("/","").replace("/","").replace(",","");
    console.log("TransactionID : "+this.transactionID);
    var OriginalHash = "ESA-IGN-001ZAZAR"+this.Currency1+this.transactionID+this.transactionID+this.MeterNum+"http://czone.webvend.co.za/Ignite/ignitelogoError.pnghttp://czone.webvend.co.za/Ignite/ignitelogo.pngfalseBovwWaF1K4By0HuISdjsnZgrkNv4Vrmv".toLowerCase( );
    var HashString = OriginalHash.toLowerCase();
    console.log("HashString"+HashString);
    var HashCheck=sha512.sha512(HashString);
    //console.log("HashCheck : "+HashCheck);

    //var url = "https://pay.ozow.com?SiteCode=GLO-EKH-001&CountryCode=ZA&CurrencyCode=ZAR&Amount="+this.Currency1+"&TransactionReference="+this.transactionID+"&BankReference="+this.transactionID+"&SuccessUrl=https://www.example.com/success&IsTest=false&HashCheck="+HashCheck+"";
    //VAR-VAR-017
    var url = "https://pay.ozow.com?SiteCode=ESA-IGN-001&CountryCode=ZA&CurrencyCode=ZAR&Amount="+this.Currency1+"&TransactionReference="+this.transactionID+"&BankReference="+this.transactionID+"&Customer="+this.MeterNum+"&CancelUrl=http://czone.webvend.co.za/Ignite/ignitelogoError.png&SuccessUrl=http://czone.webvend.co.za/Ignite/ignitelogo.png&IsTest=false&HashCheck="+HashCheck+"";

    console.log("Url : "+url);

    this.openWithInAppBrowser(url);
    this.gotResponse=false;
  }

  RegenToken()
  {
    console.log("Regen Token Clicked");
    //Add message
    this.CreditCurrency()
  }

  ReportIssue()
  {
    console.log("Token Length : "+this.Token.toString().length)
    if(this.Token.toString().length==25)
    {
      //a token was made
      this.presentTokenMadeConfirmation(this.MeterNum,this.Currency,new Date().toLocaleString(),this.transactionID)
    }
    else
    {
      console.log("Report Isssue");
      console.log("Meter number :"+this.MeterNum);
      console.log("Currency :"+this.Currency);
      console.log("Date Time Issue Reported :"+new Date().toLocaleString());
      console.log("TransactionID :"+this.transactionID);
      this.ReportIssueApi(this.MeterNum,this.Currency,new Date().toLocaleString(),this.transactionID,this.TenantCell);
    }
  }

  ReportIssueApi(MeterNumber,Currency,ErrorDate,TransactionID,TenantCell)
  {
    try
    {
      
      this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/IgniteReportTokenIssue?MeterNumber="+MeterNumber+"&Currency="+Currency+"&ErrorDate="+ErrorDate+"&TransactionID="+TransactionID+"&TenantCell="+TenantCell+"");
      this.ClearCredit.subscribe((data) => 
      {
        this.LocalClearCredit = Object.values(data);
        var stringifiedData = JSON.stringify(data);
        var parsedData = JSON.parse(stringifiedData);
 
        if(parsedData=="Success")
        {
          //this.GetMeterInfo(this.MeterNum)
          //this.CheckReff();
          this.presentTokenIssueReported();
        }
        else
        {
          //this.presentNotIgniteMeter();
        }
 
      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
    }
    //presentTokenIssueReported()
  }

  async BasicShare()
  {
  /*await Share.share({
    title: 'Credit Token',
    text: this.Message,
    url: null,
  });*/
  }
  
  /*async Share()
  {
    await Share.share({
      title: 'See cool stuff',
      text: 'Really awesome thing you need to see right meow',
      url: 'http://ionicframework.com/',
      dialogTitle: 'Share with buddies',
    });
  }*/

  GetResourceInfo()
  {
    console.log("In Get Resource Info before");
    this.plt.ready().then(()=>{
     console.log("In Get Resource Info");

     CapacitorSQLite.query({database: this.dbname, statement: "Select * from ResourceNew where id=1", values: []})
     .then(res => {
       console.log('Values for resources NEW are: ', res.values[1].Resource);

      this.Resource= res.values[1].Resource
      //I update resource to either "Electricity" or "Water" but
      console.log("Resource is: "+res.values[1].Resource);
      this.LastTokenSuccessfullInfo(res.values[1].Resource)
      this.GetTenantInfo();
     })
     .catch(e => {
       console.log("Error : ", e);
     })
    })
    console.log('here')
  }

  LastTokenSuccessfullInfo(Resource:string)
  {
    console.log("In LastTokenSuccessfullInfo before");
    this.plt.ready().then(()=>{
     console.log("In LastTokenSuccessfullInfo after");

      CapacitorSQLite.query({database: this.dbname, statement: "Select * from TokenHistory where Resource='"+Resource+"'", values: []})
      .then(res => {
        console.log('Data from Token History: ', res);

        if(res.values[1].TokenMade == "False")
          {
           console.log("TokenNotMade")
           this.Currency1 = res.values[1].Currency;
           this.Guid = res.values[1].Guid;
           this.TokenFailed = false;
           this.ShowConfirm = true;
           this.TokenMade = true;
          }// Done now? or should we chec first? 
      }).catch(e => {
        console.log('Erorr getting data from token history: ', e);
      });

      /*
     this.sqlite.create({
     name: 'data.db',
     location: 'default'
    })
     .then((db: SQLiteObject) => {
 
       db.executeSql("Select * from TokenHistory where Resource='"+Resource+"'", [])
       .then((data:any) =>
       {
         //console.log('Meter Resource');
         console.log('Message fromLastTokenSuccessfullInfo : '+data.rows.item(0).Resource); 
         console.log('Message fromLastTokenSuccessfullInfo 2 : '+JSON.stringify(data.rows.item(0)));
         if(data.rows.item(0).TokenMade == "False")
         {
          console.log("TokenNotMade")
          this.Currency1=data.rows.item(0).Currency;
          this.Guid=data.rows.item(0).Guid;
          this.TokenFailed=false;
          this.ShowConfirm=true;
          this.TokenMade=true;
         }
       })
         .catch(e => console.log("LastTokenSuccessfullInfo err1"));
     })
     .catch(e => console.log("LastTokenSuccessfullInfo err2"));*/
    })
  }

  GetUserInfoFake()
  {
    this.GetUserMeterDataFake(1);
  }

  GetUserInfo()
  {
   //console.log("In Get user Info");
   this.sqlite.create({
     name: 'data.db',
     location: 'default'
     })
     .then((db: SQLiteObject) => {
 
       db.executeSql("Select * from Users", [])
       .then((data:any) =>
       {
         //console.log('User Details');
         //console.log('Details id : '+data.rows.item(0).UserID); 
         //console.log('Details username : '+data.rows.item(0).UserName); 
         //console.log('Details UnitID : '+data.rows.item(0).UnitID); 
         //console.log('Details EstateID : '+data.rows.item(0).EstateID);

         this.UserID=data.rows.item(0).UserID;
         this.UserName=data.rows.item(0).UserName;
         this.UserUnitID=data.rows.item(0).UnitID;
         this.EstateID=data.rows.item(0).EstateID;
         this.userRole="Administrator";

         //this.GetUserMeterData(data.rows.item(0).UserID);
         //this.GetUserMeterDataFake(1);
       })
         .catch(e => console.log(e));
     })
     .catch(e => console.log(e));
  }

  GetUserMeterDataFake(UserID)
  {
    this.MeterNum="04111111110";
  }


  /*Validation()
  {
    this.PersonalForm = this.formBuilder.group({
      MeterNum: ['',[Validators.required,Validators.minLength(11)] ],
      //KRN: ['',[Validators.required,Validators.minLength(1)] ],
      //SGC: ['',[Validators.required,Validators.minLength(6)]],
      //TI: ['',[Validators.required,Validators.minLength(1)] ],
      Currency: ['',[Validators.required,Validators.min(5)]],
  });
  }*/

  Contacts()
  {
    //console.log("Contacts Clicked");
    this.router.navigateByUrl('/contact');
  }

  ngOnInit() {
    console.log('in Credit OnInit')
  }

  CheckReff()
  {
    console.log("in Check Reff");
    console.log("CheckReff : "+this.HasMeterRights);
    if(1==1)
    {
        console.log("Meter Number "+this.MeterNum.toString().substring(0,2));
        console.log("Resource "+this.Resource)
        if(this.MeterNum.toString().substring(0,2)=='04' && this.Resource=="Water"||this.MeterNum.toString().substring(0,2)=='07' && this.Resource=="Water"||this.MeterNum.toString().substring(0,2)=='14' && this.Resource=="Water"||this.MeterNum.toString().substring(0,2)=='82' && this.Resource=="Water")
        {
          this.presentWaterMeterAlert()
        }
        else if(this.MeterNum.toString().substring(0,2)=='41' && this.Resource=="Electricity"||this.MeterNum.toString().substring(0,2)=='19' && this.Resource=="Electricity")
        {
          this.presentElectricityAlert()
        }
        else
        {
          console.log("Has Meter Rights and is a valid resource");
          console.log("before ozow")
          this.Ozow();
        }
    }
    else
    {
      //console.log("No Meter Rights");
      this.presentMeterRightsAlert();
    }    
  }

  async presentMeterRightsAlert()
  {
    const alert = await this.alertController.create({
      header: 'Invalid User Rights',
      subHeader: '',
      message: 'You do not have any rights to this meter.',
      buttons: ['OK']
    });
 
    await alert.present();
  }

  async presentTokenIssueReported()
  {
    const alert = await this.alertController.create({
      header: 'Token Issue Reported',
      subHeader: '',
      message: 'The Issue has been reported for Meter '+this.MeterNum+' TransactionID '+this.transactionID+' , you will be contacted for further assistance',
      buttons: ['OK']
    });
 
    await alert.present();
  }

  async presentTokenMadeConfirmation(MeterNumber,Currency,ErrorDate,TransactionID)
  {
    const alert = await this.alertController.create({
      header: 'Are you sure you did not receive a token ?',
      subHeader: '',
      message: 'We can confirm a valid token is displayed on screen',
      buttons: [
        {
          text: 'Yes',
          role: 'yes',
          handler: () => {
            //console.log('yes clicked');
            //this.UpdateUsersUnitID();
            this.ReportIssueApi(MeterNumber,Currency,ErrorDate,TransactionID,this.TenantCell)
          }
        },
        {
          text: 'No',
          handler: () => {
            //console.log('No clicked');
          }
        }
      ]
    });
 
    await alert.present();
  }

  async presentAreYouSureFake()
  {
    const alert = await this.alertController.create({
      header: 'Validation',
      subHeader: '',
      message: 'Are you sure you are at unit 25a Zimbali Estate ?',
      buttons: [
        {
          text: 'Yes',
          role: 'yes',
          handler: () => {
            //console.log('yes clicked');
            //this.UpdateUsersUnitID();
          }
        },
        {
          text: 'No',
          handler: () => {
            //console.log('No clicked');
            this.MeterNum="";
          }
        }
      ]
    });
 
    await alert.present();
  }

  async presentAreYouSure()
  {
    const alert = await this.alertController.create({
      header: 'Validation',
      subHeader: '',
      message: 'Are you sure you are at '+this.unitNumber+' '+this.Estate+' ?',
      buttons: [
        {
          text: 'Yes',
          role: 'yes',
          handler: () => {
            //console.log('yes clicked');
            //this.UpdateUsersUnitID();
          }
        },
        {
          text: 'No',
          handler: () => {
            //console.log('No clicked');
            this.MeterNum="";
          }
        }
      ]
    });
 
    await alert.present();
  }

  async presentInvalidMeterNumber()
  {
    const alert = await this.alertController.create({
      header: 'Invalid Meter',
      subHeader: '',
      message: 'This is an invalid meter number, You cannot vend to this meter number.',
      buttons: [
        {
          text: 'Ok',
          role: 'Ok',
          handler: () => {
            //console.log('Ok clicked');
            this.MeterNum = "";
          }
        }
      ]
    });
 
    await alert.present();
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
            //console.log('Ok clicked');
            this.MeterNum = "";
          }
        }
      ]
    });
 
    await alert.present();
  }

  async presentNotEasyPayMeterNumber()
  {
    const alert = await this.alertController.create({
      header: 'Invalid Meter',
      subHeader: '',
      message: 'You cannot purchase credit on this meter.',
      buttons: [
        {
          text: 'Ok',
          role: 'Ok',
          handler: () => {
            //console.log('Ok clicked');
            this.MeterNum = "";
          }
        }
      ]
    });
 
    await alert.present();
  }

  doSomethingFake(MeterNumber)
  {
    if(MeterNumber.length==11)
    {
      this.GetMeterInfoFake(this.MeterNum);
    }
  }

  doSomething(MeterNumber)
  {
    //console.log(MeterNumber);
    //console.log("In do something");
    //console.log(MeterNumber.length);
    if(MeterNumber.length==11)
    {
      //console.log("in 11");
      //this.CheckMeterRights(); 
      
      //console.log("CheckIfIgniteMeter()");
      //console.log("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo="+this.MeterNum+"");
      try
      {
        
        this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo="+this.MeterNum+"");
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
   
          if(parsedData=="Success")
          {
            this.GetMeterInfo(this.MeterNum);
          }
          else
          {
            this.presentNotIgniteMeter();
          }
   
        });
      }
      catch(e)
      {
        //console.log('Error Clearing Credit : '+e)
      }

    }
    if(MeterNumber.length==2 && this.Resource=="Water")
    {
      if(MeterNumber.toString().substring(0,2)=='04'||MeterNumber.toString().substring(0,2)=='07'||MeterNumber.toString().substring(0,2)=='14'||MeterNumber.toString().substring(0,2)=='14')
      {
        this.presentWaterMeterAlert()
      }
    }
    if(MeterNumber.length==2 && this.Resource=="Electricity")
    {
      //console.log(MeterNumber.toString().substring(0,2)=='41');
      if(MeterNumber.toString().substring(0,2)=='41'||MeterNumber.toString().substring(0,2)=='19')
      {
        this.presentElectricityMeterAlert()
      }
    }
  }

  GetMeterInfoFake(MeterNum)
  {
    this.SGC = "008137";
    this.TI = "1";
    this.KRN = "1";
    this.unitNumber = "1";
    this.Estate = "1";
    this.unitID = "1";

    this.presentAreYouSureFake();
  }

  CheckIfIgniteMeter()
  {
    console.log("CheckIfIgniteMeter()");
    console.log("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo="+this.MeterNum+"");
    try
    {
      
      this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo="+this.MeterNum+"");
      this.ClearCredit.subscribe((data) => 
      {
        this.LocalClearCredit = Object.values(data);
        var stringifiedData = JSON.stringify(data);
        var parsedData = JSON.parse(stringifiedData);
        //this.localUser = data;
        //console.log('my data constructor: ', data);
 
        //console.log(this.LocalClearCredit);
        //console.log(stringifiedData);
        console.log(parsedData);
        console.log(parsedData.length);
 
        if(parsedData=="Success")
        {
          //this.GetMeterInfo(this.MeterNum)
          if(this.Currency1>=30)
          {
            this.CheckReff();
          }
          else
          {
            this.presentMinPurchase();
          }
        }
        else
        {
          this.presentNotIgniteMeter();
        }
 
      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
    }
  }

  GetMeterInfo(MeterNum)
  {
    try
    {
      console.log("GetMeterInfo");
      this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/MeterInfoWebVend?MeterNo="+MeterNum+"");
      this.ClearCredit.subscribe((data) => 
      {
        this.LocalClearCredit = Object.values(data);
        var stringifiedData = JSON.stringify(data);
        var parsedData = JSON.parse(stringifiedData);
        //this.localUser = data;
        //console.log('my data constructor: ', data);

        //console.log(this.LocalClearCredit);
        //console.log(stringifiedData);
        //console.log(parsedData.rows);

        //console.log("Meter Info");

        var count = 0;
        var UnitType = 0;

        var qp = []
        for (var i of parsedData)
        {
          count=1;

          //qp.push(i.quantity_produced);
          //console.log(i);
          //console.log(i.meterNumber);
          //console.log(i.sgc);
          //console.log(i.ti);
          //console.log(i.krn);
          //console.log(i.unitNumber);
          //console.log(i.name);
          //console.log(i.unitTypeID);

          this.SGC = i.sgc;
          this.TI = i.ti;
          this.KRN = i.krn;
          this.unitNumber = i.unitNumber;
          this.Estate = i.name;
          this.unitID = i.unitID;
          UnitType = i.unitTypeID;
        } 

        if(count==1)
        {

          if(UnitType==1)
          {
            this.test=false;
            this.presentAreYouSure();
          }
          else
          {
            this.test=true;
            this.presentNotEasyPayMeterNumber();
          }     
        }
        else
        {
          this.presentInvalidMeterNumber();
          this.test=true;
        }
      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
    }
  }

  InsertMessage()
  {
   this.sqlite.create({
     name: 'data.db',
     location: 'default'
   })
     .then((db: SQLiteObject) => {
 
       db.executeSql("update Message set Message = '"+this.Message+"' where id ='1'", [])
         .then(() => console.log('Message Saved'))
         .catch(e => console.log(e));
   
   
     })
     .catch(e => console.log(e));
  }

  CreditCurrencyFake()
  {
      this.ngZone.run(() => {
      this.TokenMade=false;
      // changes will be detected because we are in a zone.
      this.TokenMessage = "4581" + "-" + "5794" + "-" + "9746" + "-" + "9756" + "-" + "8456";
      //console.log("Token : "+this.Token);
      this.TokenMade = false;
      this.kwh = this.Currency1 + " kWh";
      this.Units = this.Currency1;
      this.gotResponse=false;
      this.Message = "Please enter token: "+this.TokenMessage+" into Meter: "+this.MeterNum+" to perform credit of R "+this.Currency1+""
      //console.log("Token : "+this.Message);
    });
  }

  CreditCurrency()
  {
    this.TokenMade=false;
    this.TokenMade=false;
    this.TokenMade=false;
    this.TokenMade=false;
    //console.log("Credit Currency Called");
    //console.log("this.Rate "+this.Rate); 
    this.Units =this.Currency1/1;
    //console.log("this.Units 2 "+this.Units); 
    //console.log("In CreditCurrency "+this.Units.toString());
    //console.log("http://services.webvend.co.za/MobileAppService/api/CreditUnitsIgnite?MeterNumber="+this.MeterNum+"&currency="+this.Currency1+"");
    try
    {
      
      this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/CreditUnitsIgniteNew?MeterNumber="+this.MeterNum+"&currency="+this.Currency1+"&Guid="+this.Guid+"");
      this.ClearCredit.subscribe((data) => 
      {
        this.gotResponse=false;
        this.TokenMade=false;

        this.LocalClearCredit = Object.values(data);
        var stringifiedData = JSON.stringify(data);
        var parsedData = JSON.parse(stringifiedData);
        //this.localUser = data;
        console.log('my data constructor: ', data);

        console.log(this.LocalClearCredit);
        console.log(stringifiedData);
        console.log(parsedData);

        console.log("Length :"+stringifiedData.length);
        this.ngZone.run(() => {

            if(data=="Error")
            {
              //Here
              console.log("Error occured insert into Error table");
              this.presentTokenError();
              this.FailedToken(this.MeterNum,this.Currency1,this.Guid);
              this.TokenFailed=false;
              this.ShowConfirm=true;
              this.TokenMade=true;
            }
            else
            {
              console.log("Getting into else");
              this.TokenMadeApi();
              this.ShowConfirm=false;
              this.TokenFailed=true;
              this.gotResponse=false;
              this.TokenMade=false;
              console.log("TokenMade false")
              this.TokenMade=false;
              // changes will be detected because we are in a zone.
              this.Token = stringifiedData.substring(0,26).replace('"',''); //+ "-" +stringifiedData.substring(5,9) + "-" + stringifiedData.substring(9,13) + "-" + stringifiedData.substring(13,17) + "-" +stringifiedData.substring(17,21);
              this.TokenMade = false;
              //console.log("got response");
              this.TokenMessage = stringifiedData.toString().replace('"','')
              //this.kwh = this.Units.toFixed(2).toString()+" kWh.";
              //this.Units = Number(this.Units.toFixed(2).toString());
              this.gotResponse=false;
              this.Message = this.TokenMessage;
              //console.log("Token Message : "+this.TokenMessage);
              //console.log("Token : "+this.Message);
            }
        });

        //this.InsertMessage();

      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
      console.log("Error occured insert into Error table");
      this.presentTokenError();
      this.FailedToken(this.MeterNum,this.Currency1,this.Guid);
      this.TokenFailed=false;
      this.ShowConfirm=true;
      this.TokenMade=true;
    }
  }

  TokenMadeApi()
  {
    //MM here
    this.plt.ready().then(()=>{

      CapacitorSQLite.execute({database: this.dbname, statements: "update TokenHistory set TokenMade='True' where Resource='"+this.Resource+"'"})
      .then(res => {
        console.log('Resource updated successfully');
      })
      .catch(e => {
        console.log("Error : ", e);
      })

    /*this.sqlite.create({
     name: 'data.db',
     location: 'default'
     })
     .then((db: SQLiteObject) => {
 
       db.executeSql("update TokenHistory set TokenMade='True' where Resource='"+this.Resource+"'", [])
         .then(() => console.log('Token History Table Created'))
     })
     .catch(e => console.log("Error CreateTokenTable"));*/
    })
  }

  FailedToken(MeterNo:string,Currency:any,Guid:string)
  {
    //MM here
    this.plt.ready().then(()=>{
    console.log("update TokenHistory set MeterNo='"+MeterNo+"',Currency='"+Currency+"',Guid='"+Guid+"',TokenMade='False' where Resource='"+this.Resource+"'");

    CapacitorSQLite.execute({database: this.dbname, statements: "update TokenHistory set MeterNo='"+MeterNo+"',Currency='"+Currency+"',Guid='"+Guid+"',TokenMade='False' where Resource='"+this.Resource+"'"})
      .then(res => {
        console.log('Resource updated successfully');
      })
      .catch(e => {
        console.log("Error : ", e);
      })
    /*this.sqlite.create({
     name: 'data.db',
     location: 'default'
     })
     .then((db: SQLiteObject) => {
 
       db.executeSql("update TokenHistory set MeterNo='"+MeterNo+"',Currency='"+Currency+"',Guid='"+Guid+"',TokenMade='False' where Resource='"+this.Resource+"'", [])
         .then(() => console.log('Token History Table Created'))
     })
     .catch(e => console.log("Error CreateTokenTable"));*/
    })
  }

  async presentMinPurchase()
  {
    const alert = await this.alertController.create({
      header: 'Minimum Purchase is R30',
      subHeader: '',
      message: 'Please purchase for R30 or more.',
      buttons: ['OK']
    });
 
    await alert.present();
  }
  
  async presentWaterMeterAlert()
  {
    const alert = await this.alertController.create({
      header: 'Invalid Resource',
      subHeader: '',
      message: 'The selected resource is Water, This is a electricity meter number. Please change resource to Electricity before you continue.',
      buttons: ['OK']
    });
 
    await alert.present();
  }

  async presentElectricityMeterAlert()
  {
    const alert = await this.alertController.create({
      header: 'Invalid Resource',
      subHeader: '',
      message: 'The selected resource is Electricty, This is a water meter number. Please change resource to Water before you continue.',
      buttons: ['OK']
    });
 
    await alert.present();
  }

  async presentElectricityAlert()
  {
    const alert = await this.alertController.create({
      header: 'Invalid Resource',
      subHeader: '',
      message: 'This is not a valid Electricity Meter, Please change resource type to Water before you continue.',
      buttons: ['OK']
    });
 
    await alert.present();
  }

  async presentWaterAlert()
  {
    const alert = await this.alertController.create({
      header: 'Invalid Resource',
      subHeader: '',
      message: 'This is not a valid Water Meter, Please change resource type to Electricity before you continue.',
      buttons: ['OK']
    });
 
    await alert.present();
  }

  async presentTokenError()
  {
    const alert = await this.alertController.create({
      header: 'Error Generating Token',
      subHeader: '',
      message: 'Please click regenerate token.',
      buttons: ['OK']
    });
    await alert.present();
  }

}
