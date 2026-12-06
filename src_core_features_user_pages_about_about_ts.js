"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_user_pages_about_about_ts"],{

/***/ 77196
/*!*****************************************************!*\
  !*** ./src/core/features/user/pages/about/about.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreUserAboutPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader-helper */ 64847);
/* harmony import */ var _static_mimetype__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/mimetype */ 28951);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_user_profile_field_user_profile_field__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../components/user-profile-field/user-profile-field */ 11544);
/* harmony import */ var _features_user_constants__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/user/constants */ 76833);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _static_file_utils__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @static/file-utils */ 31169);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../directives/link */ 23007);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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































function CoreUserAboutPage_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function CoreUserAboutPage_Conditional_15_Conditional_4_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.changeProfilePicture());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "core.user.newpicture"));
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 10)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](3, "core-format-text", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", userInfo_r4.description)("contextInstanceId", userInfo_r4.id)("courseId", ctx_r2.courseId);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 14)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p")(6, "a", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 6, "core.user.email"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("href", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵinterpolate1"]("mailto:", userInfo_r4.email), _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵsanitizeUrl"])("autoLogin", false)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", userInfo_r4.email, " ");
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 15)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.user.address"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r2.userAddress());
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 16)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.user.city"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](userInfo_r4.city);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 17)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.user.country"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](userInfo_r4.country);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 18)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.timezone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r2.timezoneToDisplay());
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 19)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p")(6, "a", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 6, "core.user.phone1"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("href", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵinterpolate1"]("tel:", userInfo_r4.phone1), _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵsanitizeUrl"])("autoLogin", false)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", userInfo_r4.phone1, " ");
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 20)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p")(6, "a", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 6, "core.user.phone2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("href", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵinterpolate1"]("tel:", userInfo_r4.phone2), _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵsanitizeUrl"])("autoLogin", false)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", userInfo_r4.phone2, " ");
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 23)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.user.institution"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](userInfo_r4.institution);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 24)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.user.department"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](userInfo_r4.department);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 25)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "core.user.idnumber"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](userInfo_r4.idnumber);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Conditional_0_Template, 7, 4, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Conditional_1_Template, 7, 4, "ion-item", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Conditional_2_Template, 7, 4, "ion-item", 25);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.institution ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.department ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.idnumber ? 2 : -1);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item-group")(1, "ion-item-divider")(2, "ion-label")(3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_6_Template, 8, 8, "ion-item", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_7_Template, 7, 4, "ion-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](8, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_8_Template, 7, 4, "ion-item", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](9, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_9_Template, 7, 4, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](10, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_10_Template, 7, 4, "ion-item", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](11, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_11_Template, 8, 8, "ion-item", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](12, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_12_Template, 8, 8, "ion-item", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](13, CoreUserAboutPage_Conditional_15_Conditional_8_Conditional_13_Template, 3, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 9, "core.user.contact"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.email ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r2.userAddress() ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.city ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.country ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r2.timezoneToDisplay() ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.phone1 ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.phone2 ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx_r2.isCurrentUser ? 13 : -1);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_9_Conditional_6_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-badge", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function CoreUserAboutPage_Conditional_15_Conditional_9_Conditional_6_For_6_Template_ion_badge_click_0_listener() {
      const interest_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.openInterest(interest_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const interest_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", interest_r6, " ");
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 26)(1, "ion-label")(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrepeaterCreate"](5, CoreUserAboutPage_Conditional_15_Conditional_9_Conditional_6_For_6_Template, 2, 1, "ion-badge", 28, _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 1, "core.user.interests"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrepeater"](ctx_r2.interests());
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_9_core_user_profile_field_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "core-user-profile-field", 30);
  }
  if (rf & 2) {
    const field_r7 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("field", field_r7)("contextInstanceId", ctx_r2.courseId)("courseId", ctx_r2.courseId);
  }
}
function CoreUserAboutPage_Conditional_15_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item-group")(1, "ion-item-divider")(2, "ion-label")(3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, CoreUserAboutPage_Conditional_15_Conditional_9_Conditional_6_Template, 7, 3, "ion-item", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](7, CoreUserAboutPage_Conditional_15_Conditional_9_core_user_profile_field_7_Template, 1, 3, "core-user-profile-field", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 3, "core.userdetails"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r2.interests() ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", userInfo_r4.customfields);
  }
}
function CoreUserAboutPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 7)(2, "ion-label")(3, "core-user-avatar", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](4, CoreUserAboutPage_Conditional_15_Conditional_4_Template, 3, 3, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, CoreUserAboutPage_Conditional_15_Conditional_7_Template, 4, 3, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](8, CoreUserAboutPage_Conditional_15_Conditional_8_Template, 14, 11, "ion-item-group");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](9, CoreUserAboutPage_Conditional_15_Conditional_9_Template, 8, 5, "ion-item-group");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    const userInfo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("lines", userInfo_r4.description ? "none" : "full");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("user", userInfo_r4)("linkProfile", false)("checkOnline", !ctx_r2.canChangeProfilePicture);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r2.canChangeProfilePicture ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](userInfo_r4.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r4.description ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r2.hasContact() ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r2.hasDetails() ? 9 : -1);
  }
}
function CoreUserAboutPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "core-empty-box", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "core.user.detailsnotavailable"));
  }
}
/**
 * Page that displays info about a user.
 */
class CoreUserAboutPage {
  constructor() {
    this.courseId = 0;
    this.userLoaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "userLoaded"
    }] : []));
    this.hasContact = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const user = this.user();
      const timezone = this.timezoneToDisplay();
      if (!user) {
        return false;
      }
      return !!(user.email || user.phone1 || user.phone2 || user.city || user.country || !this.isCurrentUser && (user.institution || user.department || user.idnumber) || timezone || this.userAddress());
    }, ...(ngDevMode ? [{
      debugName: "hasContact"
    }] : []));
    this.userAddress = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      if (!this.isCurrentUser) {
        return;
      }
      const user = this.user();
      return user?.address;
    }, ...(ngDevMode ? [{
      debugName: "userAddress"
    }] : []));
    this.hasDetails = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const user = this.user();
      const interests = this.interests();
      return !!(interests || user?.customfields && user.customfields.length > 0);
    }, ...(ngDevMode ? [{
      debugName: "hasDetails"
    }] : []));
    this.user = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "user"
    }] : []));
    this.canChangeProfilePicture = false;
    this.interests = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const user = this.user();
      if (!user || !user.interests) {
        return;
      }
      return user.interests.split(',').map(interest => interest.trim());
    }, ...(ngDevMode ? [{
      debugName: "interests"
    }] : []));
    this.timezoneToDisplay = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const user = this.user();
      if (!user) {
        return;
      }
      const serverTimezone = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite().getStoredConfig('timezone');
      if (!serverTimezone) {
        return;
      }
      let timezone = user.timezone;
      if (timezone === _features_user_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_USER_PROFILE_SERVER_TIMEZONE) {
        timezone = serverTimezone;
      }
      if (timezone) {
        timezone = _static_time__WEBPACK_IMPORTED_MODULE_13__.CoreTime.translateLegacyTimezone(timezone);
      }
      return timezone;
    }, ...(ngDevMode ? [{
      debugName: "timezoneToDisplay"
    }] : []));
    this.isCurrentUser = false;
    this.userId = 0;
    try {
      this.site = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite();
      this.userId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('userId');
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
      return;
    }
    this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteNumberParam('courseId') || 0;
    this.isCurrentUser = this.userId === this.site.getUserId();
    this.obsProfileRefreshed = _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.on(_features_user_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_USER_PROFILE_REFRESHED, data => {
      if (!data.user || data.userId !== this.userId) {
        return;
      }
      this.user.set(data.user);
    }, this.site.getId());
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Allow to change the profile image only in the app profile page.
      _this.canChangeProfilePicture = !_this.courseId && _this.isCurrentUser && _this.site.canUploadFiles() && !_features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.isUpdatePictureDisabledInSite(_this.site);
      _this.fetchUser().finally(() => {
        _this.userLoaded.set(true);
      });
    })();
  }
  /**
   * Fetches the user data.
   */
  fetchUser() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.getProfile(_this2.userId, _this2.courseId);
        _this2.user.set(user);
        yield _this2.checkUserImageUpdated();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.user.errorloaduser')
        });
      }
    })();
  }
  /**
   * Check if current user image has changed.
   */
  checkUserImageUpdated() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.site || !_this3.site.getInfo() || !_this3.user()) {
        return;
      }
      if (!_this3.isCurrentUser || !_this3.isUserAvatarDirty()) {
        // Not current user or hasn't changed.
        return;
      }
      // The current user image received is different than the one stored in site info. Assume the image was updated.
      // Update the site info to get the right avatar in there.
      try {
        yield _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.updateSiteInfo(_this3.site.getId());
      } catch {
        // Cannot update site info. Assume the profile image is the right one.
        _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.trigger(_features_user_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_USER_PROFILE_PICTURE_UPDATED, {
          userId: _this3.userId,
          picture: _this3.user()?.profileimageurl
        }, _this3.site.getId());
      }
      if (_this3.isUserAvatarDirty()) {
        // The image is still different, this means that the good one is the one in site info.
        yield _this3.refreshUser();
      } else {
        // Now they're the same, send event to use the right avatar in the rest of the app.
        _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.trigger(_features_user_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_USER_PROFILE_PICTURE_UPDATED, {
          userId: _this3.userId,
          picture: _this3.user()?.profileimageurl
        }, _this3.site.getId());
      }
    })();
  }
  /**
   * Opens dialog to change profile picture.
   */
  changeProfilePicture() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const maxSize = -1;
      const title = _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.user.newpicture');
      const mimetypes = _static_mimetype__WEBPACK_IMPORTED_MODULE_9__.CoreMimetype.getGroupMimeInfo('image', 'mimetypes');
      let modal;
      try {
        let fileEntry = yield _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_8__.CoreFileUploaderHelper.selectFile(maxSize, false, title, mimetypes);
        const fileObject = yield _services_file__WEBPACK_IMPORTED_MODULE_19__.CoreFile.getFileObjectFromFileEntry(fileEntry);
        const image = yield _static_file_utils__WEBPACK_IMPORTED_MODULE_20__.CoreFileUtils.filetoBlob(fileObject);
        const {
          CoreViewerImageEditComponent
        } = yield __webpack_require__.e(/*! import() */ "src_core_features_viewer_components_image-edit_image-edit_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/viewer/components/image-edit/image-edit */ 55055));
        const editedImageBlob = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_18__.CoreModals.openModal({
          component: CoreViewerImageEditComponent,
          cssClass: 'core-modal-fullscreen',
          componentProps: {
            image
          }
        });
        if (editedImageBlob) {
          // Override the file entry with the edited image.
          fileEntry = yield _services_file__WEBPACK_IMPORTED_MODULE_19__.CoreFile.writeFile(fileEntry.fullPath, editedImageBlob);
        } else {
          return;
        }
        const result = yield _features_fileuploader_services_fileuploader_helper__WEBPACK_IMPORTED_MODULE_8__.CoreFileUploaderHelper.uploadFileEntry(fileEntry, true, maxSize, true, false);
        modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_12__.CoreLoadings.show('core.sending', true);
        const profileImageURL = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.changeProfilePicture(result.itemid, _this4.userId, _this4.site.getId());
        _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.trigger(_features_user_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_USER_PROFILE_PICTURE_UPDATED, {
          userId: _this4.userId,
          picture: profileImageURL
        }, _this4.site.getId());
        _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.updateSiteInfo(_this4.site.getId());
        _this4.refreshUser();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error);
      } finally {
        modal?.dismiss();
      }
    })();
  }
  /**
   * Refresh the user data.
   *
   * @param event Event.
   * @returns Promise resolved when done.
   */
  refreshUser(event) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.ignoreErrors(_features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.invalidateUserCache(_this5.userId));
      yield _this5.fetchUser();
      event?.complete();
      if (_this5.user()) {
        _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.trigger(_features_user_constants__WEBPACK_IMPORTED_MODULE_17__.CORE_USER_PROFILE_REFRESHED, {
          courseId: _this5.courseId,
          userId: _this5.userId,
          user: _this5.user()
        }, _this5.site.getId());
      }
    })();
  }
  /**
   * Check whether the user avatar is not up to date with site info.
   *
   * @returns Whether the user avatar differs from site info cache.
   */
  isUserAvatarDirty() {
    if (!this.user() || !this.site) {
      return false;
    }
    const courseAvatarUrl = this.normalizeAvatarUrl(this.user()?.profileimageurl);
    const siteAvatarUrl = this.normalizeAvatarUrl(this.site.getInfo()?.userpictureurl);
    return courseAvatarUrl !== siteAvatarUrl;
  }
  /**
   * Normalize an avatar url regardless of theme.
   *
   * Given that the default image is the only one that can be changed per theme, any other url will stay the same. Note that
   * the values returned by this function may not be valid urls, given that they are intended for string comparison.
   *
   * @param avatarUrl Avatar url.
   * @returns Normalized avatar string (may not be a valid url).
   */
  normalizeAvatarUrl(avatarUrl) {
    if (!avatarUrl) {
      return 'undefined';
    }
    if (_static_url__WEBPACK_IMPORTED_MODULE_11__.CoreUrl.isThemeImageUrl(avatarUrl, this.site?.siteUrl)) {
      return 'default';
    }
    return avatarUrl;
  }
  /**
   * Open a user interest.
   *
   * @param interest Interest name.
   */
  openInterest(interest) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.navigateToSitePath('/tag/index', {
      params: {
        tagName: interest
      }
    });
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.obsProfileRefreshed?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreUserAboutPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreUserAboutPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵdefineComponent"]({
    type: CoreUserAboutPage,
    selectors: [["page-core-user-about"]],
    decls: 17,
    vars: 15,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "48px", 3, "hideUntil"], ["icon", "fas-user", 3, "message"], [1, "ion-text-center", "core-user-profile-maininfo", "ion-text-wrap", 3, "lines"], [3, "user", "linkProfile", "checkOnline"], ["fill", "clear", 1, "edit-avatar", 3, "ariaLabel"], ["lines", "full", 1, "ion-text-wrap"], ["fill", "clear", 1, "edit-avatar", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-pen", "aria-hidden", "true"], ["contextLevel", "user", 3, "text", "contextInstanceId", "courseId"], [1, "ion-text-wrap", "core-user-email"], [1, "ion-text-wrap", "core-user-address"], [1, "ion-text-wrap", "core-user-city"], [1, "ion-text-wrap", "core-user-country"], [1, "ion-text-wrap", "core-user-timezone"], [1, "ion-text-wrap", "core-user-phone1"], [1, "ion-text-wrap", "core-user-phone2"], [1, "item-heading"], ["core-link", "", 1, "core-anchor", 3, "href", "autoLogin", "showBrowserWarning"], [1, "ion-text-wrap", "core-user-institution"], [1, "ion-text-wrap", "core-user-department"], [1, "ion-text-wrap", "core-user-idnumber"], [1, "ion-text-wrap", "core-user-profile-interests"], ["contextLevel", "course", 3, "field", "contextInstanceId", "courseId", 4, "ngFor", "ngForOf"], ["role", "link"], ["role", "link", 3, "click"], ["contextLevel", "course", 3, "field", "contextInstanceId", "courseId"]],
    template: function CoreUserAboutPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](9, "ion-content", 2)(10, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ionRefresh", function CoreUserAboutPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.refreshUser($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](11, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](13, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵdeclareLet"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](15, CoreUserAboutPage_Conditional_15_Template, 10, 9, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](16, CoreUserAboutPage_Conditional_16_Template, 2, 3, "core-empty-box", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 8, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](8, 10, "core.user.profile"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("disabled", !ctx.userLoaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](12, 12, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("hideUntil", ctx.userLoaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        const userInfo_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵstoreLet"](ctx.user());
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](userInfo_r8 ? 15 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!userInfo_r8 || !ctx.hasContact() && !ctx.hasDetails() && !userInfo_r8.description ? 16 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_15__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItemGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_24__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_25__.CoreLoadingComponent, _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_26__.CoreUserAvatarComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_27__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_28__.CoreFormatTextDirective, _directives_link__WEBPACK_IMPORTED_MODULE_29__.CoreLinkDirective, _directives_content__WEBPACK_IMPORTED_MODULE_30__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_31__.CoreUpdateNonReactiveAttributesDirective, _components_user_profile_field_user_profile_field__WEBPACK_IMPORTED_MODULE_16__.CoreUserProfileFieldComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .core-user-profile-maininfo[_ngcontent-%COMP%] {\n  padding-top: 16px;\n}\n[_nghost-%COMP%]   .core-user-profile-maininfo[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  margin-top: 0px;\n}\n[_nghost-%COMP%]   .core-user-profile-maininfo[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin-top: 10px;\n}\n[_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%] {\n  --core-avatar-size: var(--core-large-avatar-size);\n  --contact-status-size: 24px;\n  --margin-end-on-item: 0px;\n  --margin-vertical-on-item: 0px;\n}\n[_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%]   .contact-status[_ngcontent-%COMP%] {\n  right: calc(50% - 12px - var(--core-avatar-size) / 2) !important;\n}\n[_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%]   .edit-avatar[_ngcontent-%COMP%] {\n  position: absolute;\n  right: calc(50% - 24px - var(--core-avatar-size) / 2);\n  bottom: -12px;\n}\n[dir=rtl]   [_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%]   .edit-avatar[_ngcontent-%COMP%] {\n  left: 0;\n  right: unset;\n}\n[_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%]   .edit-avatar[_ngcontent-%COMP%]::part(native) {\n  border-radius: 50%;\n  background: var(--ion-item-background);\n}\n[_nghost-%COMP%]   h2[_ngcontent-%COMP%] {\n  font: var(--mdl-typography-heading2-font);\n}\n[_nghost-%COMP%]   h3[_ngcontent-%COMP%] {\n  font: var(--mdl-typography-heading4-font);\n}\n[_nghost-%COMP%]   .core-user-profile-interests[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%] {\n  cursor: pointer;\n  margin-left: 4px;\n  margin-right: 4px;\n}\n\n[dir=rtl][_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%]   .edit-avatar[_ngcontent-%COMP%], [dir=rtl]   [_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%]   .edit-avatar[_ngcontent-%COMP%] {\n  left: -24px;\n  right: unset;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3VzZXIvcGFnZXMvYWJvdXQvYWJvdXQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNJLGlCQUFBO0FBQVI7QUFDUTtFQUNJLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtBQUNaO0FBQ1k7RUFDSSxnQkFBQTtBQUNoQjtBQUdJO0VBQ0ksaURBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsOEJBQUE7QUFEUjtBQUdRO0VBQ0ksZ0VBQUE7QUFEWjtBQUlRO0VBQ0ksa0JBQUE7RUFDQSxxREFBQTtFQUNBLGFBQUE7QUFGWjtBQUlZO0VBQ0ksT0FBQTtFQUNBLFlBQUE7QUFGaEI7QUFJWTtFQUNJLGtCQUFBO0VBQ0Esc0NBQUE7QUFGaEI7QUFPSTtFQUNJLHlDQUFBO0FBTFI7QUFPSTtFQUNJLHlDQUFBO0FBTFI7QUFRUTtFQUNJLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGlCQUFBO0FBTlo7O0FBWUE7RUFDSSxXQUFBO0VBQ0EsWUFBQTtBQVRKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIC5jb3JlLXVzZXItcHJvZmlsZS1tYWluaW5mbyB7XG4gICAgICAgIHBhZGRpbmctdG9wOiAxNnB4O1xuICAgICAgICBpb24tbGFiZWwge1xuICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgbWFyZ2luLXRvcDogMHB4O1xuXG4gICAgICAgICAgICBoMiB7XG4gICAgICAgICAgICAgICAgbWFyZ2luLXRvcDogMTBweDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICBjb3JlLXVzZXItYXZhdGFyIHtcbiAgICAgICAgLS1jb3JlLWF2YXRhci1zaXplOiB2YXIoLS1jb3JlLWxhcmdlLWF2YXRhci1zaXplKTtcbiAgICAgICAgLS1jb250YWN0LXN0YXR1cy1zaXplOiAyNHB4O1xuICAgICAgICAtLW1hcmdpbi1lbmQtb24taXRlbTogMHB4O1xuICAgICAgICAtLW1hcmdpbi12ZXJ0aWNhbC1vbi1pdGVtOiAwcHg7XG5cbiAgICAgICAgLmNvbnRhY3Qtc3RhdHVzIHtcbiAgICAgICAgICAgIHJpZ2h0OiBjYWxjKDUwJSAtIDEycHggLSB2YXIoLS1jb3JlLWF2YXRhci1zaXplKSAvIDIpICFpbXBvcnRhbnQ7XG4gICAgICAgIH1cblxuICAgICAgICAuZWRpdC1hdmF0YXIge1xuICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgcmlnaHQ6IGNhbGMoNTAlIC0gMjRweCAtIHZhcigtLWNvcmUtYXZhdGFyLXNpemUpIC8gMik7XG4gICAgICAgICAgICBib3R0b206IC0xMnB4O1xuXG4gICAgICAgICAgICA6aG9zdC1jb250ZXh0KFtkaXI9XCJydGxcIl0pICYge1xuICAgICAgICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgICAgICAgcmlnaHQ6IHVuc2V0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgJjo6cGFydChuYXRpdmUpIHtcbiAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgICAgICAgICAgICAgYmFja2dyb3VuZDogdmFyKC0taW9uLWl0ZW0tYmFja2dyb3VuZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBoMiB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmcyLWZvbnQpO1xuICAgIH1cbiAgICBoMyB7XG4gICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWhlYWRpbmc0LWZvbnQpO1xuICAgIH1cbiAgICAuY29yZS11c2VyLXByb2ZpbGUtaW50ZXJlc3RzIHtcbiAgICAgICAgaW9uLWJhZGdlIHtcbiAgICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgICAgIG1hcmdpbi1sZWZ0OiA0cHg7XG4gICAgICAgICAgICBtYXJnaW4tcmlnaHQ6IDRweDtcbiAgICAgICAgfVxuICAgIH1cblxufVxuXG46aG9zdC1jb250ZXh0KFtkaXI9XCJydGxcIl0pIGNvcmUtdXNlci1hdmF0YXIgLmVkaXQtYXZhdGFyIHtcbiAgICBsZWZ0OiAtMjRweDtcbiAgICByaWdodDogdW5zZXQ7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_user_pages_about_about_ts.js.map