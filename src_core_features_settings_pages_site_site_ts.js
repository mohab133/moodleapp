"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_site_site_ts"],{

/***/ 2935
/*!************************************************************************!*\
  !*** ./src/core/features/settings/classes/settings-handlers-source.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSettingsHandlersSource: () => (/* binding */ CoreSettingsHandlersSource)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-source */ 99522);
/* harmony import */ var _services_settings_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/settings-delegate */ 63196);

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
 * Provides a collection of site settings.
 */
class CoreSettingsHandlersSource extends _classes_items_management_routed_items_manager_source__WEBPACK_IMPORTED_MODULE_1__.CoreRoutedItemsManagerSource {
  constructor() {
    super(...arguments);
    this.handlers = [];
  }
  /**
   * @inheritdoc
   */
  loadPageItems() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.handlers = _services_settings_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreSettingsDelegate.getHandlers();
      return {
        items: _this.handlers.filter(handler => 'page' in handler)
      };
    })();
  }
  /**
   * @inheritdoc
   */
  getItemPath(handler) {
    return handler.page;
  }
  /**
   * @inheritdoc
   */
  getItemQueryParams(handler) {
    return handler.params || {};
  }
}

/***/ },

/***/ 4222
/*!*******************************************************!*\
  !*** ./src/core/features/settings/pages/site/site.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSitePreferencesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../components/split-view/split-view */ 29492);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/settings/services/settings-helper */ 87455);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _features_settings_classes_settings_handlers_source__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/settings/classes/settings-handlers-source */ 2935);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../components/button-with-spinner/button-with-spinner */ 76954);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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


























const _c0 = a0 => ["core-settings-handler", a0];
const _forTrack0 = ($index, $item) => $item.name;
function CoreSitePreferencesPage_For_18_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "ion-icon", 15);
  }
  if (rf & 2) {
    const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("name", handler_r3.icon);
  }
}
function CoreSitePreferencesPage_For_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](2, CoreSitePreferencesPage_For_18_Conditional_0_Conditional_2_Template, 1, 1, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](3, "ion-toggle", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayListener"]("ngModelChange", function CoreSitePreferencesPage_For_18_Conditional_0_Template_ion_toggle_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r2);
      const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayBindingSet"](handler_r3.toggleChecked, $event) || (handler_r3.toggleChecked = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("ionChange", function CoreSitePreferencesPage_For_18_Conditional_0_Template_ion_toggle_ionChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r2);
      const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](handler_r3.toggle($event.detail.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](4, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction1"](10, _c0, handler_r3.class));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 6, handler_r3.title));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](handler_r3.icon ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayProperty"]("ngModel", handler_r3.toggleChecked);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](6, 8, handler_r3.title));
  }
}
function CoreSitePreferencesPage_For_18_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "ion-icon", 15);
  }
  if (rf & 2) {
    const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("name", handler_r3.icon);
  }
}
function CoreSitePreferencesPage_For_18_Conditional_1_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "ion-icon", 20);
  }
  if (rf & 2) {
    const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵclassMap"](handler_r3.badge.iconClass);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("name", handler_r3.badge.icon);
  }
}
function CoreSitePreferencesPage_For_18_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-badge", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, CoreSitePreferencesPage_For_18_Conditional_1_Conditional_7_Conditional_1_Template, 1, 3, "ion-icon", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵclassMap"](handler_r3.badge.class);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](handler_r3.badge.icon ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](3, 4, handler_r3.badge.textKey), " ");
  }
}
function CoreSitePreferencesPage_For_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function CoreSitePreferencesPage_For_18_Conditional_1_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r4);
      const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r4.handlerAction(handler_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](2, CoreSitePreferencesPage_For_18_Conditional_1_Conditional_2_Template, 1, 1, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](3, "ion-label")(4, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](7, CoreSitePreferencesPage_For_18_Conditional_1_Conditional_7_Template, 4, 6, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction1"](13, _c0, handler_r3.class));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("button", true)("detail", "page" in handler_r3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 9, handler_r3.title))("aria-current", "page" in handler_r3 && ctx_r4.handlers.getItemAriaCurrent(handler_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](handler_r3.icon ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](6, 11, handler_r3.title));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](handler_r3.badge ? 7 : -1);
  }
}
function CoreSitePreferencesPage_For_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](0, CoreSitePreferencesPage_For_18_Conditional_0_Template, 7, 12, "ion-item", 12)(1, CoreSitePreferencesPage_For_18_Conditional_1_Template, 8, 15, "ion-item", 13);
  }
  if (rf & 2) {
    const handler_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"]("toggle" in handler_r3 ? 0 : 1);
  }
}
function CoreSitePreferencesPage_Conditional_33_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 1, "core.settings.connectwifitosync"), " ");
  }
}
function CoreSitePreferencesPage_Conditional_33_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 1, "core.settings.connecttosync"), " ");
  }
}
function CoreSitePreferencesPage_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "ion-icon", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](3, CoreSitePreferencesPage_Conditional_33_Conditional_3_Template, 2, 3)(4, CoreSitePreferencesPage_Conditional_33_Conditional_4_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    const online_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵreadContextLet"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](online_r6 && ctx_r4.dataSaver && ctx_r4.limitedConnection() ? 3 : !online_r6 ? 4 : -1);
  }
}
/**
 * Page that displays the list of site settings pages.
 */
class CoreSitePreferencesPage {
  get handlerItems() {
    return this.handlers.getSource().handlers;
  }
  constructor() {
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_5__.CoreSplitViewComponent);
    this.dataSaver = false;
    this.limitedConnection = _services_network__WEBPACK_IMPORTED_MODULE_9__.CoreNetwork.isCellularSignal;
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_9__.CoreNetwork.onlineSignal;
    this.isDestroyed = false;
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId();
    const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_7__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_features_settings_classes_settings_handlers_source__WEBPACK_IMPORTED_MODULE_13__.CoreSettingsHandlersSource, []);
    this.handlers = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_6__.CoreListItemsManager(source, CoreSitePreferencesPage);
    this.sitesObserver = _static_events__WEBPACK_IMPORTED_MODULE_2__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_2__.CoreEvents.SITE_UPDATED, () => {
      this.refreshData();
    }, this.siteId);
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.dataSaver = yield _services_config__WEBPACK_IMPORTED_MODULE_12__.CoreConfig.get(_core_constants__WEBPACK_IMPORTED_MODULE_11__.CoreConfigSettingKey.SYNC_ONLY_ON_WIFI, true);
      const pageToOpen = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteParam('page');
      try {
        yield _this.fetchData();
      } finally {
        const handler = pageToOpen ? _this.handlers.items.find(handler => 'page' in handler && handler.page === pageToOpen) : undefined;
        if (handler) {
          _this.handlers.watchSplitViewOutlet(_this.splitView());
          yield _this.handlers.select(handler);
        } else {
          yield _this.handlers.start(_this.splitView());
        }
      }
    })();
  }
  /**
   * Fetch Data.
   */
  fetchData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.handlers.load();
    })();
  }
  /**
   * Syncrhonizes the site.
   */
  synchronize() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        // Using syncOnlyOnWifi false to force manual sync.
        yield _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_8__.CoreSettingsHelper.synchronizeSite(false, _this3.siteId);
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_14__.CoreToasts.show({
          message: 'core.settings.sitesynccompleted',
          translateMessage: true
        });
      } catch (error) {
        if (_this3.isDestroyed) {
          return;
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.settings.sitesyncfailed')
        });
      }
    })();
  }
  /**
   * Returns true if site is beeing synchronized.
   *
   * @returns True if site is beeing synchronized, false otherwise.
   */
  isSynchronizing() {
    return !!_features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_8__.CoreSettingsHelper.getSiteSyncPromise(this.siteId);
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   */
  refreshData(refresher) {
    this.handlers.getSource().setDirty(true);
    this.fetchData().finally(() => {
      refresher?.complete();
    });
  }
  /**
   * Handle click on a handler. Only for non toggle handlers.
   *
   * @param handler Handler clicked.
   */
  handlerAction(handler) {
    if ('action' in handler && handler.action) {
      handler.action();
    } else if ('page' in handler && handler.page) {
      this.handlers.select(handler);
    }
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.sitesObserver.off();
    this.handlers.destroy();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePreferencesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePreferencesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵdefineComponent"]({
    type: CoreSitePreferencesPage,
    selectors: [["page-core-site-preferences"]],
    viewQuery: function CoreSitePreferencesPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_5__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵqueryAdvance"]();
      }
    },
    decls: 34,
    vars: 25,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "48px", 3, "hideUntil"], [1, "ion-text-wrap"], [1, "item-heading"], ["slot", "end", 3, "loading"], ["fill", "clear", 3, "click", "ariaLabel", "disabled"], ["name", "fas-rotate", "slot", "icon-only", "aria-hidden", "true"], [1, "core-warning-item", "ion-text-wrap"], ["lines", "none", 3, "class"], ["lines", "none", 3, "class", "button", "detail"], ["lines", "none"], ["slot", "start", "aria-hidden", "true", 3, "name"], [3, "ngModelChange", "ionChange", "ngModel"], ["lines", "none", 3, "click", "button", "detail"], ["slot", "end", 3, "class"], ["aria-hidden", "true", 3, "name", "class"], ["aria-hidden", "true", 3, "name"], ["name", "fas-triangle-exclamation", "slot", "start", "aria-hidden", "true"]],
    template: function CoreSitePreferencesPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](9, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](10, "ion-content")(11, "core-split-view")(12, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("ionRefresh", function CoreSitePreferencesPage_Template_ion_refresher_ionRefresh_12_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx.refreshData($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](13, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](15, "core-loading", 5)(16, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](17, CoreSitePreferencesPage_For_18_Template, 2, 1, null, null, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](19, "ion-card")(20, "ion-item", 6)(21, "ion-label")(22, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](25, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](26);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](27, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](28, "core-button-with-spinner", 8)(29, "ion-button", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](30, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function CoreSitePreferencesPage_Template_ion_button_click_29_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx.synchronize());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](31, "ion-icon", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵdeclareLet"](32);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](33, CoreSitePreferencesPage_Conditional_33_Template, 5, 1, "ion-item", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](4, 12, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](8, 14, "core.settings.preferences"));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("disabled", !ctx.handlers.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](14, 16, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("hideUntil", ctx.handlers.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx.handlerItems);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](24, 18, "core.settings.synchronizenow"));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](27, 20, "core.settings.synchronizenowhelp"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("loading", ctx.isSynchronizing());
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](30, 22, "core.settings.synchronizenow"))("disabled", !ctx.isOnline() || ctx.dataSaver && ctx.limitedConnection());
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        const online_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵstoreLet"](ctx.isOnline());
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](!online_r7 || ctx.dataSaver && ctx.limitedConnection() ? 33 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_16__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonBackButton, _components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_21__.CoreButtonWithSpinnerComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_22__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_5__.CoreSplitViewComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_24__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_25__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_site_site_ts.js.map