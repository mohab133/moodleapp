"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_h5pactivity_pages_index_index_ts"],{

/***/ 83052
/*!*********************************************************!*\
  !*** ./src/addons/mod/h5pactivity/pages/index/index.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModH5PActivityIndexPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_course_classes_main_activity_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/classes/main-activity-page */ 2138);
/* harmony import */ var _components_index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/index */ 96698);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-header */ 68273);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
 * Page that displays an H5P activity.
 */
class AddonModH5PActivityIndexPage extends _features_course_classes_main_activity_page__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleMainActivityPage {
  constructor() {
    super(...arguments);
    this.canLeaveSafely = false;
    this.activityComponent = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_index__WEBPACK_IMPORTED_MODULE_3__.AddonModH5PActivityIndexComponent);
  }
  /**
   * @inheritdoc
   */
  canLeave() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const activityComponent = _this.activityComponent();
      if (!activityComponent.playing || activityComponent.isOpeningPage || activityComponent.saveStateEnabled) {
        return true;
      }
      if (!_this.canLeaveSafely) {
        try {
          yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_4__.CoreAlerts.confirmLeaveWithChanges();
          return true;
        } catch {
          return false;
        }
      }
      return true;
    })();
  }
  /**
   * Set if this activity can be leaved safely (withow showing warning modal) if activity is finished
   * 10 seconds before.
   *
   * @param isDone the H5P activity is done.
   */
  setCanleaveSafely(isDone) {
    this.canLeaveSafely = isDone;
    if (this.remainingTimeout) {
      clearTimeout(this.remainingTimeout);
    }
    // When user finish an activity, he have 10 seconds to leave safely (without show alert).
    this.remainingTimeout = window.setTimeout(() => {
      this.canLeaveSafely = false;
    }, 10000);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    if (this.remainingTimeout) {
      clearTimeout(this.remainingTimeout);
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModH5PActivityIndexPage_BaseFactory;
    return function AddonModH5PActivityIndexPage_Factory(__ngFactoryType__) {
      return (ɵAddonModH5PActivityIndexPage_BaseFactory || (ɵAddonModH5PActivityIndexPage_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetInheritedFactory"](AddonModH5PActivityIndexPage)))(__ngFactoryType__ || AddonModH5PActivityIndexPage);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: AddonModH5PActivityIndexPage,
    selectors: [["page-addon-mod-h5pactivity-index"]],
    viewQuery: function AddonModH5PActivityIndexPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵviewQuerySignal"](ctx.activityComponent, _components_index__WEBPACK_IMPORTED_MODULE_3__.AddonModH5PActivityIndexComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵInheritDefinitionFeature"]],
    decls: 14,
    vars: 13,
    consts: [["collapsible", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "dataRetrieved", "onActivityFinish", "module", "courseId"]],
    template: function AddonModH5PActivityIndexPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](7, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](8, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ionRefresh", function AddonModH5PActivityIndexPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          let tmp_0_0;
          return (tmp_0_0 = ctx.activityComponent()) == null ? null : tmp_0_0.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](11, "ion-refresher-content", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](13, "addon-mod-h5pactivity-index", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("dataRetrieved", function AddonModH5PActivityIndexPage_Template_addon_mod_h5pactivity_index_dataRetrieved_13_listener($event) {
          return ctx.updateData($event);
        })("onActivityFinish", function AddonModH5PActivityIndexPage_Template_addon_mod_h5pactivity_index_onActivityFinish_13_listener($event) {
          return ctx.setCanleaveSafely($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        let tmp_4_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.module.id)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", (tmp_4_0 = ctx.activityComponent()) == null ? null : tmp_4_0.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](12, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("module", ctx.module)("courseId", ctx.courseId);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonBackButton, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_8__.CoreFormatTextDirective, _core_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_9__.CoreCollapsibleHeaderDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_10__.CoreContentDirective, _components_index__WEBPACK_IMPORTED_MODULE_3__.AddonModH5PActivityIndexComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_h5pactivity_pages_index_index_ts.js.map