"use strict";
(self["webpackChunkIgnite_Mobile"] = self["webpackChunkIgnite_Mobile"] || []).push([["src_app_select-region_select-region_module_ts"],{

/***/ 7921:
/*!*************************************************************!*\
  !*** ./node_modules/ng2-search-filter/ng2-search-filter.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Ng2SearchPipeModule": () => (/* binding */ Ng2SearchPipeModule),
/* harmony export */   "Ng2SearchPipe": () => (/* binding */ Ng2SearchPipe)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 1477);


class Ng2SearchPipe {
    /**
     * @param {?} items object from array
     * @param {?} term term's search
     * @return {?}
     */
    transform(items, term) {
        if (!term || !items)
            return items;
        return Ng2SearchPipe.filter(items, term);
    }
    /**
     *
     * @param {?} items List of items to filter
     * @param {?} term  a string term to compare with every property of the list
     *
     * @return {?}
     */
    static filter(items, term) {
        const /** @type {?} */ toCompare = term.toLowerCase();
        /**
         * @param {?} item
         * @param {?} term
         * @return {?}
         */
        function checkInside(item, term) {
            for (let /** @type {?} */ property in item) {
                if (item[property] === null || item[property] == undefined) {
                    continue;
                }
                if (typeof item[property] === 'object') {
                    if (checkInside(item[property], term)) {
                        return true;
                    }
                }
                if (item[property].toString().toLowerCase().includes(toCompare)) {
                    return true;
                }
            }
            return false;
        }
        return items.filter(function (item) {
            return checkInside(item, term);
        });
    }
}
Ng2SearchPipe.decorators = [
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Pipe, args: [{
                name: 'filter',
                pure: false
            },] },
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Injectable },
];
/**
 * @nocollapse
 */
Ng2SearchPipe.ctorParameters = () => [];

class Ng2SearchPipeModule {
}
Ng2SearchPipeModule.decorators = [
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.NgModule, args: [{
                declarations: [Ng2SearchPipe],
                exports: [Ng2SearchPipe]
            },] },
];
/**
 * @nocollapse
 */
Ng2SearchPipeModule.ctorParameters = () => [];

/**
 * Generated bundle index. Do not edit.
 */




/***/ }),

/***/ 6221:
/*!***************************************************************!*\
  !*** ./src/app/select-region/select-region-routing.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectRegionPageRoutingModule": () => (/* binding */ SelectRegionPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _select_region_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-region.page */ 4305);




const routes = [
    {
        path: '',
        component: _select_region_page__WEBPACK_IMPORTED_MODULE_0__.SelectRegionPage
    }
];
let SelectRegionPageRoutingModule = class SelectRegionPageRoutingModule {
};
SelectRegionPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], SelectRegionPageRoutingModule);



/***/ }),

/***/ 9672:
/*!*******************************************************!*\
  !*** ./src/app/select-region/select-region.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectRegionPageModule": () => (/* binding */ SelectRegionPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 93);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 9298);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _select_region_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./select-region-routing.module */ 6221);
/* harmony import */ var _select_region_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./select-region.page */ 4305);
/* harmony import */ var ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ng2-search-filter */ 7921);








let SelectRegionPageModule = class SelectRegionPageModule {
};
SelectRegionPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _select_region_routing_module__WEBPACK_IMPORTED_MODULE_0__.SelectRegionPageRoutingModule,
            ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__.Ng2SearchPipeModule
        ],
        declarations: [_select_region_page__WEBPACK_IMPORTED_MODULE_1__.SelectRegionPage]
    })
], SelectRegionPageModule);



/***/ }),

/***/ 4305:
/*!*****************************************************!*\
  !*** ./src/app/select-region/select-region.page.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectRegionPage": () => (/* binding */ SelectRegionPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 2321);
/* harmony import */ var _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_select_region_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./select-region.page.html */ 1099);
/* harmony import */ var _select_region_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./select-region.page.scss */ 9077);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 1477);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1864);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 4301);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 9661);
/* harmony import */ var _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/sqlite/ngx */ 4903);








let SelectRegionPage = class SelectRegionPage {
    constructor(alertController, httpClient, router, sqlite) {
        this.alertController = alertController;
        this.httpClient = httpClient;
        this.router = router;
        this.sqlite = sqlite;
        this.contacts = [];
        this.GetRegions();
    }
    ngOnInit() {
    }
    ContactClicked(contact) {
        console.log("Region Clicked : " + contact);
        this.CreateUserTable(contact);
    }
    CreateUserTable(SelectedRegion) {
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql("Update Users set SelectedRegion ='" + SelectedRegion + "' ", [])
                .then(() => this.router.navigateByUrl('upload-meter-region'))
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
    GetRegions() {
        console.log("Insert");
        try {
            this.ClearCredit = this.httpClient.get("http://192.168.100.84/TidService3/api/Regions?id=1");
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
                this.Regions = parsedData;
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
        catch (e) {
            console.log('Error Clearing Credit : ' + e);
        }
    }
    InsertIntoRegionsTable(id, Region) {
        this.sqlite.create({
            name: 'data.db',
            location: 'default'
        })
            .then((db) => {
            db.executeSql("insert into Regions(id,Region) values('" + id + "','" + Region + "')", [])
                .then(() => console.log('Executed SQL ' + Region))
                .catch(e => console.log(e));
        })
            .catch(e => console.log(e));
    }
};
SelectRegionPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.AlertController },
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__.SQLite }
];
SelectRegionPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-select-region',
        template: _Users_steveenglish_Documents_Mikyle_IgniteMobile_node_modules_ngtools_webpack_src_loaders_direct_resource_js_select_region_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_select_region_page_scss__WEBPACK_IMPORTED_MODULE_1__]
    })
], SelectRegionPage);



/***/ }),

/***/ 1099:
/*!**********************************************************************************************************************!*\
  !*** ./node_modules/@ngtools/webpack/src/loaders/direct-resource.js!./src/app/select-region/select-region.page.html ***!
  \**********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar>\n    <ion-buttons slot=\"start\">\n      <ion-back-button defaultHref=\"previousUrl\"></ion-back-button>\n    </ion-buttons>\n    <ion-title>Select Region</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-searchbar placeholder=\"Search...\" [(ngModel)]=\"filterTerm\" animated=\"true\"></ion-searchbar>\n  <ion-list>\n    <ion-item button *ngFor=\"let r of Regions | filter:filterTerm\" value=\"r.id\" (click)=\"ContactClicked(r.id)\">\n     <ion-label><ion-icon name=\"send\" float-right></ion-icon>          {{r.region}}\n      </ion-label>\n    </ion-item>\n  </ion-list>\n</ion-content>\n");

/***/ }),

/***/ 9077:
/*!*******************************************************!*\
  !*** ./src/app/select-region/select-region.page.scss ***!
  \*******************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzZWxlY3QtcmVnaW9uLnBhZ2Uuc2NzcyJ9 */";

/***/ })

}]);
//# sourceMappingURL=src_app_select-region_select-region_module_ts.js.map