import { Component, OnInit,NgZone } from '@angular/core';
import { Platform, NavController  } from '@ionic/angular';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { SMS } from '@ionic-native/sms/ngx';
import { SocialSharing } from '@ionic-native/social-sharing/ngx';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { SQLite, SQLiteObject } from '@ionic-native/sqlite/ngx';
import { AlertController } from '@ionic/angular';
//import { Share } from '@capacitor/share';
import { InAppBrowser , InAppBrowserOptions } from '@ionic-native/in-app-browser/ngx';
import * as sha512 from 'js-sha512';
import { v4 as uuidv4 } from 'uuid';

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
  CreditType:any;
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
  public PersonalForm: FormGroup;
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

  constructor(readonly ngZone: NgZone,public alertController: AlertController,private plt: Platform,private sqlite: SQLite,public formBuilder: FormBuilder,private router: Router,public httpClient: HttpClient,private sms: SMS,private socialSharing: SocialSharing,private theInAppBrowser: InAppBrowser)
  { 
    this.plt.backButton.subscribeWithPriority(10, () => {
      //console.log('Handler was called!');
      this.router.navigateByUrl('/folder');
    });
    
    this.Validation();
    this.GetResourceInfo();
    //this.GetUserInfo();
    this.Currency="Rand";
    this.CreditType1 = "Currency";
    this.radioChecked("Currency");
    this.GetTenantInfo();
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
     .catch(e => console.log(e));
  }

  Enable()
  {
    this.test = false;
  }

  public openWithInAppBrowser(url : string)
  {
      this.Guid=uuidv4();
      console.log("Guid before Credit Currency : "+this.Guid);  

      let target = "_self";
      const browser =this.theInAppBrowser.create(url,target, 'location=no,clearcache=yes,clearsessioncache=yes,hideurlbar=yes');
      browser.on('loadstart').subscribe((e) => { 
          console.log("load start Url : "+e.url);
          if (e.url.includes("https://www.google.com/"))
          {
            console.log('URL after : '+e.url);
            browser.close();
            this.TokenMade=false;
            this.CreditCurrency();
          }
          else if(e.url.includes("https://www.speedtest.net"))
          {
            browser.close();
          }
          console.log("load End Url : "+e.url);
        });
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
    //console.log("TransactionID : "+this.transactionID);
    var OriginalHash = "ESA-IGN-001ZAZAR"+this.Currency1+this.transactionID+this.transactionID+this.MeterNum+"https://www.speedtest.nethttps://www.google.comfalseBovwWaF1K4By0HuISdjsnZgrkNv4Vrmv".toLowerCase( );
    var HashString = OriginalHash.toLowerCase();
    //console.log("HashString"+HashString);
    var HashCheck=sha512.sha512(HashString);
    //console.log("HashCheck : "+HashCheck);

    //var url = "https://pay.ozow.com?SiteCode=GLO-EKH-001&CountryCode=ZA&CurrencyCode=ZAR&Amount="+this.Currency1+"&TransactionReference="+this.transactionID+"&BankReference="+this.transactionID+"&SuccessUrl=https://www.example.com/success&IsTest=false&HashCheck="+HashCheck+"";
    //VAR-VAR-017
    var url = "https://pay.ozow.com?SiteCode=ESA-IGN-001&CountryCode=ZA&CurrencyCode=ZAR&Amount="+this.Currency1+"&TransactionReference="+this.transactionID+"&BankReference="+this.transactionID+"&Customer="+this.MeterNum+"&CancelUrl=https://www.speedtest.net&SuccessUrl=https://www.google.com&IsTest=false&HashCheck="+HashCheck+"";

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
     console.log("In Get Info");
     this.sqlite.create({
     name: 'data.db',
     location: 'default'
    })
     .then((db: SQLiteObject) => {
 
       db.executeSql("Select * from Resource", [])
       .then((data:any) =>
       {
         //console.log('Meter Resource');
         //console.log('Message : '+data.rows.item(0).Resource); 
         this.Resource= data.rows.item(0).Resource
         this.LastTokenSuccessfullInfo(data.rows.item(0).Resource)
       })
         .catch(e => console.log(e));
     })
     .catch(e => console.log(e));
  }

  LastTokenSuccessfullInfo(Resource:string)
  {
     console.log("In LastTokenSuccessfullInfo");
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
     .catch(e => console.log("LastTokenSuccessfullInfo err2"));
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

  InsertTransactionData(UserID,AppTransactionID,BankTransactionID,Bank,Amount,OzowResponse,kwh,MeterNo,Resource)
  {
    try
    {
      //console.log("GetMeterInfo");
      this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/EstateMobileAppVendingInsertTransactions?UserID="+UserID+"&AppTransactionID="+AppTransactionID+"&BankTransactionID="+BankTransactionID+"&Bank="+Bank+"&Amount="+Amount+"&OzowResponse="+OzowResponse+"&kwh=2.00&MeterNo=04111111110&ResourceType=Electricity");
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
          this.MeterNum=i.unitMeterNumber;

        } 
      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
    }
  }

  GetUserMeterData(UserID)
  {
    try
    {
      //console.log("GetMeterInfo");
      this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/GetEstateUsersMeter?UserID="+UserID+"");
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
          this.MeterNum=i.unitMeterNumber;

        } 
      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
    }
  }

  Validation()
  {
    this.PersonalForm = this.formBuilder.group({
      MeterNum: ['',[Validators.required,Validators.minLength(11)] ],
      //KRN: ['',[Validators.required,Validators.minLength(1)] ],
      //SGC: ['',[Validators.required,Validators.minLength(6)]],
      //TI: ['',[Validators.required,Validators.minLength(1)] ],
      Currency: ['',[Validators.required,Validators.min(5)]],
  });
  }

  Contacts()
  {
    //console.log("Contacts Clicked");
    this.router.navigateByUrl('/contact');
  }

  ContactsWhatsapp()
  {
    //console.log("Whatsapp Clicked");
    //this.router.navigateByUrl('/whatsapp-contact');
     this.socialSharing.canShareVia('whatsapp', 'Hi', null, null, null).then( () => {
   //console.log("Can share via whatssapp");
   this.socialSharing.shareViaWhatsApp('Hi', null, null).then( () => {
     //console.log("Whatsapp sent");
  }).catch(e => console.log("Error sending whatsapp"+e));
}).catch(e => console.log("Cant send whatssapp "+e));
  }
    //this.socialSharing.shareViaWhatsApp(this.Message, null, null).then( () => {
    //console.log("Whatsapp sent");
  //}).catch(e => console.log("Error sending whatsapp"+e));
  //}

  ContactEmail()
  {
    this.socialSharing.shareViaEmail(this.Message, 'Ignite Mobile App Test', ['email@address.com'])
  }

  radioChecked(CreditType)
  {
    //console.log(CreditType)
    //this.CreditType = CreditType;
    //console.log(this.CreditType);
    if(CreditType=="Units")
    {
      //console.log("Units Clicked");
      this.CreditType=false;
      this.CreditTypeCurrency=true;
    }

    if(CreditType=="Currency")
    {
      //console.log("Currency Clicked");
      this.CreditType=true;
      this.CreditTypeCurrency=false;
    }
  }

  CurrencyChecked(Currency)
  {
    //console.log("Currency : "+Currency);
  }

  CheckMeterRights() 
  {
    try
    {
      //console.log("In check meter rights");
      this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/MeterRights?MeterNum="+this.MeterNum+"&PermissionGroupID="+this.PermissionGroupID+"");
      this.ClearCredit.subscribe((data) => 
      {
        this.LocalClearCredit = Object.values(data);
        var stringifiedData = JSON.stringify(data);
        var parsedData = JSON.parse(stringifiedData);
        //this.localUser = data;
        //console.log('my data constructor: ', data);

        console.log("Meter Info");

        //console.log(this.LocalClearCredit);
        //console.log(stringifiedData);
        //console.log(parsedData);
        if(parsedData=="Has Meter Rights" || this.userRole=="Administrator")
        {
          this.HasMeterRights=true;
          //console.log("Has Meter Rights");
          //this.GetMeterInfo(this.MeterNum);
          this.GetMeterInfoFake(this.MeterNum);
        }
        else
        {
          //console.log("Has No Meter Rights");
          this.presentMeterRightsAlert();
          this.HasMeterRights=false;
          //this.SGC = "";
          //this.TI = "";
          //this.KRN = "";
        }
  
      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
    }
  }

  ngOnInit() {
  }

  CheckReffFake()
  {
    this.Ozow();
  }

  CheckReff()
  {
    //console.log("in Check Reff");
    //console.log("CheckReff : "+this.HasMeterRights);
    if(1==1)
    {
      //
        //console.log("Meter Number "+this.MeterNum.toString().substring(0,2));
        //console.log("Resource "+this.Resource)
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
          //console.log("Has Meter Rights and is a valid resource");
          if(this.CreditTypeCurrency==false)
          {
            //this.CreditCurrency();

            //CHANGE MADE HERE
            //this.PayFast();
            //this.TokenMade=false;
            //this.gotResponse=false;

            this.Ozow();
          }
          else
          {
            this.CreditUnits();
          }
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

  UpdateUsersUnitID()
  {
    try
    {
      //console.log("UpdateUsersUnitID");
      //console.log("http://192.168.100.84/TidService3/api/UpdateUsersUnitID?UserID="+this.UserID+"&UnitID="+this.unitID+"");
      this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/UpdateUsersUnitID?UserID="+this.UserID+"&UnitID="+this.unitID+"");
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
      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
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

  CheckIfIgniteMeter2()
  {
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
          //this.GetMeterInfo(this.MeterNum)
          this.CheckReff();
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

  CheckIfIgniteMeter()
  {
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
          //this.GetMeterInfo(this.MeterNum)
          this.CheckReff();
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
    this.sqlite.create({
     name: 'data.db',
     location: 'default'
     })
     .then((db: SQLiteObject) => {
 
       db.executeSql("update TokenHistory set TokenMade='True' where Resource='"+this.Resource+"'", [])
         .then(() => console.log('Token History Table Created'))
     })
     .catch(e => console.log("Error CreateTokenTable"));
  }

  FailedToken(MeterNo:string,Currency:any,Guid:string)
  {
    console.log("update TokenHistory set MeterNo='"+MeterNo+"',Currency='"+Currency+"',Guid='"+Guid+"',TokenMade='False' where Resource='"+this.Resource+"'");
    this.sqlite.create({
     name: 'data.db',
     location: 'default'
     })
     .then((db: SQLiteObject) => {
 
       db.executeSql("update TokenHistory set MeterNo='"+MeterNo+"',Currency='"+Currency+"',Guid='"+Guid+"',TokenMade='False' where Resource='"+this.Resource+"'", [])
         .then(() => console.log('Token History Table Created'))
     })
     .catch(e => console.log("Error CreateTokenTable"));
  }

  CreditUnits()
  {
    //console.log("In CreditUnits");
    //console.log("this.Units 2 "+this.Units.toString().replace(',','.')); 
    //console.log("In Credit Units 2 "+this.Units);
    try
    {
      this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/CreditUnits?NoTokens=1&MeterNo="+this.MeterNum+"&SGC="+this.SGC+"&KRN="+this.KRN+"&TI="+this.TI+"&Units="+this.Units.toString()+"&Resource="+this.Resource+"&UserName="+this.UserName+"&Password="+this.Password+"");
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

        //console.log("Length :"+stringifiedData.length);

        this.Token = stringifiedData.substring(0,5) + "-" +stringifiedData.substring(5,9) + "-" + stringifiedData.substring(9,13) + "-" + stringifiedData.substring(13,17) + "-" +stringifiedData.substring(17,21);

        //console.log("got response");
        this.gotResponse=false;
        this.TokenMade = false;
        this.TokenMessage = this.Token.toString().replace('"','');
        this.kwh = this.Units.toFixed(2).toString()+" kWh.";
        this.Units = Number(this.Units.toFixed(2).toString());
        this.Message = "Please enter token: "+this.Token+" into Meter: "+this.MeterNum+" to perform credit of "+this.Units.toString()+" kWh."
        //console.log("Token : "+this.Message);
        this.InsertMessage();

      });
    }
    catch(e)
    {
      //console.log('Error Clearing Credit : '+e)
    }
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
