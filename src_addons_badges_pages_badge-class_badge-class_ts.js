"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_badges_pages_badge-class_badge-class_ts"],{

/***/ 2553
/*!************************************************************!*\
  !*** ./src/addons/badges/pages/badge-class/badge-class.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonBadgesBadgeClassPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_badges__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/badges */ 70548);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_external_content__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../core/directives/external-content */ 10892);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../core/directives/link */ 23007);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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

















const _forTrack0 = ($index, $item) => $item.targetUrl;
function AddonBadgesBadgeClassPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx.name);
  }
}
function AddonBadgesBadgeClassPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "addon.badges.badgedetails"));
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "img", 7);
  }
  if (rf & 2) {
    const badgeToShow_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("url", badgeToShow_r1.image)("alt", badgeToShow_r1.name);
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const badgeToShow_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 2, "core.name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](badgeToShow_r1.name);
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](6, "core-format-text", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const badgeToShow_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 4, "addon.badges.issuername"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", badgeToShow_r1.issuer)("contextInstanceId", 0)("wsNotFiltered", true);
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](6, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const badgeToShow_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 3, "core.course"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", badgeToShow_r1.coursefullname)("contextInstanceId", badgeToShow_r1.courseid);
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const badgeToShow_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 2, "core.description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](badgeToShow_r1.description);
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Conditional_8_For_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 12)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const alignment_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("href", alignment_r2.targetUrl)("autoLogin", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](alignment_r2.targetName);
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item-group")(1, "ion-item-divider")(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterCreate"](6, AddonBadgesBadgeClassPage_Conditional_13_Conditional_8_For_7_Template, 4, 3, "ion-item", 12, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const badgeToShow_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 1, "addon.badges.alignment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeater"](badgeToShow_r1.alignment);
  }
}
function AddonBadgesBadgeClassPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item-group")(1, "ion-item", 6)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](3, AddonBadgesBadgeClassPage_Conditional_13_Conditional_3_Template, 1, 2, "img", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](4, AddonBadgesBadgeClassPage_Conditional_13_Conditional_4_Template, 7, 4, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](5, AddonBadgesBadgeClassPage_Conditional_13_Conditional_5_Template, 7, 6, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](6, AddonBadgesBadgeClassPage_Conditional_13_Conditional_6_Template, 7, 5, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](7, AddonBadgesBadgeClassPage_Conditional_13_Conditional_7_Template, 7, 4, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](8, AddonBadgesBadgeClassPage_Conditional_13_Conditional_8_Template, 8, 3, "ion-item-group");
  }
  if (rf & 2) {
    const badgeToShow_r1 = ctx;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](badgeToShow_r1.image ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](badgeToShow_r1.name ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](badgeToShow_r1.issuer ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](badgeToShow_r1.coursefullname ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](badgeToShow_r1.description ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"]((badgeToShow_r1.alignment == null ? null : badgeToShow_r1.alignment.length) ? 8 : -1);
  }
}
/**
 * Page that displays a badge class.
 */
class AddonBadgesBadgeClassPage {
  constructor() {
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute);
    this.badgeId = 0;
    this.badge = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "badge"
    }] : []));
    this.loaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "loaded"
    }] : []));
    this.badgeId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRequiredRouteNumberParam('badgeId');
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_6__.CoreTime.once(badge => {
      _services_analytics__WEBPACK_IMPORTED_MODULE_5__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_5__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_badges_get_badge',
        name: badge.name,
        data: {
          id: this.badgeId,
          category: 'badges'
        },
        url: `/badges/badgeclass.php?id=${this.badgeId}`
      });
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.fetchBadgeClass();
      _this.loaded.set(true);
    })();
  }
  /**
   * Fetch the badge class required for the view.
   */
  fetchBadgeClass() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const badge = yield _services_badges__WEBPACK_IMPORTED_MODULE_7__.AddonBadges.getBadgeClass(_this2.badgeId);
        _this2.badge.set(badge);
        _this2.logView(badge);
      } catch (message) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(message, {
          default: 'Error getting badge data.'
        });
      }
    })();
  }
  /**
   * Refresh the badge class.
   *
   * @param refresher Refresher.
   */
  refreshBadgeClass(refresher) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__.CorePromiseUtils.ignoreErrors(_services_badges__WEBPACK_IMPORTED_MODULE_7__.AddonBadges.invalidateBadgeClass(_this3.badgeId));
      yield _this3.fetchBadgeClass();
      refresher?.complete();
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonBadgesBadgeClassPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonBadgesBadgeClassPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: AddonBadgesBadgeClassPage,
    selectors: [["page-addon-badges-badge-class"]],
    decls: 14,
    vars: 11,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "imageandboxes", 3, "hideUntil"], [1, "ion-text-wrap", "ion-text-center"], ["core-external-content", "", 1, "large-avatar", 3, "url", "alt"], [1, "ion-text-wrap"], [1, "item-heading"], ["contextLevel", "system", 3, "text", "contextInstanceId", "wsNotFiltered"], ["contextLevel", "course", 3, "text", "contextInstanceId"], ["core-link", "", 1, "ion-text-wrap", 3, "href", "autoLogin"]],
    template: function AddonBadgesBadgeClassPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](6, AddonBadgesBadgeClassPage_Conditional_6_Template, 2, 1, "h1")(7, AddonBadgesBadgeClassPage_Conditional_7_Template, 3, 3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "ion-content", 2)(9, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ionRefresh", function AddonBadgesBadgeClassPage_Template_ion_refresher_ionRefresh_9_listener($event) {
          return ctx.refreshBadgeClass($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](10, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](13, AddonBadgesBadgeClassPage_Conditional_13_Template, 9, 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_5_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"]((tmp_1_0 = ctx.badge()) ? 6 : 7, tmp_1_0);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", !ctx.loaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](11, 9, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("hideUntil", ctx.loaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"]((tmp_5_0 = ctx.badge()) ? 13 : -1, tmp_5_0);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_9__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItemGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _core_directives_external_content__WEBPACK_IMPORTED_MODULE_13__.CoreExternalContentDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__.CoreFormatTextDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_15__.CoreLinkDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_16__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_badges_pages_badge-class_badge-class_ts.js.map