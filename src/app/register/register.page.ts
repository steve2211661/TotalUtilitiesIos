import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit
{
  public PersonalForm: FormGroup;
  username:any;
  password:any;
  confirmpassword:any;
  cell:any;
  email:any;

  ClearCredit:any;
  LocalClearCredit:any;

  constructor(public formBuilder: FormBuilder,public httpClient: HttpClient,private router: Router)
  {
    this.Validation();
  }

  Validation()
  {
    this.PersonalForm = this.formBuilder.group({
      username: ['',[Validators.required] ],
      password: ['',[Validators.required] ],
      confirmpassword: ['',[Validators.required] ],
      cell: ['',[Validators.minLength(10),Validators.maxLength(10),Validators.required] ],
      email: ['',[Validators.email,Validators.required] ],
  });
  }

  ngOnInit()
  {
  }

  Confirm()
  {
    console.log("Confirm Clicked");
    //this.RegisterUser();
    this.router.navigateByUrl('/login');
  }

  RegisterUser()
  {
    console.log("Register User");
    try
    {
      this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/InsertIntoMobileAppEstateUsers?estateID=1&username="+this.username+"&password="+this.password+"&usercell="+this.cell+"&useremail="+this.email+"");
      this.ClearCredit.subscribe((data) => 
      {
        this.LocalClearCredit = Object.values(data);
        var stringifiedData = JSON.stringify(data);
        var parsedData = JSON.parse(stringifiedData);
 
        console.log(this.LocalClearCredit);
        console.log("string"+stringifiedData);
        console.log("parsed"+parsedData);
        console.log(parsedData.length);

        if(parsedData=="Success")
        {
          this.router.navigateByUrl('/login');
        }
 
      });
    }
    catch(e)
    {
      console.log('Error Clearing Credit : '+e)
    }
  }

}
