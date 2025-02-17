"use strict";
(self["webpackChunkIgnite_Mobile"] = self["webpackChunkIgnite_Mobile"] || []).push([["src_app_previouse-vends_previouse-vends_module_ts"],{

/***/ 8436:
/*!*******************************************************************!*\
  !*** ./src/app/previouse-vends/previouse-vends-routing.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PreviouseVendsPageRoutingModule": () => (/* binding */ PreviouseVendsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _previouse_vends_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./previouse-vends.page */ 7527);




const routes = [
    {
        path: '',
        component: _previouse_vends_page__WEBPACK_IMPORTED_MODULE_0__.PreviouseVendsPage
    }
];
let PreviouseVendsPageRoutingModule = class PreviouseVendsPageRoutingModule {
};
PreviouseVendsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PreviouseVendsPageRoutingModule);



/***/ }),

/***/ 4968:
/*!***********************************************************!*\
  !*** ./src/app/previouse-vends/previouse-vends.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PreviouseVendsPageModule": () => (/* binding */ PreviouseVendsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 93);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 9298);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _previouse_vends_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./previouse-vends-routing.module */ 8436);
/* harmony import */ var _previouse_vends_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./previouse-vends.page */ 7527);







let PreviouseVendsPageModule = class PreviouseVendsPageModule {
};
PreviouseVendsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _previouse_vends_routing_module__WEBPACK_IMPORTED_MODULE_0__.PreviouseVendsPageRoutingModule
        ],
        declarations: [_previouse_vends_page__WEBPACK_IMPORTED_MODULE_1__.PreviouseVendsPage]
    })
], PreviouseVendsPageModule);



/***/ }),

/***/ 7527:
/*!*********************************************************!*\
  !*** ./src/app/previouse-vends/previouse-vends.page.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PreviouseVendsPage": () => (/* binding */ PreviouseVendsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_previouse_vends_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./previouse-vends.page.html */ 4318);
/* harmony import */ var _previouse_vends_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./previouse-vends.page.scss */ 9279);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ 4301);
/* harmony import */ var _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/sqlite/ngx */ 4903);
/* harmony import */ var _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @capacitor-community/sqlite */ 1383);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1864);








let PreviouseVendsPage = class PreviouseVendsPage {
    constructor(plt, ngZone, httpClient, sqlite) {
        this.plt = plt;
        this.ngZone = ngZone;
        this.httpClient = httpClient;
        this.sqlite = sqlite;
        this.SpecialsList = [];
        this.new_sqlite = new _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_3__.SQLiteConnection(_capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_3__.CapacitorSQLite);
        this.dbname = "ignitemobile";
        this.GetResourceInfoNew();
    }
    GetResourceInfoNew() {
        console.log("In Get Resource Info before");
        this.plt.ready().then(() => {
            console.log("In Get Resource Info");
            _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_3__.CapacitorSQLite.query({ database: this.dbname, statement: "Select * from ResourceNew", values: [] })
                .then(res => {
                console.log('Values are: ', res);
                this.Resource = res.values[1].Resource;
                this.GetTenantInfoNew();
            })
                .catch(e => {
                console.log("Error : ", e);
            });
        });
    }
    GetResourceInfo() {
        console.log("In Get Info 1");
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql("Select * from Resource", [])
                .then((data) => {
                console.log('Meter Resource');
                console.log('Message : ' + data.rows.item(0).Resource);
                this.Resource = data.rows.item(0).Resource;
                //this.GetTenantInfo();
            })
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    ngOnInit() {
    }
    GetTenantInfoNew() {
        //convert this method, Ok
        _capacitor_community_sqlite__WEBPACK_IMPORTED_MODULE_3__.CapacitorSQLite.query({ database: this.dbname, statement: "Select * from TenantDetailsNew", values: [] })
            .then(res => {
            console.log('Tenant Data : ', res);
            if (this.Resource == "Electricity") {
                this.MeterNum = res.values[1].meterno;
                this.doSomething(res.values[1].meterno);
            }
            else {
                this.MeterNum = res.values[1].watermeterno; //That's it, : 1 more let me show you
                this.doSomething(res.values[1].meterno);
            }
        }).catch(e => {
            console.log('Error getting tenant data : ', e);
        });
    }
    GetTenantInfo() {
        console.log("In GetTenant Info");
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
                if (this.Resource == "Electricity") {
                    this.MeterNum = data.rows.item(0).meterno;
                    this.doSomething(data.rows.item(0).meterno);
                }
                else {
                    this.MeterNum = data.rows.item(0).watermeterno;
                    this.doSomething(data.rows.item(0).watermeterno);
                }
            })
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    doSomething(MeterNum) {
        if (MeterNum.length == 11 || MeterNum.length == 14) {
            //this.GetMeterInfoFake(this.MeterNum);
            console.log("In 11");
            this.GetPreviouseVends(MeterNum);
        }
    }
    GetPreviouseVends(MeterNumber) {
        try {
            this.ngZone.run(() => {
                console.log("In get previouse vends");
                this.Specials = this.httpClient.get("http://services.webvend.co.za/MobileAppService/api/WebvendGetPreviouseVends?MeterNo=" + MeterNumber + "");
                this.Specials.subscribe((data) => {
                    this.LocalSpecials = Object.values(data);
                    var stringifiedData = JSON.stringify(data);
                    var parsedData = JSON.parse(stringifiedData);
                    this.SpecialsList = JSON.parse(JSON.stringify(data));
                    console.log(stringifiedData);
                    console.log(parsedData);
                    this.response = stringifiedData;
                    console.log("got response");
                    console.log(this.response);
                    for (var i of parsedData) {
                        //qp.push(i.quantity_produced);
                        console.log("Previouse Vends");
                        console.log("meterNumber : " + i.meterNumber);
                        console.log("creditToken : " + i.creditToken);
                        console.log("sgc : " + i.sgc);
                        console.log("krn : " + i.krn);
                        console.log("ti : " + i.ti);
                        console.log("units : " + i.units);
                        console.log("responseDateTime : " + i.responseDateTime);
                    }
                });
            });
        }
        catch (e) {
            console.log('Error Clearing Credit : ' + e);
        }
    }
};
PreviouseVendsPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.Platform },
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.NgZone },
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HttpClient },
    { type: _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__.SQLite }
];
PreviouseVendsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-previouse-vends',
        template: _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_previouse_vends_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_previouse_vends_page_scss__WEBPACK_IMPORTED_MODULE_1__]
    })
], PreviouseVendsPage);



/***/ }),

/***/ 4318:
/*!**************************************************************************************************************************!*\
  !*** ./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./src/app/previouse-vends/previouse-vends.page.html ***!
  \**************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar>\n    <ion-buttons slot=\"start\">\n      <ion-back-button defaultHref=\"previousUrl\"></ion-back-button>\n    </ion-buttons>\n    <ion-title>Vending History</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-img src=\"../assets/IgniteLogo.png\"></ion-img>\n\n  <ion-list>\n    <ion-item>\n      <ion-label position=\"floating\">Meter Number : </ion-label>\n      <ion-input [(ngModel)]=\"MeterNum\" type=\"tel\" maxlength=\"11\" (ngModelChange) =\"doSomething(MeterNum)\"></ion-input>\n    </ion-item>\n  </ion-list>\n\n  <ion-card *ngFor=\"let card of SpecialsList\" color=\"success\">\n    <ion-card-header>\n      <ion-card-title>{{card.creditToken}}</ion-card-title>\n      <ion-card-subtitle>{{card.responseDateTime}}</ion-card-subtitle>\n    </ion-card-header>\n        <ion-card-content>\n          <ion-item >\n            <ion-label position=\"floating\" class=\"Test2\">Credit Token : {{card.units}} units</ion-label>\n            <ion-label position=\"floating\" class=\"Test2\">Meter Number : {{card.meterNumber}}</ion-label>\n            <ion-label position=\"floating\" class=\"Test2\">card.creditToken</ion-label>\n          </ion-item>\n        </ion-card-content>\n  </ion-card>\n</ion-content>\n");

/***/ }),

/***/ 9279:
/*!***********************************************************!*\
  !*** ./src/app/previouse-vends/previouse-vends.page.scss ***!
  \***********************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJwcmV2aW91c2UtdmVuZHMucGFnZS5zY3NzIn0= */";

/***/ })

}]);
//# sourceMappingURL=src_app_previouse-vends_previouse-vends_module_ts.js.map