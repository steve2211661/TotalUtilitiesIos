import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { SQLite, SQLiteObject } from '@ionic-native/sqlite/ngx';

@Component({
  selector: 'app-select-region',
  templateUrl: './select-region.page.html',
  styleUrls: ['./select-region.page.scss'],
})
export class SelectRegionPage implements OnInit {
  ClearCredit:any;
  LocalClearCredit:any;
  Regions:any;
  contacts=[];
  filterTerm: string;
  constructor(public alertController: AlertController,public httpClient: HttpClient,private router: Router,private sqlite: SQLite) 
  {
    this.GetRegions();
  }

  ngOnInit() {
  }

  ContactClicked(contact)
  {
    console.log("Region Clicked : "+contact);
    this.CreateUserTable(contact)
  }


  CreateUserTable(SelectedRegion:any)
  {
   this.sqlite.create({
     name: 'data.db',
     location: 'default'
   })
     .then((db: SQLiteObject) => {
 
       db.executeSql("Update Users set SelectedRegion ='"+SelectedRegion+"' ", [])
         .then(() => 
         this.router.navigateByUrl('upload-meter-region'))
         
         .catch(e => console.log(e));
     })
     .catch(e => console.log(e));
  }

  GetRegions()
  {
    console.log("Insert");
    try
    {
      this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/Regions?id=1");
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

        this.Regions=parsedData;
        //for (var i of parsedData)
        //{
          //qp.push(i.quantity_produced);
          //console.log(i);
          //console.log(i.userRight);
          //this.InsertIntoRegionsTable(i.id,i.Region);
        //}
        console.log("Login");
 
      });
    }
    catch(e)
    {
      console.log('Error Clearing Credit : '+e)
    }
  }

  InsertIntoRegionsTable(id:any,Region:any)
  {
    this.sqlite.create({
      name: 'data.db',
      location: 'default'
    })
      .then((db: SQLiteObject) => {
    
        db.executeSql("insert into Regions(id,Region) values('"+id+"','"+Region+"')", [])
          .then(() => console.log('Executed SQL '+Region))
          .catch(e => console.log(e));
    
    
      })
      .catch(e => console.log(e));
  }

}
