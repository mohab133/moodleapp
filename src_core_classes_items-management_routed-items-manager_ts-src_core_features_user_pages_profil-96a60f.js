"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_classes_items-management_routed-items-manager_ts-src_core_features_user_pages_profil-96a60f"],{

/***/ 95990
/*!*******************************************************************!*\
  !*** ./src/core/classes/items-management/routed-items-manager.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRoutedItemsManager: () => (/* binding */ CoreRoutedItemsManager)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./items-manager */ 42022);
/* harmony import */ var _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./routed-items-manager-sources-tracker */ 83696);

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
 * Helper to manage a collection of items in a page.
 */
class CoreRoutedItemsManager extends _items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreItemsManager {
  /**
   * @inheritdoc
   */
  setSource(newSource) {
    if (this.source) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.removeReference(this.source.instance, this);
    }
    if (newSource) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.addReference(newSource, this);
    }
    super.setSource(newSource);
  }
  /**
   * Get the path of the selected item.
   *
   * @param route Page route, if any.
   * @returns Path of the selected item.
   */
  getSelectedItemPath(route) {
    if (!route) {
      return null;
    }
    return this.getSelectedItemPathFromRoute(route);
  }
  /**
   * Update the selected item given the current route.
   *
   * @param route Current route.
   */
  updateSelectedItem(route = null) {
    route = route ?? this.getCurrentPageRoute() ?? null;
    const selectedItemPath = this.getSelectedItemPath(route);
    const selectedItem = selectedItemPath ? this.itemsMap?.[selectedItemPath] ?? null : null;
    this.setSelectedItem(selectedItem);
  }
  /**
   * Navigate to an item in the collection.
   *
   * @param item Item.
   * @param options Navigation options.
   */
  navigateToItem(_x) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (item, options = {}) {
      // Get current route in the page.
      const route = _this.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If this item is already selected, do nothing.
      const itemPath = _this.getSource().getItemPath(item);
      const selectedItemPath = _this.getSelectedItemPath(route);
      if (selectedItemPath === itemPath) {
        return;
      }
      // Navigate to item.
      const params = _this.getSource().getItemQueryParams(item);
      const pathPrefix = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(pathPrefix + itemPath, {
        params,
        ...options
      });
    }).apply(this, arguments);
  }
  /**
   * Navigate to the index page.
   *
   * @param options Navigation options.
   */
  navigateToIndex() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}) {
      // Get current route in the page.
      const route = _this2.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If the current page is already the index, do nothing.
      const selectedItemPath = _this2.getSelectedItemPath(route);
      if (selectedItemPath === null) {
        return;
      }
      // Navigate to index.
      const indexPath = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(indexPath, options);
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  onSourceItemsUpdated(items) {
    super.onSourceItemsUpdated(items);
    const selectedItem = this.selectedItem;
    if (selectedItem !== null && items.some(item => item === selectedItem)) {
      return;
    }
    this.updateSelectedItem();
  }
  /**
   * @inheritdoc
   */
  getItemId(item) {
    return this.getSource().getItemPath(item);
  }
}

/***/ },

/***/ 24800
/*!*********************************************************!*\
  !*** ./src/core/features/user/pages/profile/profile.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreUserProfilePage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _features_user_services_user_helper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/user/services/user-helper */ 41131);
/* harmony import */ var _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/user/services/user-delegate */ 5784);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
/* harmony import */ var _features_user_classes_participants_source__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/user/classes/participants-source */ 32379);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_user_constants__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @features/user/constants */ 76833);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_collapsible_header__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../directives/collapsible-header */ 68273);
/* harmony import */ var _directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../directives/swipe-navigation */ 28988);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_time_ago__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../pipes/time-ago */ 93453);
/* harmony import */ var _pipes_times__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../pipes/times */ 14028);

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



































const _c0 = a0 => ["core-user-profile-handler", a0];
const _c1 = a0 => ["ion-text-wrap", "core-user-profile-handler", a0];
const _c2 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.name;
function CoreUserProfilePage_For_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](3, "ion-skeleton-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](5, "ion-skeleton-text", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](3, 3, "core.user.roles"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](5, 5, "core.labelsep"), " ", ctx_r1.rolesFormatted(), " ");
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "coreTimeAgo");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](3);
    const userInfo_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, userInfo_r3.lastaccess));
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.never"), " ");
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "p")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](4, CoreUserProfilePage_Conditional_34_Conditional_7_Conditional_4_Template, 3, 3, "span")(5, CoreUserProfilePage_Conditional_34_Conditional_7_Conditional_5_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    const userInfo_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](3, 2, "core.lastaccess"), ": ");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](userInfo_r3.lastaccess ? 4 : 5);
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_1_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "ion-icon", 24);
  }
  if (rf & 2) {
    const handler_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("name", handler_r5.icon);
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_1_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_1_For_3_Template_ion_button_click_0_listener($event) {
      const handler_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.handlerClicked($event, handler_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_1_For_3_Conditional_2_Template, 1, 1, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpureFunction1"](9, _c0, handler_r5.class));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 5, handler_r5.title));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](handler_r5.icon ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 7, handler_r5.title), " ");
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item")(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeaterCreate"](2, CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_1_For_3_Template, 5, 11, "ion-button", 22, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
    const bHandlers_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeater"](bHandlers_r6);
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](1, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 1, "core.loading"));
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](1, CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_1_Template, 4, 0, "ion-item")(2, CoreUserProfilePage_Conditional_34_Conditional_9_Conditional_2_Template, 3, 3, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    const bHandlers_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](bHandlers_r6.length ? 1 : 2);
  }
}
function CoreUserProfilePage_Conditional_34_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 21)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](3, 1, "core.loading"));
  }
}
function CoreUserProfilePage_Conditional_34_For_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-dynamic-component", 25);
  }
  if (rf & 2) {
    const handler_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("component", handler_r7.component)("data", handler_r7.componentData);
  }
}
function CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "ion-icon", 24);
  }
  if (rf & 2) {
    const handler_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("name", handler_r7.icon);
  }
}
function CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind2"](2, 1, handler_r7.badgeA11yText, _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpureFunction1"](4, _c2, handler_r7.badge)), " ");
  }
}
function CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "ion-spinner", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.loading"));
  }
}
function CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-badge", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_7_Conditional_2_Template, 3, 6, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](3, CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_7_Conditional_3_Template, 2, 3, "ion-spinner", 31);
  }
  if (rf & 2) {
    const handler_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hidden", handler_r7.loading || !handler_r7.badge);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", handler_r7.badge, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](handler_r7.badge && handler_r7.badgeA11yText ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](handler_r7.loading ? 3 : -1);
  }
}
function CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Template_ion_item_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r8);
      const handler_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]().$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.handlerClicked($event, handler_r7));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_2_Template, 1, 1, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](3, "ion-label")(4, "p", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](7, CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Conditional_7_Template, 4, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpureFunction1"](12, _c1, handler_r7.class));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hidden", handler_r7.hidden)("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 8, handler_r7.title));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](handler_r7.icon ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](6, 10, handler_r7.title));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](handler_r7.showBadge ? 7 : -1);
  }
}
function CoreUserProfilePage_Conditional_34_For_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](0, CoreUserProfilePage_Conditional_34_For_12_Conditional_0_Template, 1, 2, "core-dynamic-component", 25)(1, CoreUserProfilePage_Conditional_34_For_12_Conditional_1_Template, 8, 14, "ion-item", 26);
  }
  if (rf & 2) {
    const handler_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"]("component" in handler_r7 ? 0 : 1);
  }
}
function CoreUserProfilePage_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](2, "core-user-avatar", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](3, "ion-label")(4, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](6, CoreUserProfilePage_Conditional_34_Conditional_6_Template, 6, 7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](7, CoreUserProfilePage_Conditional_34_Conditional_7_Template, 6, 4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdeclareLet"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](9, CoreUserProfilePage_Conditional_34_Conditional_9_Template, 3, 1, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](10, CoreUserProfilePage_Conditional_34_Conditional_10_Template, 4, 3, "ion-item", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeaterCreate"](11, CoreUserProfilePage_Conditional_34_For_12_Template, 2, 1, null, null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    const userInfo_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵreadContextLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("user", userInfo_r3)("linkProfile", false)("checkOnline", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](userInfo_r3.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r1.rolesFormatted() ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](userInfo_r3.lastaccess !== undefined ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    const bHandlers_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵstoreLet"](ctx_r1.buttonHandlers());
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](bHandlers_r9.length || ctx_r1.isLoadingHandlers() ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r1.isLoadingHandlers() ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeater"](ctx_r1.listItemHandlers());
  }
}
function CoreUserProfilePage_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-empty-box", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.user.detailsnotavailable"));
  }
}
function CoreUserProfilePage_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "core-empty-box", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](1, "ion-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](2, "h5");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 2, "core.user.limitedprofile"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](7, 4, "core.user.privateprofiledetails"));
  }
}
function CoreUserProfilePage_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-empty-box", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.userdeleted"));
  }
}
function CoreUserProfilePage_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-empty-box", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.usersuspended"));
  }
}
function CoreUserProfilePage_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-empty-box", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](1, 1, "core.notenrolledprofile"));
  }
}
class CoreUserProfilePage {
  constructor() {
    var _this = this;
    this.dynamicComponents = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChildren)(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_22__.CoreDynamicComponent, ...(ngDevMode ? [{
      debugName: "dynamicComponents"
    }] : []));
    this.userLoaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "userLoaded"
    }] : []));
    this.isLoadingHandlers = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "isLoadingHandlers"
    }] : []));
    this.user = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "user"
    }] : []));
    this.isDeleted = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "isDeleted"
    }] : []));
    this.isSuspended = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "isSuspended"
    }] : []));
    this.isEnrolled = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(true, ...(ngDevMode ? [{
      debugName: "isEnrolled"
    }] : []));
    this.cannotViewProfile = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "cannotViewProfile"
    }] : []));
    this.rolesFormatted = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.computed)(() => {
      const user = this.user();
      if (!user) {
        return '';
      }
      return 'roles' in user ? _features_user_services_user_helper__WEBPACK_IMPORTED_MODULE_8__.CoreUserHelper.formatRoleList(user.roles) : '';
    }, ...(ngDevMode ? [{
      debugName: "rolesFormatted"
    }] : []));
    this.listItemHandlers = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)([], ...(ngDevMode ? [{
      debugName: "listItemHandlers"
    }] : []));
    this.buttonHandlers = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)([], ...(ngDevMode ? [{
      debugName: "buttonHandlers"
    }] : []));
    this.users = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "users"
    }] : []));
    this.route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_1__.ActivatedRoute);
    this.obsProfileRefreshed = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_features_user_constants__WEBPACK_IMPORTED_MODULE_21__.CORE_USER_PROFILE_REFRESHED, data => {
      if (!data.user || data.userId !== this.userId) {
        return;
      }
      this.user.set(data.user);
    }, _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId());
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_16__.CoreTime.once(/*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (user) {
        try {
          yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_7__.CoreUser.logView(_this.userId, _this.courseId);
        } catch (error) {
          _this.isDeleted.set(error?.errorcode === 'userdeleted' || error?.errorcode === 'wsaccessuserdeleted');
          _this.isSuspended.set(error?.errorcode === 'wsaccessusersuspended');
          _this.isEnrolled.set(error?.errorcode !== 'notenrolledprofile');
        }
        let extraParams = '';
        if (_this.userId !== _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteUserId()) {
          const isCourseProfile = _this.courseId && _this.courseId !== _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteHomeId();
          extraParams = `?id=${_this.userId}` + (isCourseProfile ? `&course=${_this.courseId}` : '');
        }
        _services_analytics__WEBPACK_IMPORTED_MODULE_17__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_17__.CoreAnalyticsEventType.VIEW_ITEM,
          ws: 'core_user_view_user_profile',
          name: user.fullname + ': ' + _singletons__WEBPACK_IMPORTED_MODULE_18__.Translate.instant('core.publicprofile'),
          data: {
            id: _this.userId,
            courseid: _this.courseId || undefined,
            category: 'user'
          },
          url: `/user/profile.php${extraParams}`
        });
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.site = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getRequiredCurrentSite();
        _this2.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.getRouteNumberParam('courseId');
        _this2.userId = _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.getRequiredRouteNumberParam('userId');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.back();
        return;
      }
      if (_this2.courseId === _this2.site.getSiteHomeId()) {
        // Get site profile.
        _this2.courseId = undefined;
      }
      if (_this2.courseId && _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.getRouteData(_this2.route).swipeManagerSource === 'participants') {
        const search = _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.getRouteParam('search');
        const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_15__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_features_user_classes_participants_source__WEBPACK_IMPORTED_MODULE_14__.CoreUserParticipantsSource, [_this2.courseId, search]);
        const users = new CoreUserSwipeItemsManager(source);
        _this2.users.set(users);
        users.start();
      }
      try {
        yield _this2.fetchUser();
      } finally {
        _this2.userLoaded.set(true);
      }
    })();
  }
  /**
   * Fetches the user and updates the view.
   */
  fetchUser() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_7__.CoreUser.getProfile(_this3.userId, _this3.courseId);
        _this3.user.set(user);
        // If there's already a subscription, unsubscribe because we'll get a new one.
        _this3.subscription?.unsubscribe();
        const context = _this3.courseId ? _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserDelegateContext.COURSE : _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserDelegateContext.SITE;
        const defaultComponentData = {
          user: _this3.user(),
          context,
          courseId: _this3.courseId
        };
        _this3.subscription = _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserDelegate.getProfileHandlersFor(user, context, _this3.courseId).subscribe(handlers => {
          const listItemHandlers = [];
          const buttonHandlers = [];
          handlers.forEach(handler => {
            switch (handler.type) {
              case _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserProfileHandlerType.BUTTON:
                buttonHandlers.push({
                  name: handler.name,
                  ...handler.data
                });
                break;
              case _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserProfileHandlerType.LIST_ACCOUNT_ITEM:
                // Discard this for now.
                break;
              case _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserProfileHandlerType.LIST_ITEM:
              default:
                listItemHandlers.push({
                  name: handler.name,
                  ...handler.data,
                  componentData: 'componentData' in handler.data ? {
                    ...defaultComponentData,
                    ...(handler.data.componentData || {})
                  } : undefined
                });
                break;
            }
          });
          _this3.listItemHandlers.set(listItemHandlers);
          _this3.buttonHandlers.set(buttonHandlers);
          _this3.isLoadingHandlers.set(!_features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserDelegate.areHandlersLoaded(user.id, context, _this3.courseId));
        });
        _this3.logView(user);
      } catch (error) {
        if (error instanceof _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_23__.CoreWSError && error?.errorcode === 'cannotviewprofile') {
          _this3.subscription?.unsubscribe();
          _this3.subscription = undefined;
          _this3.user.set(undefined);
          _this3.isLoadingHandlers.set(false);
          _this3.cannotViewProfile.set(true);
          return;
        }
        // Error is null for deleted users, do not show the modal.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
      }
    })();
  }
  /**
   * Refresh the user.
   *
   * @param event Event.
   */
  refreshUser(event) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(Promise.all([_features_user_services_user__WEBPACK_IMPORTED_MODULE_7__.CoreUser.invalidateUserCache(_this4.userId), _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_12__.CoreCourses.invalidateUserNavigationOptions(), _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_12__.CoreCourses.invalidateUserAdministrationOptions(), ...(_this4.dynamicComponents()?.map(component => Promise.resolve(component.callComponentMethod('invalidateContent'))) || [])]));
      yield _this4.fetchUser();
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.allPromisesIgnoringErrors(_this4.dynamicComponents()?.map(component => Promise.resolve(component.callComponentMethod('reloadContent'))));
      event?.complete();
      if (_this4.user()) {
        _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.trigger(_features_user_constants__WEBPACK_IMPORTED_MODULE_21__.CORE_USER_PROFILE_REFRESHED, {
          courseId: _this4.courseId,
          userId: _this4.userId,
          user: _this4.user()
        }, _this4.site?.getId());
      }
    })();
  }
  /**
   * A handler was clicked.
   *
   * @param event Click event.
   * @param handler Handler that was clicked.
   */
  handlerClicked(event, handler) {
    const user = this.user();
    if (!user) {
      return;
    }
    const context = this.courseId ? _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserDelegateContext.COURSE : _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreUserDelegateContext.SITE;
    handler.action(event, user, context, this.courseId);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.users()?.destroy();
    this.subscription?.unsubscribe();
    this.obsProfileRefreshed.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreUserProfilePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreUserProfilePage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineComponent"]({
    type: CoreUserProfilePage,
    selectors: [["page-core-user-profile"]],
    viewQuery: function CoreUserProfilePage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵviewQuerySignal"](ctx.dynamicComponents, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_22__.CoreDynamicComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵqueryAdvance"]();
      }
    },
    decls: 40,
    vars: 24,
    consts: [["collapsible", ""], ["slot", "start"], [3, "text"], [1, "limited-width", 3, "core-swipe-navigation"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "free", 3, "hideUntil"], ["loading-placeholder", "", 1, "ion-padding", "list-item-limited-width"], ["slot", "start", 2, "width", "80px", "height", "80px"], [3, "animated"], [2, "width", "80%", 3, "animated"], [2, "width", "70%", 3, "animated"], [2, "width", "30%", 3, "animated"], [2, "width", "60%", 3, "animated"], [1, "ion-margin", 2, "width", "100%", "height", "44px", 3, "animated"], ["icon", "far-user", 3, "message"], [1, "limited-profile"], [2, "width", "100%", 3, "animated"], ["collapsible", "", 1, "core-user-profile-maininfo", "ion-text-wrap"], ["slot", "start", 3, "user", "linkProfile", "checkOnline"], [1, "core-user-communication-handlers"], [1, "ion-text-center", "core-loading-handlers"], ["expand", "block", "size", "default", 3, "class"], ["expand", "block", "size", "default", 3, "click"], ["slot", "start", "aria-hidden", "true", 3, "name"], [3, "component", "data"], ["button", "", 3, "class", "hidden", "detail"], ["button", "", 3, "click", "hidden", "detail"], [1, "item-heading"], ["slot", "end", "aria-hidden", "true", 3, "hidden"], [1, "sr-only"], ["slot", "end"], ["aria-hidden", "true", "slot", "icon-only", "name", "fas-circle-info"]],
    template: function CoreUserProfilePage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdeclareLet"](0);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](1, "ion-header", 0)(2, "ion-toolbar")(3, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](4, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](6, "ion-title")(7, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](9, "ion-content", 3)(10, "ion-refresher", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("ionRefresh", function CoreUserProfilePage_Template_ion_refresher_ionRefresh_10_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx.refreshUser($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](11, "ion-refresher-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](13, "core-loading", 6)(14, "ion-list", 7)(15, "ion-item")(16, "ion-avatar", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](17, "ion-skeleton-text", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](18, "ion-label")(19, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](20, "ion-skeleton-text", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](21, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](22, "ion-skeleton-text", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](23, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](24, "ion-skeleton-text", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](25, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](26, "ion-skeleton-text", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](27, "ion-item")(28, "ion-label");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](29, "ion-skeleton-text", 14)(30, "ion-skeleton-text", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeaterCreate"](31, CoreUserProfilePage_For_32_Template, 6, 2, "ion-item", null, _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeaterTrackByIdentity"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](33, "coreTimes");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](34, CoreUserProfilePage_Conditional_34_Template, 13, 9, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](35, CoreUserProfilePage_Conditional_35_Template, 2, 3, "core-empty-box", 15)(36, CoreUserProfilePage_Conditional_36_Template, 8, 6, "core-empty-box", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](37, CoreUserProfilePage_Conditional_37_Template, 2, 3, "core-empty-box", 15)(38, CoreUserProfilePage_Conditional_38_Template, 2, 3, "core-empty-box", 15)(39, CoreUserProfilePage_Conditional_39_Template, 2, 3, "core-empty-box", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        const userInfo_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵstoreLet"](ctx.user());
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](5, 18, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](userInfo_r10 == null ? null : userInfo_r10.fullname);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("core-swipe-navigation", ctx.users());
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("disabled", !ctx.userLoaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](12, 20, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hideUntil", ctx.userLoaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("animated", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrepeater"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](33, 22, 15));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](userInfo_r10 && !ctx.isDeleted() && ctx.isEnrolled() ? 34 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](!userInfo_r10 && !ctx.isDeleted() && ctx.isEnrolled() && !ctx.cannotViewProfile() ? 35 : ctx.cannotViewProfile() ? 36 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx.isDeleted() ? 37 : ctx.isSuspended() ? 38 : !ctx.isEnrolled() ? 39 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_20__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonAvatar, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonSkeletonText, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBackButton, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_22__.CoreDynamicComponent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_26__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_27__.CoreLoadingComponent, _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_28__.CoreUserAvatarComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_29__.CoreFaIconDirective, _directives_collapsible_header__WEBPACK_IMPORTED_MODULE_30__.CoreCollapsibleHeaderDirective, _directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_31__.CoreSwipeNavigationDirective, _directives_content__WEBPACK_IMPORTED_MODULE_32__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__.TranslatePipe, _pipes_time_ago__WEBPACK_IMPORTED_MODULE_35__.CoreTimeAgoPipe, _pipes_times__WEBPACK_IMPORTED_MODULE_36__.CoreTimesPipe],
    styles: ["[_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%] {\n  --core-avatar-size: var(--core-large-avatar-size);\n  --contact-status-size: 24px;\n  --margin-end-on-item: 16px;\n}\n[_nghost-%COMP%]   core-user-avatar[_ngcontent-%COMP%]   .contact-status[_ngcontent-%COMP%] {\n  right: calc(50% - 12px - var(--core-avatar-size) / 2) !important;\n}\n[_nghost-%COMP%]   .limited-profile[_ngcontent-%COMP%] {\n  margin: 1rem;\n}\n[_nghost-%COMP%]   .limited-profile[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  margin-bottom: 1rem;\n}\n[_nghost-%COMP%]   .limited-profile[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 0;\n}\n[_nghost-%COMP%]   .limited-profile[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3VzZXIvcGFnZXMvcHJvZmlsZS9wcm9maWxlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSxpREFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7QUFBUjtBQUNRO0VBQ0ksZ0VBQUE7QUFDWjtBQUdJO0VBQ0ksWUFBQTtBQURSO0FBR1E7RUFDSSxnQkFBQTtFQUNBLG1CQUFBO0FBRFo7QUFJUTtFQUNJLGFBQUE7QUFGWjtBQUtRO0VBQ0ksZUFBQTtBQUhaIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIGNvcmUtdXNlci1hdmF0YXIge1xuICAgICAgICAtLWNvcmUtYXZhdGFyLXNpemU6IHZhcigtLWNvcmUtbGFyZ2UtYXZhdGFyLXNpemUpO1xuICAgICAgICAtLWNvbnRhY3Qtc3RhdHVzLXNpemU6IDI0cHg7XG4gICAgICAgIC0tbWFyZ2luLWVuZC1vbi1pdGVtOiAxNnB4O1xuICAgICAgICAuY29udGFjdC1zdGF0dXMge1xuICAgICAgICAgICAgcmlnaHQ6IGNhbGMoNTAlIC0gMTJweCAtIHZhcigtLWNvcmUtYXZhdGFyLXNpemUpIC8gMikgIWltcG9ydGFudDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC5saW1pdGVkLXByb2ZpbGUge1xuICAgICAgICBtYXJnaW46IDFyZW07XG5cbiAgICAgICAgaDUge1xuICAgICAgICAgICAgbWFyZ2luLXRvcDogMXJlbTtcbiAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDFyZW07XG4gICAgICAgIH1cblxuICAgICAgICBwIHtcbiAgICAgICAgICAgIG1hcmdpbi10b3A6IDA7XG4gICAgICAgIH1cblxuICAgICAgICBpb24taWNvbiB7XG4gICAgICAgICAgICBmb250LXNpemU6IDI0cHg7XG4gICAgICAgIH1cbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
/**
 * Helper to manage swiping within a collection of users.
 */
_staticBlock();
class CoreUserSwipeItemsManager extends _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_13__.CoreSwipeNavigationItemsManager {
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    return _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.getRouteParams(route).userId;
  }
}

/***/ }

}]);
//# sourceMappingURL=src_core_classes_items-management_routed-items-manager_ts-src_core_features_user_pages_profil-96a60f.js.map