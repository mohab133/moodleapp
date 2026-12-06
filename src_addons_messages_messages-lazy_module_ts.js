"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_messages_messages-lazy_module_ts"],{

/***/ 88440
/*!*****************************************************!*\
  !*** ./src/addons/messages/messages-lazy.module.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonMessagesLazyModule)
/* harmony export */ });
/* harmony import */ var _app_app_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/app/app-routing.module */ 94114);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/mainmenu/mainmenu-tab-routing.module */ 42858);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./constants */ 40152);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;
// (C) Copyright 2015 Moodle Pty Ltd.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.







/**
 * Build module routes.
 *
 * @param injector Injector.
 * @returns Routes.
 */
function buildRoutes(injector) {
  const discussionRoutes = [{
    path: 'discussion/user/:userId',
    loadComponent: () => __webpack_require__.e(/*! import() */ "src_addons_messages_pages_discussion_discussion_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/discussion/discussion */ 42399))
  }, {
    path: 'discussion/:conversationId',
    loadComponent: () => __webpack_require__.e(/*! import() */ "src_addons_messages_pages_discussion_discussion_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/discussion/discussion */ 42399))
  }];
  const mobileRoutes = [{
    path: 'contacts',
    loadComponent: () => __webpack_require__.e(/*! import() */ "src_addons_messages_pages_contacts_contacts_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/contacts/contacts */ 20685))
  }, {
    path: 'group-conversations',
    data: {
      mainMenuTabRoot: _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MESSAGES_PAGE_NAME
    },
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_mainmenu_components_user-menu-button_user-menu-button_ts-src_core_f-c19cf4"), __webpack_require__.e("src_addons_messages_pages_group-conversations_group-conversations_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/group-conversations/group-conversations */ 59933))
  }, {
    path: 'search',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_search_components_search-box_search-box_ts"), __webpack_require__.e("src_addons_messages_pages_search_search_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/search/search */ 37047))
  }].reduce((routes, mobileRoute) => [...routes, mobileRoute, ...discussionRoutes.map(discussionRoute => ({
    ...discussionRoute,
    path: `${mobileRoute.path}/${discussionRoute.path}`
  }))], []);
  const tabletRoutes = [{
    path: 'contacts',
    loadComponent: () => __webpack_require__.e(/*! import() */ "src_addons_messages_pages_contacts_contacts_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/contacts/contacts */ 20685)),
    loadChildren: () => discussionRoutes
  }, {
    path: 'group-conversations',
    data: {
      mainMenuTabRoot: _constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MESSAGES_PAGE_NAME
    },
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_mainmenu_components_user-menu-button_user-menu-button_ts-src_core_f-c19cf4"), __webpack_require__.e("src_addons_messages_pages_group-conversations_group-conversations_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/group-conversations/group-conversations */ 59933)),
    loadChildren: () => discussionRoutes
  }, {
    path: 'search',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_search_components_search-box_search-box_ts"), __webpack_require__.e("src_addons_messages_pages_search_search_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/search/search */ 37047)),
    loadChildren: () => discussionRoutes
  }];
  return [...(0,_app_app_routing_module__WEBPACK_IMPORTED_MODULE_0__.conditionalRoutes)(mobileRoutes, () => _services_screen__WEBPACK_IMPORTED_MODULE_4__.CoreScreen.isMobile), ...(0,_app_app_routing_module__WEBPACK_IMPORTED_MODULE_0__.conditionalRoutes)(tabletRoutes, () => _services_screen__WEBPACK_IMPORTED_MODULE_4__.CoreScreen.isTablet), ...discussionRoutes, {
    path: 'message-settings',
    loadComponent: () => __webpack_require__.e(/*! import() */ "src_addons_messages_pages_settings_settings_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/settings/settings */ 34445))
  }, ...(0,_features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_3__.buildTabMainRoutes)(injector, {
    redirectTo: 'group-conversations',
    pathMatch: 'full'
  })];
}
class AddonMessagesLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonMessagesLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonMessagesLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: AddonMessagesLazyModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
    providers: [{
      provide: _angular_router__WEBPACK_IMPORTED_MODULE_2__.ROUTES,
      multi: true,
      deps: [_angular_core__WEBPACK_IMPORTED_MODULE_1__.Injector],
      useFactory: buildRoutes
    }]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_messages_messages-lazy_module_ts.js.map