"use strict";
(self["webpackChunkIgnite_Mobile"] = self["webpackChunkIgnite_Mobile"] || []).push([["src_app_incompatible-app-version_incompatible-app-version_module_ts"],{

/***/ 7279:
/*!*************************************************************************************!*\
  !*** ./src/app/incompatible-app-version/incompatible-app-version-routing.module.ts ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "IncompatibleAppVersionPageRoutingModule": () => (/* binding */ IncompatibleAppVersionPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _incompatible_app_version_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./incompatible-app-version.page */ 9259);




const routes = [
    {
        path: '',
        component: _incompatible_app_version_page__WEBPACK_IMPORTED_MODULE_0__.IncompatibleAppVersionPage
    }
];
let IncompatibleAppVersionPageRoutingModule = class IncompatibleAppVersionPageRoutingModule {
};
IncompatibleAppVersionPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], IncompatibleAppVersionPageRoutingModule);



/***/ }),

/***/ 1257:
/*!*****************************************************************************!*\
  !*** ./src/app/incompatible-app-version/incompatible-app-version.module.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "IncompatibleAppVersionPageModule": () => (/* binding */ IncompatibleAppVersionPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 93);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 9298);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _incompatible_app_version_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./incompatible-app-version-routing.module */ 7279);
/* harmony import */ var _incompatible_app_version_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./incompatible-app-version.page */ 9259);







let IncompatibleAppVersionPageModule = class IncompatibleAppVersionPageModule {
};
IncompatibleAppVersionPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _incompatible_app_version_routing_module__WEBPACK_IMPORTED_MODULE_0__.IncompatibleAppVersionPageRoutingModule
        ],
        declarations: [_incompatible_app_version_page__WEBPACK_IMPORTED_MODULE_1__.IncompatibleAppVersionPage]
    })
], IncompatibleAppVersionPageModule);



/***/ }),

/***/ 9259:
/*!***************************************************************************!*\
  !*** ./src/app/incompatible-app-version/incompatible-app-version.page.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "IncompatibleAppVersionPage": () => (/* binding */ IncompatibleAppVersionPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_incompatible_app_version_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./incompatible-app-version.page.html */ 2731);
/* harmony import */ var _incompatible_app_version_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./incompatible-app-version.page.scss */ 5003);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _ionic_native_in_app_browser_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/in-app-browser/ngx */ 3717);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1864);






let IncompatibleAppVersionPage = class IncompatibleAppVersionPage {
    constructor(theInAppBrowser, plt) {
        this.theInAppBrowser = theInAppBrowser;
        this.plt = plt;
    }
    ngOnInit() {
    }
    Upgrade() {
        console.log('Upgrade Clicked');
        this.openWithInAppBrowser('https://apps.apple.com/us/app/ignite-utilities/id1614220083');
    }
    openWithInAppBrowser(url) {
        //this is not workin, you can continue.ok 
        this.plt.ready().then(() => {
            console.log("Browser platform is ready");
            let target = "_blank";
            const browser = this.theInAppBrowser.create(url, target, 'location=no,clearcache=yes,clearsessioncache=yes,hideurlbar=yes');
            browser.on('loadstop').subscribe((e) => {
                console.log("load start Url : " + e.url);
                if (this.plt.is('ios')) {
                    console.log("In App Browser platform is IOS");
                    if (e.url.includes("https://www.google.com/")) {
                        console.log('URL after : ' + e.url);
                        browser.close();
                    }
                    else if (e.url.includes("https://www.speedtest.net")) {
                        browser.close();
                    }
                }
                console.log("load End Url : " + e.url);
            });
        });
    }
};
IncompatibleAppVersionPage.ctorParameters = () => [
    { type: _ionic_native_in_app_browser_ngx__WEBPACK_IMPORTED_MODULE_2__.InAppBrowser },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.Platform }
];
IncompatibleAppVersionPage = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-incompatible-app-version',
        template: _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_incompatible_app_version_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_incompatible_app_version_page_scss__WEBPACK_IMPORTED_MODULE_1__]
    })
], IncompatibleAppVersionPage);



/***/ }),

/***/ 2731:
/*!********************************************************************************************************************************************!*\
  !*** ./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./src/app/incompatible-app-version/incompatible-app-version.page.html ***!
  \********************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar>\n    <ion-title>Incompatible App Version</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-card>\n    <ion-card-content>\n      <ion-label>Your current app version is not supported, Please upgrade to the latest version via IOS playstore</ion-label>\n    </ion-card-content>\n  </ion-card>\n</ion-content>\n");

/***/ }),

/***/ 5003:
/*!*****************************************************************************!*\
  !*** ./src/app/incompatible-app-version/incompatible-app-version.page.scss ***!
  \*****************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJpbmNvbXBhdGlibGUtYXBwLXZlcnNpb24ucGFnZS5zY3NzIn0= */";

/***/ })

}]);
//# sourceMappingURL=src_app_incompatible-app-version_incompatible-app-version_module_ts.js.map