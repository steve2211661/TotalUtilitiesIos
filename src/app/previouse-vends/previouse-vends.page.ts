import { Component,OnInit,NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SQLite, SQLiteObject } from '@ionic-native/sqlite/ngx';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-previouse-vends',
  templateUrl: './previouse-vends.page.html',
  styleUrls: ['./previouse-vends.page.scss'],
})
export class PreviouseVendsPage implements OnInit {
  SpecialsList:any[]=[];
  Specials:any;
  LocalSpecials:any;
  response:any;
  MeterNum:any;
  Resource:any;
  constructor(readonly ngZone: NgZone,public httpClient: HttpClient,private sqlite: SQLite)
  { 
    
    this.GetResourceInfo();
  }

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
         console.log('Meter Resource');
         console.log('Message : '+data.rows.item(0).Resource); 
         this.Resource= data.rows.item(0).Resource
         this.GetTenantInfo();
       })
         .catch(e => console.log(e));
     })
     .catch(e => console.log(e));
  }

  ngOnInit() {
  }

  GetTenantInfo()
  {
   console.log("In GetTenant Info");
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
         
        if(this.Resource=="Electricity")
        {
          this.MeterNum = data.rows.item(0).meterno;
          this.doSomething(data.rows.item(0).meterno);
        }
        else
        {
          this.MeterNum = data.rows.item(0).watermeterno;
          this.doSomething(data.rows.item(0).watermeterno);
        }
       })
         .catch(e => console.log(e));
     })
     .catch(e => console.log(e));
  }

 doSomething(MeterNum)
 {
  if(MeterNum.length==11)
  {
    //this.GetMeterInfoFake(this.MeterNum);
    console.log("In 11");
    this.GetPreviouseVends(MeterNum);
  }
 }

 GetPreviouseVends(MeterNumber)
 {
   try
   {
    this.ngZone.run(() => {
      console.log("In get previouse vends");

     this.Specials = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/WebvendGetPreviouseVends?MeterNo="+MeterNumber+"");
     this.Specials.subscribe((data) => 
     {
       this.LocalSpecials= Object.values(data);
       var stringifiedData = JSON.stringify(data);
       var parsedData = JSON.parse(stringifiedData);

       this.SpecialsList = JSON.parse(JSON.stringify(data));

       console.log(stringifiedData);
       console.log(parsedData);

       this.response = stringifiedData;
       console.log("got response");
       console.log(this.response);
       for (var i of parsedData)
       {
         //qp.push(i.quantity_produced);
         console.log("Previouse Vends")
         console.log("meterNumber : "+i.meterNumber);
         console.log("creditToken : "+i.creditToken);
         console.log("sgc : "+i.sgc);
         console.log("krn : "+i.krn);
         console.log("ti : "+i.ti);
         console.log("units : "+i.units);
         console.log("responseDateTime : "+i.responseDateTime);
       }
     });
    });
   }
   catch(e)
   {
     console.log('Error Clearing Credit : '+e)
   }
 }

}
