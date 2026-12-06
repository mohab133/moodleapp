"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_deviceinfo_deviceinfo_ts"],{

/***/ 4772
/*!*******************************************************************!*\
  !*** ./src/core/features/settings/pages/deviceinfo/deviceinfo.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSettingsDeviceInfoPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _services_local_notifications__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/local-notifications */ 51099);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_lang__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/lang */ 72881);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_pushnotifications_services_pushnotifications__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/pushnotifications/services/pushnotifications */ 70318);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/login/services/login-helper */ 82461);
/* harmony import */ var _services_sites_factory__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/sites-factory */ 30454);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_settings_constants__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @features/settings/constants */ 50395);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/link */ 23007);
/* harmony import */ var _directives_long_press__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../directives/long-press */ 77199);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_format_date__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../pipes/format-date */ 59528);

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




























function CoreSettingsDeviceInfoPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function CoreSettingsDeviceInfoPage_Conditional_15_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.gotoDevOptions());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](1, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](2, "ion-label", 8)(3, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 2, "core.settings.developeroptions"));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind3"](2, 1, ctx_r1.deviceInfo.compilationTime, "LLL Z", false));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.lastCommit);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_30_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](0, " * ");
  }
}
function CoreSettingsDeviceInfoPage_Conditional_30_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p")(1, "a", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("href", ctx_r1.deviceInfo.siteUrl, _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.siteUrl);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_30_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.siteVersion);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_30_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.siteId);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_30_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, CoreSettingsDeviceInfoPage_Conditional_30_Conditional_5_Template, 1, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, CoreSettingsDeviceInfoPage_Conditional_30_Conditional_6_Template, 3, 2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, CoreSettingsDeviceInfoPage_Conditional_30_Conditional_7_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](8, CoreSettingsDeviceInfoPage_Conditional_30_Conditional_8_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 5, "core.settings.siteinfo"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.deviceInfo.isPrefixedUrl ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.displaySiteUrl ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.deviceInfo.siteVersion ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.deviceInfo.siteId ? 8 : -1);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_31_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p")(1, "a", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("href", ctx_r1.deviceInfo.fileSystemRoot, _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵsanitizeUrl"])("autoLogin", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", ctx_r1.deviceInfo.fileSystemRoot, " ");
  }
}
function CoreSettingsDeviceInfoPage_Conditional_31_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.fileSystemRoot);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_31_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, CoreSettingsDeviceInfoPage_Conditional_31_Conditional_5_Template, 3, 3, "p")(6, CoreSettingsDeviceInfoPage_Conditional_31_Conditional_6_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.filesystemroot"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.fsClickable ? 5 : 6);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_32_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.navigatoruseragent"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.userAgent);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_33_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.navigatorlanguage"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.browserLanguage);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_34_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 3, "core.settings.currentlanguage"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate2"]("", ctx_r1.currentLangName, " ( ", ctx_r1.deviceInfo.currentLanguage, " )");
  }
}
function CoreSettingsDeviceInfoPage_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_35_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r8);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.locationhref"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.locationHref);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_36_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r9);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.displayformat"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](7, 4, "core." + ctx_r1.deviceInfo.deviceType));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_37_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r10);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.deviceos"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceOsTranslated);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_38_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r11);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.screen"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.screen);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.online"));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.offline"));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.yes"));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.no"));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_53_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r12);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.cordovaversion"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.cordovaVersion);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_54_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r13);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.cordovadeviceplatform"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.platform);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_55_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r14);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.cordovadeviceosversion"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.osVersion);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_56_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r15);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.cordovadevicemodel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.model);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_57_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r16);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.settings.cordovadeviceuuid"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.uuid);
  }
}
function CoreSettingsDeviceInfoPage_Conditional_58_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.no"));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_58_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.yes"));
  }
}
function CoreSettingsDeviceInfoPage_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_58_Template_ion_item_longPress_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r17);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label", 8)(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](7, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Conditional_58_Template_ion_item_longPress_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r17);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.copyItemInfo($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](8, "ion-label", 8)(9, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](12, CoreSettingsDeviceInfoPage_Conditional_58_Conditional_12_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](13, CoreSettingsDeviceInfoPage_Conditional_58_Conditional_13_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 5, "core.settings.pushid"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.deviceInfo.pushId);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](11, 7, "core.settings.encryptedpushsupported"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx_r1.deviceInfo.encryptedPushSupported ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.deviceInfo.encryptedPushSupported ? 13 : -1);
  }
}
/**
 * Page that displays the device information.
 */
class CoreSettingsDeviceInfoPage {
  constructor() {
    this.fsClickable = false;
    this.showDevOptions = false;
    this.displaySiteUrl = false;
    this.devOptionsClickCounter = 0;
    this.devOptionsForced = false;
    const navigator = window.navigator;
    this.deviceInfo = {
      versionName: _core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.versionname,
      versionCode: _core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.versioncode,
      compilationTime: _core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.BUILD.compilationTime || 0,
      lastCommit: _core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.BUILD.lastCommitHash || '',
      isOnline: _services_network__WEBPACK_IMPORTED_MODULE_14__.CoreNetwork.onlineSignal,
      wifiConnection: (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => _services_network__WEBPACK_IMPORTED_MODULE_14__.CoreNetwork.connectionTypeSignal() === _services_network__WEBPACK_IMPORTED_MODULE_14__.CoreNetworkConnectionType.WIFI),
      localNotifAvailable: _services_local_notifications__WEBPACK_IMPORTED_MODULE_3__.CoreLocalNotifications.isPluginAvailable() ? 'yes' : 'no',
      pushId: _features_pushnotifications_services_pushnotifications__WEBPACK_IMPORTED_MODULE_9__.CorePushNotifications.getPushId(),
      deviceType: ''
    };
    if (window.location && window.location.href) {
      const url = window.location.href;
      this.deviceInfo.locationHref = url.indexOf('#') > 0 ? url.substring(0, url.indexOf('#')) : url;
    }
    if (window.screen) {
      this.deviceInfo.screen = `${window.innerWidth}x${window.innerHeight} (${window.screen.width}x${window.screen.height})`;
    }
    if (_services_platform__WEBPACK_IMPORTED_MODULE_13__.CorePlatform.isMobile()) {
      this.deviceInfo.deviceType = _services_platform__WEBPACK_IMPORTED_MODULE_13__.CorePlatform.is('tablet') ? 'tablet' : 'phone';
      if (_services_platform__WEBPACK_IMPORTED_MODULE_13__.CorePlatform.isAndroid()) {
        this.deviceInfo.deviceOs = 'android';
        this.deviceOsTranslated = 'Android';
      } else if (_services_platform__WEBPACK_IMPORTED_MODULE_13__.CorePlatform.isIOS()) {
        this.deviceInfo.deviceOs = 'ios';
        this.deviceOsTranslated = 'iOS';
      } else {
        const matches = navigator.userAgent.match(/\(([^)]*)\)/);
        if (matches && matches.length > 1) {
          this.deviceInfo.deviceOs = matches[1];
          this.deviceOsTranslated = matches[1];
        } else {
          this.deviceInfo.deviceOs = 'unknown';
          this.deviceOsTranslated = _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.unknown');
        }
      }
    } else {
      this.deviceInfo.deviceType = 'browser';
      const matches = navigator.userAgent.match(/\(([^)]*)\)/);
      if (matches && matches.length > 1) {
        this.deviceInfo.deviceOs = matches[1];
        this.deviceOsTranslated = matches[1];
      } else {
        this.deviceInfo.deviceOs = 'unknown';
        this.deviceOsTranslated = _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.unknown');
      }
    }
    if (navigator.userAgent) {
      this.deviceInfo.userAgent = navigator.userAgent;
    }
    if (navigator.language) {
      this.deviceInfo.browserLanguage = navigator.language;
    }
    if (_singletons__WEBPACK_IMPORTED_MODULE_4__.Device.cordova) {
      this.deviceInfo.cordovaVersion = _singletons__WEBPACK_IMPORTED_MODULE_4__.Device.cordova;
    }
    if (_singletons__WEBPACK_IMPORTED_MODULE_4__.Device.platform) {
      this.deviceInfo.platform = _singletons__WEBPACK_IMPORTED_MODULE_4__.Device.platform;
    }
    if (_singletons__WEBPACK_IMPORTED_MODULE_4__.Device.version) {
      this.deviceInfo.osVersion = _singletons__WEBPACK_IMPORTED_MODULE_4__.Device.version;
    }
    if (_singletons__WEBPACK_IMPORTED_MODULE_4__.Device.model) {
      this.deviceInfo.model = _singletons__WEBPACK_IMPORTED_MODULE_4__.Device.model;
    }
    if (_singletons__WEBPACK_IMPORTED_MODULE_4__.Device.uuid) {
      this.deviceInfo.uuid = _singletons__WEBPACK_IMPORTED_MODULE_4__.Device.uuid;
    }
    const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite();
    this.deviceInfo.siteId = currentSite?.getId();
    this.deviceInfo.siteVersion = currentSite?.getInfo()?.release;
    this.asyncInit();
  }
  /**
   * Async part of the constructor.
   */
  asyncInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const lang = yield _services_lang__WEBPACK_IMPORTED_MODULE_5__.CoreLang.getCurrentLanguage();
      _this.deviceInfo.currentLanguage = lang;
      _this.currentLangName = _core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.languages[lang];
      const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite();
      const isSingleFixedSite = yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_15__.CoreLoginHelper.isSingleFixedSite();
      const sites = yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_15__.CoreLoginHelper.getAvailableSites();
      const firstUrl = isSingleFixedSite && sites[0].url;
      _this.deviceInfo.siteUrl = currentSite?.getURL() || firstUrl || undefined;
      _this.deviceInfo.isPrefixedUrl = !!sites.length;
      _this.displaySiteUrl = !!_this.deviceInfo.siteUrl && (currentSite ?? _services_sites_factory__WEBPACK_IMPORTED_MODULE_16__.CoreSitesFactory.makeUnauthenticatedSite(_this.deviceInfo.siteUrl)).shouldDisplayInformativeLinks();
      const basepath = yield _services_file__WEBPACK_IMPORTED_MODULE_6__.CoreFile.getBasePath();
      _this.deviceInfo.fileSystemRoot = basepath;
      _this.fsClickable = _services_file__WEBPACK_IMPORTED_MODULE_6__.CoreFile.usesHTMLAPI();
      const showDevOptionsOnConfig = yield _services_config__WEBPACK_IMPORTED_MODULE_10__.CoreConfig.get(CoreSettingsDeviceInfoPage.SHOW_DEV_OPTIONS, 0);
      _this.devOptionsForced = _core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.isDevOrTestingBuild();
      _this.showDevOptions = _this.devOptionsForced || showDevOptionsOnConfig == 1;
      const publicKey = _this.deviceInfo.pushId ? yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_features_pushnotifications_services_pushnotifications__WEBPACK_IMPORTED_MODULE_9__.CorePushNotifications.getPublicKey()) : undefined;
      _this.deviceInfo.encryptedPushSupported = publicKey !== undefined;
    })();
  }
  /**
   * Copies device info into the clipboard.
   */
  copyInfo() {
    _static_text__WEBPACK_IMPORTED_MODULE_17__.CoreText.copyToClipboard(JSON.stringify(this.deviceInfo));
    const deviceInfo = {
      ...this.deviceInfo,
      isOnline: this.deviceInfo.isOnline(),
      wifiConnection: this.deviceInfo.wifiConnection()
    };
    _static_text__WEBPACK_IMPORTED_MODULE_17__.CoreText.copyToClipboard(JSON.stringify(deviceInfo));
  }
  /**
   * Copies device info item into the clipboard.
   *
   * @param e Event.
   */
  copyItemInfo(e) {
    const el = e.event.target;
    const text = el?.closest('ion-item')?.textContent?.trim();
    text && _static_text__WEBPACK_IMPORTED_MODULE_17__.CoreText.copyToClipboard(text);
  }
  /**
   * 5 clicks will enable dev options.
   */
  enableDevOptions() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.devOptionsForced) {
        return;
      }
      clearTimeout(_this2.devOptionsClickTimeout);
      _this2.devOptionsClickCounter++;
      if (_this2.devOptionsClickCounter === 5) {
        if (!_this2.showDevOptions) {
          _this2.showDevOptions = true;
          yield _services_config__WEBPACK_IMPORTED_MODULE_10__.CoreConfig.set(CoreSettingsDeviceInfoPage.SHOW_DEV_OPTIONS, 1);
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_11__.CoreToasts.show({
            message: 'core.settings.youradev',
            translateMessage: true
          });
        } else {
          _this2.showDevOptions = false;
          yield _services_config__WEBPACK_IMPORTED_MODULE_10__.CoreConfig.delete(CoreSettingsDeviceInfoPage.SHOW_DEV_OPTIONS);
        }
        _this2.devOptionsClickCounter = 0;
        return;
      }
      _this2.devOptionsClickTimeout = window.setTimeout(() => {
        _this2.devOptionsClickTimeout = undefined;
        _this2.devOptionsClickCounter = 0;
      }, 500);
    })();
  }
  /**
   * Navigate to dev options.
   */
  gotoDevOptions() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.navigate(_features_settings_constants__WEBPACK_IMPORTED_MODULE_19__.CORE_SETTINGS_DEV_PAGE_NAME);
  }
  static #_ = (() => _staticBlock = () => (this.SHOW_DEV_OPTIONS = 'showDevOptions', this.ɵfac = function CoreSettingsDeviceInfoPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSettingsDeviceInfoPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵdefineComponent"]({
    type: CoreSettingsDeviceInfoPage,
    selectors: [["page-core-app-settings-deviceinfo"]],
    decls: 67,
    vars: 49,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-clipboard", "aria-hidden", "true"], [1, "list-item-limited-width"], ["button", "", 3, "detail"], [3, "longPress"], [1, "ion-text-wrap"], [1, "item-heading"], [3, "longPress", "click"], ["button", "", 3, "click", "detail"], ["name", "fas-terminal", "slot", "start", "aria-hidden", "true"], ["core-link", "", 3, "href"], ["core-link", "", 3, "href", "autoLogin"]],
    template: function CoreSettingsDeviceInfoPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](9, "ion-buttons", 2)(10, "ion-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function CoreSettingsDeviceInfoPage_Template_ion_button_click_10_listener() {
          return ctx.copyInfo();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](12, "ion-icon", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](13, "ion-content")(14, "ion-list", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](15, CoreSettingsDeviceInfoPage_Conditional_15_Template, 6, 4, "ion-item", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](16, "ion-item", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Template_ion_item_longPress_16_listener($event) {
          return ctx.copyItemInfo($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](17, "ion-label", 8)(18, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](21, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](22);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](23, "ion-item", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Template_ion_item_longPress_23_listener($event) {
          return ctx.copyItemInfo($event);
        })("click", function CoreSettingsDeviceInfoPage_Template_ion_item_click_23_listener() {
          return ctx.enableDevOptions();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](24, "ion-label", 8)(25, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](26);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](27, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](28, CoreSettingsDeviceInfoPage_Conditional_28_Template, 3, 5, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](29, CoreSettingsDeviceInfoPage_Conditional_29_Template, 2, 1, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](30, CoreSettingsDeviceInfoPage_Conditional_30_Template, 9, 7, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](31, CoreSettingsDeviceInfoPage_Conditional_31_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](32, CoreSettingsDeviceInfoPage_Conditional_32_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](33, CoreSettingsDeviceInfoPage_Conditional_33_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](34, CoreSettingsDeviceInfoPage_Conditional_34_Template, 7, 5, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](35, CoreSettingsDeviceInfoPage_Conditional_35_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](36, CoreSettingsDeviceInfoPage_Conditional_36_Template, 8, 6, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](37, CoreSettingsDeviceInfoPage_Conditional_37_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](38, CoreSettingsDeviceInfoPage_Conditional_38_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](39, "ion-item", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Template_ion_item_longPress_39_listener($event) {
          return ctx.copyItemInfo($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](40, "ion-label", 8)(41, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](42);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](43, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](44, CoreSettingsDeviceInfoPage_Conditional_44_Template, 3, 3, "p")(45, CoreSettingsDeviceInfoPage_Conditional_45_Template, 3, 3, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](46, "ion-item", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Template_ion_item_longPress_46_listener($event) {
          return ctx.copyItemInfo($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](47, "ion-label", 8)(48, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](49);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](50, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](51, CoreSettingsDeviceInfoPage_Conditional_51_Template, 3, 3, "p")(52, CoreSettingsDeviceInfoPage_Conditional_52_Template, 3, 3, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](53, CoreSettingsDeviceInfoPage_Conditional_53_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](54, CoreSettingsDeviceInfoPage_Conditional_54_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](55, CoreSettingsDeviceInfoPage_Conditional_55_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](56, CoreSettingsDeviceInfoPage_Conditional_56_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](57, CoreSettingsDeviceInfoPage_Conditional_57_Template, 7, 4, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](58, CoreSettingsDeviceInfoPage_Conditional_58_Template, 14, 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](59, "ion-item", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("longPress", function CoreSettingsDeviceInfoPage_Template_ion_item_longPress_59_listener($event) {
          return ctx.copyItemInfo($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](60, "ion-label", 8)(61, "p", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](62);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](63, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](64, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](65);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](66, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 31, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](8, 33, "core.settings.deviceinfo"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](11, 35, "core.settings.copyinfo"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.showDevOptions ? 15 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](20, 37, "core.settings.appversion"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate2"]("", ctx.deviceInfo.versionName, " (", ctx.deviceInfo.versionCode, ")");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](27, 39, "core.settings.compilationinfo"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.compilationTime ? 28 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.lastCommit ? 29 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.siteUrl ? 30 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.fileSystemRoot ? 31 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.userAgent ? 32 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.browserLanguage ? 33 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.currentLanguage ? 34 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.locationHref ? 35 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.deviceType ? 36 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.deviceOs && ctx.deviceOsTranslated ? 37 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.screen ? 38 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](43, 41, "core.settings.networkstatus"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.isOnline() ? 44 : 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](50, 43, "core.settings.wificonnection"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.wifiConnection() ? 51 : 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.cordovaVersion ? 53 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.platform ? 54 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.osVersion ? 55 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.model ? 56 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.uuid ? 57 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.deviceInfo.pushId ? 58 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](63, 45, "core.settings.localnotifavailable"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](66, 47, "core." + ctx.deviceInfo.localNotifAvailable));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_18__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonBackButton, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__.CoreFaIconDirective, _directives_link__WEBPACK_IMPORTED_MODULE_24__.CoreLinkDirective, _directives_long_press__WEBPACK_IMPORTED_MODULE_25__.CoreLongPressDirective, _directives_content__WEBPACK_IMPORTED_MODULE_26__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_27__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_28__.TranslatePipe, _pipes_format_date__WEBPACK_IMPORTED_MODULE_29__.CoreFormatDatePipe],
    styles: [".item[_ngcontent-%COMP%] {\n  -webkit-user-select: text;\n          user-select: text;\n  cursor: text;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NldHRpbmdzL3BhZ2VzL2RldmljZWluZm8vZGV2aWNlaW5mby5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0kseUJBQUE7VUFBQSxpQkFBQTtFQUNBLFlBQUE7QUFDSiIsInNvdXJjZXNDb250ZW50IjpbIi5pdGVtIHtcbiAgICB1c2VyLXNlbGVjdDogdGV4dDtcbiAgICBjdXJzb3I6IHRleHQ7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_deviceinfo_deviceinfo_ts.js.map