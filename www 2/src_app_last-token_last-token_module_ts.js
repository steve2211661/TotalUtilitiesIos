"use strict";
(self["webpackChunkIgnite_Mobile"] = self["webpackChunkIgnite_Mobile"] || []).push([["src_app_last-token_last-token_module_ts"],{

/***/ 4051:
/*!*********************************************************!*\
  !*** ./src/app/last-token/last-token-routing.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LastTokenPageRoutingModule": () => (/* binding */ LastTokenPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _last_token_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./last-token.page */ 860);




const routes = [
    {
        path: '',
        component: _last_token_page__WEBPACK_IMPORTED_MODULE_0__.LastTokenPage
    }
];
let LastTokenPageRoutingModule = class LastTokenPageRoutingModule {
};
LastTokenPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], LastTokenPageRoutingModule);



/***/ }),

/***/ 392:
/*!*************************************************!*\
  !*** ./src/app/last-token/last-token.module.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LastTokenPageModule": () => (/* binding */ LastTokenPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 93);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 9298);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _last_token_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./last-token-routing.module */ 4051);
/* harmony import */ var _last_token_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./last-token.page */ 860);







let LastTokenPageModule = class LastTokenPageModule {
};
LastTokenPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _last_token_routing_module__WEBPACK_IMPORTED_MODULE_0__.LastTokenPageRoutingModule
        ],
        declarations: [_last_token_page__WEBPACK_IMPORTED_MODULE_1__.LastTokenPage]
    })
], LastTokenPageModule);



/***/ }),

/***/ 860:
/*!***********************************************!*\
  !*** ./src/app/last-token/last-token.page.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LastTokenPage": () => (/* binding */ LastTokenPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_last_token_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./last-token.page.html */ 1245);
/* harmony import */ var _last_token_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./last-token.page.scss */ 5358);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ 4301);
/* harmony import */ var _ionic_native_sms_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/sms/ngx */ 1106);
/* harmony import */ var _ionic_native_social_sharing_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/social-sharing/ngx */ 6984);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 9298);
/* harmony import */ var _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/sqlite/ngx */ 4903);












//import { Share } from '@capacitor/share';
let LastTokenPage = class LastTokenPage {
    constructor(alertController, plt, sqlite, formBuilder, router, httpClient, sms, socialSharing) {
        this.alertController = alertController;
        this.plt = plt;
        this.sqlite = sqlite;
        this.formBuilder = formBuilder;
        this.router = router;
        this.httpClient = httpClient;
        this.sms = sms;
        this.socialSharing = socialSharing;
        this.gotResponse = true;
        this.HasMeterRights = false;
        this.TokenMade = true;
        this.TokenTypeB = true;
        console.log("In Last Token");
        this.Validation();
        this.GetUserInfo();
    }
    GetUserInfo() {
        console.log("In Get user Info");
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql("Select * from Users", [])
                .then((data) => {
                console.log('User Details');
                console.log('Details id : ' + data.rows.item(0).id);
                console.log('Details username : ' + data.rows.item(0).username);
                console.log('Details Password : ' + data.rows.item(0).Password);
                console.log('Details Role : ' + data.rows.item(0).Role);
                console.log('Details UserID : ' + data.rows.item(0).UserID);
                this.userRole = data.rows.item(0).Role;
                this.PermissionGroupID = data.rows.item(0).id;
            })
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    Validation() {
        this.PersonalForm = this.formBuilder.group({
            MeterNum: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.minLength(11)]]
        });
    }
    doSomething(MeterNumber) {
        //console.log(MeterNumber);
        console.log(MeterNumber.length);
        if (MeterNumber.length == 11) {
            console.log("in 11");
            //this.GetMeterInfo(MeterNumber);
            this.CheckMeterRights();
        }
    }
    CheckMeterRights() {
        try {
            console.log("In check meter rights");
            this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/MeterRights?MeterNum=" + this.MeterNum + "&PermissionGroupID=" + this.PermissionGroupID + "");
            this.ClearCredit.subscribe((data) => {
                this.LocalClearCredit = Object.values(data);
                var stringifiedData = JSON.stringify(data);
                var parsedData = JSON.parse(stringifiedData);
                //this.localUser = data;
                //console.log('my data constructor: ', data);
                console.log("Meter Info");
                //console.log(this.LocalClearCredit);
                //console.log(stringifiedData);
                console.log(parsedData);
                if (parsedData == "Has Meter Rights" || this.userRole == "Administrator") {
                    console.log("Has Meter Rights");
                    this.GetMeterInfo(this.MeterNum);
                    this.HasMeterRights = true;
                }
                else {
                    console.log("Has No Meter Rights");
                    this.presentMeterRightsAlert();
                    this.HasMeterRights = false;
                }
            });
        }
        catch (e) {
            console.log('Error Clearing Credit : ' + e);
        }
    }
    GetMeterInfo(MeterNum) {
        try {
            console.log("GetMeterInfo");
            this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/LastToken?MeterNo=" + MeterNum + "");
            this.ClearCredit.subscribe((data) => {
                this.LocalClearCredit = Object.values(data);
                var stringifiedData = JSON.stringify(data);
                var parsedData = JSON.parse(stringifiedData);
                //this.localUser = data;
                //console.log('my data constructor: ', data);
                console.log(this.LocalClearCredit);
                console.log(stringifiedData);
                console.log(parsedData);
                console.log("Meter Info");
                var qp = [];
                for (var i of parsedData) {
                    //qp.push(i.quantity_produced);
                    console.log("HERE");
                    console.log(i);
                    console.log(i.tokenType);
                    console.log(i.dateTokensMade);
                    console.log(i.timeTokensMade);
                    console.log(i.tokenAmount);
                    console.log(i.meterNumber);
                    console.log(i.costOfUnits);
                    console.log(i.units);
                    console.log(i.token);
                    console.log(i.token2);
                    console.log(i.userName);
                    this.TokenType = i.tokenType;
                    this.DateTokensMade = i.dateTokensMade.toString().substring(0, 10);
                    this.TimeTokensMade = i.timeTokensMade;
                    this.TokenAmount = i.tokenAmount;
                    this.CostOfUnits = i.costOfUnits;
                    this.Units = i.units;
                    this.Token = i.token;
                    this.Token2 = i.token2;
                    this.Username = i.userName;
                    this.Token1 = this.Token = i.token.substring(0, 4) + "-" + i.token.substring(4, 8) + "-" + i.token.substring(8, 12) + "-" + i.token.substring(12, 16) + "-" + i.token.substring(16, 20);
                    this.gotResponse = false;
                    this.Message = "REPRINT " + this.TokenType + ", Date Token Made :" + this.DateTokensMade + ", Units :" + this.Units + ", Token : " + this.Token1;
                    this.TokenMade = false;
                    if (i.tokenType == "Credit") {
                        this.TokenTypeB = false;
                    }
                }
            });
        }
        catch (e) {
            console.log('Error Clearing Credit : ' + e);
        }
    }
    presentMeterRightsAlert() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'Invalid User Rights',
                subHeader: '',
                message: 'You do not have any rights to this meter.',
                buttons: ['OK']
            });
            yield alert.present();
        });
    }
    ngOnInit() {
    }
};
LastTokenPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.Platform },
    { type: _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_4__.SQLite },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router },
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_9__.HttpClient },
    { type: _ionic_native_sms_ngx__WEBPACK_IMPORTED_MODULE_2__.SMS },
    { type: _ionic_native_social_sharing_ngx__WEBPACK_IMPORTED_MODULE_3__.SocialSharing }
];
LastTokenPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
        selector: 'app-last-token',
        template: _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_last_token_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_last_token_page_scss__WEBPACK_IMPORTED_MODULE_1__]
    })
], LastTokenPage);



/***/ }),

/***/ 1245:
/*!****************************************************************************************************************!*\
  !*** ./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./src/app/last-token/last-token.page.html ***!
  \****************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar>\n    <ion-buttons slot=\"start\">\n      <ion-back-button defaultHref=\"previousUrl\"></ion-back-button>\n    </ion-buttons>\n    <ion-title>Last Token Made</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n\n  <ion-card color=\"success\" [hidden]=\"TokenMade\">\n    <ion-card-content>\n      <ion-item >\n        <ion-label position=\"floating\" [hidden]=\"TokenMade\" class=\"Test2\">Token Created By: </ion-label>\n        <ion-input [(ngModel)]=\"Username\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item >\n        <ion-label position=\"floating\" [hidden]=\"TokenMade\" class=\"Test2\">Token Type: </ion-label>\n        <ion-input [(ngModel)]=\"TokenType\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item >\n        <ion-label position=\"floating\" [hidden]=\"TokenMade\" class=\"Test2\">Date Token Made: </ion-label>\n        <ion-input [(ngModel)]=\"DateTokensMade\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item >\n        <ion-label position=\"floating\" [hidden]=\"TokenMade\" class=\"Test2\">Time Token Made: </ion-label>\n        <ion-input [(ngModel)]=\"TimeTokensMade\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item [hidden]=\"TokenTypeB\">\n        <ion-label position=\"floating\" [hidden]=\"TokenTypeB\" class=\"Test2\">Token Amount: </ion-label>\n        <ion-input [(ngModel)]=\"TokenAmount\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item [hidden]=\"TokenTypeB\">\n        <ion-label position=\"floating\" [hidden]=\"TokenTypeB\" class=\"Test2\">Meter Number: </ion-label>\n        <ion-input [(ngModel)]=\"MeterNumber\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item [hidden]=\"TokenTypeB\">\n        <ion-label position=\"floating\" [hidden]=\"TokenTypeB\" class=\"Test2\">Cost Of Units: </ion-label>\n        <ion-input [(ngModel)]=\"CostOfUnits\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item >\n        <ion-label position=\"floating\" [hidden]=\"TokenMade\" class=\"Test2\">Token 1: </ion-label>\n        <ion-input [(ngModel)]=\"Token1\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n      <ion-item [hidden]=\"TokenTypeB\">\n        <ion-label position=\"floating\" [hidden]=\"TokenTypeB\" class=\"Test2\">Token 2: </ion-label>\n        <ion-input [(ngModel)]=\"Token2\" type=\"tel\" class=\"Test\" [readonly]=\"true\"></ion-input>\n      </ion-item>\n\n    </ion-card-content>\n  </ion-card>\n\n  <form [formGroup]=\"PersonalForm\">\n  <ion-card color=\"tertiary\">\n  <ion-card-content>\n    <ion-list>\n      <ion-item>\n        <ion-label position=\"floating\">Meter Number : </ion-label>\n        <ion-input [(ngModel)]=\"MeterNum\" type=\"tel\" (ngModelChange) =\"doSomething(MeterNum)\" formControlName=\"MeterNum\"></ion-input>\n      </ion-item>\n    </ion-list>\n  </ion-card-content>\n</ion-card>\n</form>\n</ion-content>\n\n<ion-footer>\n  <ion-toolbar>\n    <ion-button expand=\"full\" style=\"--background:blue\" [disabled]=\"!PersonalForm.valid\">Confirm</ion-button>\n  </ion-toolbar>\n</ion-footer>");

/***/ }),

/***/ 5358:
/*!*************************************************!*\
  !*** ./src/app/last-token/last-token.page.scss ***!
  \*************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJsYXN0LXRva2VuLnBhZ2Uuc2NzcyJ9 */";

/***/ })

}]);
//# sourceMappingURL=src_app_last-token_last-token_module_ts.js.map