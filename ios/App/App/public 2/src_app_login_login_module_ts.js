"use strict";
(self["webpackChunkIgnite_Mobile"] = self["webpackChunkIgnite_Mobile"] || []).push([["src_app_login_login_module_ts"],{

/***/ 8040:
/*!*************************************************************!*\
  !*** ./node_modules/@capacitor/app/dist/esm/definitions.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);



/***/ }),

/***/ 4371:
/*!*******************************************************!*\
  !*** ./node_modules/@capacitor/app/dist/esm/index.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "App": () => (/* binding */ App)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 1899);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 8040);

const App = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('App', {
    web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor_app_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 9932)).then(m => new m.AppWeb()),
});




/***/ }),

/***/ 5393:
/*!***********************************************!*\
  !*** ./src/app/login/login-routing.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginPageRoutingModule": () => (/* binding */ LoginPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _login_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login.page */ 6825);




const routes = [
    {
        path: '',
        component: _login_page__WEBPACK_IMPORTED_MODULE_0__.LoginPage
    }
];
let LoginPageRoutingModule = class LoginPageRoutingModule {
};
LoginPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], LoginPageRoutingModule);



/***/ }),

/***/ 107:
/*!***************************************!*\
  !*** ./src/app/login/login.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginPageModule": () => (/* binding */ LoginPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 93);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 9298);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _login_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login-routing.module */ 5393);
/* harmony import */ var _login_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.page */ 6825);







let LoginPageModule = class LoginPageModule {
};
LoginPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _login_routing_module__WEBPACK_IMPORTED_MODULE_0__.LoginPageRoutingModule
        ],
        declarations: [_login_page__WEBPACK_IMPORTED_MODULE_1__.LoginPage]
    })
], LoginPageModule);



/***/ }),

/***/ 6825:
/*!*************************************!*\
  !*** ./src/app/login/login.page.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginPage": () => (/* binding */ LoginPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_login_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./login.page.html */ 9403);
/* harmony import */ var _login_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.page.scss */ 9006);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ 4301);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/sqlite/ngx */ 4903);
/* harmony import */ var _ionic_native_social_sharing_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/social-sharing/ngx */ 6984);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 9298);
/* harmony import */ var _capacitor_app__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @capacitor/app */ 4371);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @capacitor-community/sqlite */ 1383);







//import { Share } from '@capacitor/share';





let LoginPage = class LoginPage {
    constructor(platform, alertController, httpClient, router, sqlite, socialSharing, formBuilder) {
        this.platform = platform;
        this.alertController = alertController;
        this.httpClient = httpClient;
        this.router = router;
        this.sqlite = sqlite;
        this.socialSharing = socialSharing;
        this.formBuilder = formBuilder;
        this.photos = [];
        this.meternumber = '04333333336';
        this.pin = '1234';
        this.cell = '0831111111';
        this.new_sqlite = new _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_5__.SQLiteConnection(_capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_5__.CapacitorSQLite);
        this.dbname = "ignitemobile";
        this.platform.ready().then(() => {
            console.log("WTFs");
            console.log(this.new_sqlite);
            this.initializeDatabase();
            this.CreateResourceTable();
            this.CreateTenantLoginTable();
            //this.Validation();
            this.CreateTokenTable();
            //this.CreateUserTable();
            //this.GetUserInfo();
            //this.CreateUserRightsTable();
            //this.CreateMessageTable();
            //this.CreateRegionsTable();
            this.CheckMobileAppVersion();
        });
    }
    initializeDatabase() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            yield this.new_sqlite.createConnection(this.dbname, false, 'no-encryption', 1, false).then((r) => (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
                console.log('Connection Created...');
                r.open();
                console.log('DB opened..');
                r.execute('create table if not exists Resource(id TEXT,Resource Text)')
                    .then(res => {
                    console.log('Table created... OK');
                }).catch(err => {
                    console.log('Error: ', err);
                });
                console.log('table created...');
                yield r.execute("DELETE FROM Resource");
                console.log('Table data deleted...');
                yield r.execute("Insert into Resource(id,Resource) values('1','None')");
                console.log('resource created');
                yield r.execute("create table if not exists TokenHistory(Resource TEXT NOT NULL PRIMARY KEY,MeterNo Text,Currency Text,Guid Text,TokenMade Text)");
                console.log('Token History created');
                yield r.execute('create table if not exists TenantDetailsNew(meterno TEXT,watermeterno,pin Text,cell Text)');
                console.log('TenantDetailsNew created');
                this.InsertIntoWaterTokenHistory();
                this.InsertIntoElectricityTokenHistory(); // Please navigate to that method..
            })).catch(e => {
                console.log('Error creating connection', e.toString());
            });
            console.log('db created...');
        });
    }
    CreateResourceTable() {
        //not this already done, yes this is done already, next? TenantDetailsNew, where is it? 
        console.log("In create resource table");
        this.platform.ready().then(() => {
            this.sqlite.create({
                name: 'data.db',
                location: 'default'
            }).then((db) => {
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
                .catch(e => console.log("Error Error Create resource table" + e));
        });
        console.log("End create resource table");
    }
    CheckMobileAppVersion() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            console.log("CheckMobileAppVersion");
            const { version } = yield _capacitor_app__WEBPACK_IMPORTED_MODULE_4__.App.getInfo();
            console.log('Version: ' + version);
            this.GetMinAppVersion(version);
        });
    }
    GetMinAppVersion(version) {
        try {
            console.log("GetMeterInfo");
            this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/MobileAppVersion?ID=1");
            this.ClearCredit.subscribe((data) => {
                this.LocalClearCredit = Object.values(data);
                var stringifiedData = JSON.stringify(data);
                var parsedData = JSON.parse(stringifiedData);
                //this.localUser = data;
                //console.log('my data constructor: ', data);
                //console.log(this.LocalClearCredit);
                //console.log(stringifiedData);
                //console.log(parsedData);
                //console.log("Meter Info");
                var qp = [];
                for (var i of parsedData) {
                    //qp.push(i.quantity_produced);
                    //console.log(i);
                    //console.log(i.unitMeterNumber);
                    //console.log(i.waterMeterNumber);
                    console.log("MinAppVersion : " + i.minIosVersion);
                    if (version < i.minIosVersion) {
                        console.log("App is not compatible appversion is lower than min version");
                        this.router.navigateByUrl("/incompatible-app-version");
                    }
                }
            });
        }
        catch (e) {
            //console.log('Error Clearing Credit : '+e)
        }
    }
    CreateTokenTable() {
        this.platform.ready().then(() => {
            this.sqlite.create({
                name: 'data.db',
                location: 'default'
            })
                .then((db) => {
                db.executeSql('create table if not exists TokenHistory(Resource TEXT NOT NULL PRIMARY KEY,MeterNo Text,Currency Text,Guid Text,TokenMade Text)', [])
                    .then(() => console.log('Token History Table Created'));
                this.InsertIntoWaterTokenHistory();
                this.InsertIntoElectricityTokenHistory();
            })
                .catch(e => console.log("Error CreateTokenTable"));
        });
    }
    InsertIntoWaterTokenHistory() {
        this.platform.ready().then(() => {
            _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_5__.CapacitorSQLite.execute({ database: this.dbname, statements: "insert into TokenHistory(Resource) values ('Water')" })
                .then(() => console.log('Water inserted into Token History'))
                .catch(error => {
                console.log("Error is : water", error);
            });
            //  this.sqlite.create({
            //    name: 'data.db',
            //    location: 'default'
            //    })
            //    .then((db: SQLiteObject) => {
            //      db.executeSql("insert into TokenHistory(Resource) values ('Water')", [])
            //        .then(() => console.log('Water inserted into Token History'))
            //    })
            //    .catch(e => console.log("Error CreateInsertIntoWaterTokenHistory"));
        });
    }
    InsertIntoElectricityTokenHistory() {
        this.platform.ready().then(() => {
            console.log("Inside insert function...");
            _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_5__.CapacitorSQLite.execute({ database: this.dbname, statements: "insert into TokenHistory(Resource) values ('Electricity')" })
                .then(() => console.log('Water inserted into Token History'))
                .catch(error => {
                console.log("Error is : Electricity", error);
            });
            //  this.sqlite.create({
            //  name: 'data.db',
            //  location: 'default'
            //  })
            //  .then((db: SQLiteObject) => {
            //  db.executeSql("insert into TokenHistory(Resource) values ('Electricity')", [])
            //  .then(() => console.log('Electricity inserted into Token History'))
            //  })
            //  .catch(e => console.log("Error CreateInsertIntoElectricityTokenHistory"));
        });
    }
    BasicShare() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            /*await Share.share({
              title: 'Share',
              text: 'Test',
              url: null,
            });*/
        });
    }
    Validation() {
        this.PersonalForm = this.formBuilder.group({
            MeterNum: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.minLength(11)]],
            Pin: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.maxLength(4)]],
            Cell: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.maxLength(10)]],
        });
    }
    ContactsWhatsapp() {
        console.log("Whatsapp Clicked");
        //this.router.navigateByUrl('/whatsapp-contact');
        this.socialSharing.canShareVia('whatsapp', 'Hi', null, null, null).then(() => {
            //console.log("Can share via whatssapp");
            this.socialSharing.shareViaWhatsApp('Hi', null, null).then(() => {
                //console.log("Whatsapp sent");
            }).catch(e => console.log("Error sending whatsapp" + e));
        }).catch(e => console.log("Cant send whatssapp " + e));
    }
    Login() {
        console.log("Login Clicked");
        //MM Undo
        this.InsertRateCard();
        //this.router.navigateByUrl('/folder');
    }
    CheckIfIgniteMeter() {
        console.log("CheckIfIgniteMeter()");
        console.log("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo=" + this.meternumber + "");
        try {
            this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/CheckIfIgniteMeter?MeterNo=" + this.meternumber + "");
            this.ClearCredit.subscribe((data) => {
                this.LocalClearCredit = Object.values(data);
                var stringifiedData = JSON.stringify(data);
                var parsedData = JSON.parse(stringifiedData);
                //this.localUser = data;
                //console.log('my data constructor: ', data);
                console.log(this.LocalClearCredit);
                console.log(stringifiedData);
                console.log(parsedData);
                console.log(parsedData.length);
                if (parsedData == "Fail") {
                    this.presentNotIgniteMeter();
                }
                else {
                    this.Login();
                }
            });
        }
        catch (e) {
            console.log('Error Clearing Credit : ' + e);
        }
    }
    presentNotIgniteMeter() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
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
                            this.pin = "";
                            this.cell = "";
                        }
                    }
                ]
            });
            yield alert.present();
        });
    }
    CreateMessageTable() {
        //console.log("In Get Info");
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql("create table if not exists Message(id Text,Message Text)", [])
                .then((data) => {
                //console.log('Message Table Created');
                db.executeSql("Delete from Message", [])
                    .then((data) => {
                    db.executeSql("Insert into Message(id,Message) values('1','')", [])
                        .then((data) => {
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
    GetUserInfo() {
        //console.log("In Get Info");
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql("Select * from Users", [])
                .then((data) => {
                console.log('Setting Record');
                console.log('data length : ' + data.rows.length);
                console.log('Data item : ' + data.rows.item(0).username);
                console.log('Data item : ' + data.rows.item(0).Password);
                this.email = data.rows.item(0).username;
                this.password = data.rows.item(0).Password;
                console.log(data.rows.item(0));
            })
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    GetTenantInfo() {
        //console.log("In GetTenant Info");
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql("Select * from TenantDetailsNew", [])
                .then((data) => {
                console.log('Setting Record');
                console.log('data length : ' + data.rows.length);
                console.log('Data item : ' + data.rows.item(0).meterno);
                console.log('Data item : ' + data.rows.item(0).cell);
                this.meternumber = data.rows.item(0).meterno;
                this.pin = data.rows.item(0).pin;
                this.cell = data.rows.item(0).cell;
                console.log(data.rows.item(0));
            })
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    CreateUserTable() {
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            //db.executeSql('Drop Table Users', [])
            //.then(() => console.log('User table dropped'))
            //.catch(e => console.log(e));
            db.executeSql('create table if not exists Users(UserID TEXT,UserName Text,EstateID Text,UnitID Text)', [])
                .then(() => console.log('Table Created'))
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    CreateRegionsTable() {
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql('create table if not exists Regions(id TEXT,Region Text)', [])
                .then(() => console.log('User Regions Table Created'))
                .catch(e => console.log(e));
            db.executeSql("delete from Regions", [])
                .then(() => console.log('Regions Records deleted SQL'))
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    CreateUserRightsTable() {
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql('create table if not exists UserRights(UserRight Text)', [])
                .then(() => console.log('User Rights Table Created'))
                .catch(e => console.log(e));
            db.executeSql("delete from UserRights", [])
                .then(() => console.log('UserRights Records deleted SQL'))
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    CreateTenantLoginTable() {
        //convert this method,here, ok 
        // CapacitorSQLite.execute({database: this.dbname, statements: 'create table if not exists TenantDetailsNew(meterno TEXT,watermeterno,pin Text,cell Text)'})
        // .then(r => {
        //   console.log('Tenant Detials tbale created');
        // }).catch(e => {
        //   console.log('Error creating tenant detials table. ');
        // })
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
    InsertIntoUserTable(userID, userName, estateID, unitID) {
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            this.CreateUserTable();
            db.executeSql("delete from Users", [])
                .then(() => console.log('Records deleted SQL'))
                .catch(e => console.log(e));
            //console.log("insert into Users(UserID,UserName,EstateID,UnitID) values('"+userID+"','"+userName+"','"+estateID+"','"+unitID+"')");
            db.executeSql("insert into Users(UserID,UserName,EstateID,UnitID) values('" + userID + "','" + userName + "','" + estateID + "','" + unitID + "')", [])
                .then(() => console.log('Executed SQL'))
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    InsertIntoTenantTable(meternumber, watermeterno, pin, cell) {
        //not called correctly i assume, Not sure, about it, let's debug it then,
        _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_5__.CapacitorSQLite.execute({ database: this.dbname, statements: "delete from TenantDetailsNew" })
            .then(res => {
            console.log('Data deletec from Teneatn Details table');
        })
            .catch(e => {
            console.log('Error deleting data: ', e);
        });
        console.log('Insert query: ', "insert into TenantDetailsNew(meterno,watermeterno,pin,cell) values('" + meternumber + "','" + watermeterno + "','" + pin + "','" + cell + "')");
        _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_5__.CapacitorSQLite.execute({ database: this.dbname, statements: "insert into TenantDetailsNew(meterno,watermeterno,pin,cell) values('" + meternumber + "','" + watermeterno + "','" + pin + "','" + cell + "')" })
            .then(res => {
            console.log('Tenant Data inserted...');
        }).catch(e => {
            console.log("Error inserting data to tenatn table: ", e);
        });
        return;
        /*this.sqlite.create({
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
          .catch(e => console.log(e));*/
    }
    InsertIntoUserRightsTable(UserRights) {
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            this.CreateUserTable();
            db.executeSql("insert into UserRights(UserRight) values('" + UserRights + "')", [])
                .then(() => console.log('Executed SQL ' + UserRights))
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    GetUserRights(UserID) {
        console.log("Insert");
        try {
            this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/UserRights?UserID=" + UserID + "");
            this.ClearCredit.subscribe((data) => {
                this.LocalClearCredit = Object.values(data);
                var stringifiedData = JSON.stringify(data);
                var parsedData = JSON.parse(stringifiedData);
                //this.localUser = data;
                //console.log('my data constructor: ', data);
                //console.log(this.LocalClearCredit);
                //console.log(stringifiedData);
                //console.log(parsedData);
                //console.log(parsedData.length);
                for (var i of parsedData) {
                    //qp.push(i.quantity_produced);
                    //console.log(i);
                    //console.log(i.userRight);
                    this.InsertIntoUserRightsTable(i.userRight);
                }
                //console.log("Login");
            });
        }
        catch (e) {
            //console.log('Error Clearing Credit : '+e)
        }
    }
    InsertRateCard() {
        //console.log("Insert Tenant Called");
        console.log("http://services.webvend.co.za/MobileAppService/api/LoginWebvendTenant?MeterNumber=" + this.meternumber + "&pin=" + this.pin + "&cell=" + this.cell + "");
        try {
            this.ClearCredit = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/LoginWebvendTenant?MeterNumber=" + this.meternumber + "&pin=" + this.pin + "&cell=" + this.cell + "");
            this.ClearCredit.subscribe((data) => {
                this.LocalClearCredit = Object.values(data);
                var stringifiedData = JSON.stringify(data);
                var parsedData = JSON.parse(stringifiedData);
                //this.localUser = data;
                //console.log('my data constructor: ', data);
                console.log(this.LocalClearCredit);
                console.log(stringifiedData);
                console.log(parsedData);
                console.log(parsedData.length);
                var count = 0;
                for (var i of parsedData) {
                    count = 1;
                    //qp.push(i.quantity_produced);
                    console.log(i);
                    console.log(i.unitMeterNumber);
                    console.log(i.waterMeterNumber);
                    console.log(i.perPassword);
                    console.log(i.perPhone);
                    this.watermeterno = i.waterMeterNumber;
                    this.meternumber = i.unitMeterNumber;
                }
                if (count == 1) {
                    console.log('Credit routed');
                    this.router.navigateByUrl('/folder');
                    //this.router.navigateByUrl('/folder');
                    this.InsertIntoTenantTable(this.meternumber, this.watermeterno, this.pin, this.cell);
                }
                else {
                    this.presentLoginAlert();
                }
                console.log("Login");
            });
        }
        catch (e) {
            console.log('Error InsertRateCard : ' + e);
        }
    }
    presentLoginAlert() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'Invalid Credentials',
                subHeader: '',
                message: 'Invalid Credentials Supplied.',
                buttons: ['OK']
            });
            yield alert.present();
        });
    }
    ngOnInit() {
    }
};
LoginPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.Platform },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_9__.HttpClient },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_10__.Router },
    { type: _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__.SQLite },
    { type: _ionic_native_social_sharing_ngx__WEBPACK_IMPORTED_MODULE_3__.SocialSharing },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormBuilder }
];
LoginPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
        selector: 'app-login',
        template: _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_login_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_login_page_scss__WEBPACK_IMPORTED_MODULE_1__]
    })
], LoginPage);



/***/ }),

/***/ 9403:
/*!******************************************************************************************************!*\
  !*** ./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./src/app/login/login.page.html ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar>\n    <ion-title></ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-img src=\"../assets/IgniteLogo.png\"></ion-img>\n    <ion-item>\n      <ion-label position=\"floating\">Meter Number1</ion-label>\n      <ion-input [(ngModel)]=\"meternumber\" name=\"email\" type=\"tel\"></ion-input>\n    </ion-item>\n    \n    <ion-item>\n       <ion-label position=\"floating\">Pin</ion-label>\n       <ion-input [(ngModel)]=\"pin\" name=\"pin\" type=\"tel\"></ion-input>\n    </ion-item>\n\n    <ion-item>\n      <ion-label position=\"floating\">Cell</ion-label>\n      <ion-input [(ngModel)]=\"cell\" name=\"password\" type=\"tel\"></ion-input>\n   </ion-item>\n<br>\n<br>\n<br>\n<br>\n    <div class=\"background\">\n</div>\n</ion-content>\n<ion-footer>\n  <ion-toolbar>\n    <ion-button expand=\"full\" style=\"--background:blue\" (click)=\"CheckIfIgniteMeter()\">Login</ion-button>\n  </ion-toolbar>\n</ion-footer>\n");

/***/ }),

/***/ 9006:
/*!***************************************!*\
  !*** ./src/app/login/login.page.scss ***!
  \***************************************/
/***/ ((module) => {

module.exports = ".writing {\n  font-size: 1em;\n  text-align: center;\n}\n\n.center {\n  display: block;\n  margin-left: auto;\n  margin-right: auto;\n  width: 55%;\n  height: 18%;\n  bottom: 20px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxvZ2luLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGNBQUE7RUFDQSxrQkFBQTtBQUNKOztBQUVBO0VBQ0ksY0FBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7QUFDSiIsImZpbGUiOiJsb2dpbi5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIud3JpdGluZ3tcbiAgICBmb250LXNpemU6IDFlbTtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5cbi5jZW50ZXIge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIG1hcmdpbi1sZWZ0OiBhdXRvO1xuICAgIG1hcmdpbi1yaWdodDogYXV0bztcbiAgICB3aWR0aDogNTUlO1xuICAgIGhlaWdodDogMTglO1xuICAgIGJvdHRvbTogMjBweDtcbiAgfSJdfQ== */";

/***/ })

}]);
//# sourceMappingURL=src_app_login_login_module_ts.js.map