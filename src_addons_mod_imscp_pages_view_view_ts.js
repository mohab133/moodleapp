"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_imscp_pages_view_view_ts"],{

/***/ 25236
/*!*************************************************!*\
  !*** ./src/addons/mod/imscp/pages/view/view.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModImscpViewPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/module-prefetch-delegate */ 8979);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_imscp__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/imscp */ 99201);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_iframe_iframe__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/components/iframe/iframe */ 7476);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navigation_bar_navigation_bar__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/navigation-bar/navigation-bar */ 46036);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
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

























function AddonModImscpViewPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function AddonModImscpViewPage_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx_r1.showToc());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](2, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](1, 1, "addon.mod_imscp.toc"));
  }
}
function AddonModImscpViewPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "core-alert-card", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("innerHTML", ctx_r1.warning, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵsanitizeHtml"]);
  }
}
function AddonModImscpViewPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "core-iframe", 7);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("src", ctx_r1.src)("showFullscreenOnToolbar", true)("autoFullscreenOnRotate", true);
  }
}
function AddonModImscpViewPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "core-navigation-bar", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("action", function AddonModImscpViewPage_Conditional_14_Template_core_navigation_bar_action_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx_r1.loadItem($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("items", ctx_r1.navigationItems);
  }
}
/**
 * Page that displays a IMSCP content.
 */
class AddonModImscpViewPage {
  constructor() {
    this.title = '';
    this.src = '';
    this.warning = '';
    this.navigationItems = [];
    this.loaded = false;
    this.items = [];
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('cmId');
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.initialItemHref = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('initialHref');
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
      return;
    }
    this.fetchContent();
  }
  /**
   * Download IMSCP contents and load the current item.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Promise resolved when done.
   */
  fetchContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      try {
        const {
          module,
          imscp
        } = yield _this.loadImscpData();
        _this.title = imscp.name;
        const downloadResult = yield _this.downloadResourceIfNeeded(module, refresh);
        // Get contents. No need to refresh, it has been done in downloadResourceIfNeeded.
        const contents = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModuleContents(module, _this.courseId);
        _this.items = _services_imscp__WEBPACK_IMPORTED_MODULE_10__.AddonModImscp.createItemList(contents);
        if (_this.items.length) {
          if (_this.initialItemHref) {
            // Check it's valid.
            if (_this.items.some(item => item.href === _this.initialItemHref)) {
              _this.currentHref = _this.initialItemHref;
            }
          }
          if (_this.currentHref === undefined) {
            // Get last viewed.
            const lastViewedHref = yield _services_imscp__WEBPACK_IMPORTED_MODULE_10__.AddonModImscp.getLastItemViewed(imscp.id);
            if (lastViewedHref !== undefined) {
              _this.currentHref = lastViewedHref;
            } else {
              // Use first one.
              _this.currentHref = _this.items[0].href;
            }
          }
        }
        if (_this.currentHref === undefined) {
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__.CoreError('Empty TOC');
        }
        try {
          yield _this.loadItemHref(_this.currentHref);
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_imscp.deploymenterror')
          });
          return;
        }
        if (downloadResult?.failed) {
          const error = _services_error_helper__WEBPACK_IMPORTED_MODULE_7__.CoreErrorHelper.getErrorMessageFromError(downloadResult.error) || downloadResult.error;
          _this.warning = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errordownloadingsomefiles') + (error ? ` ${error}` : '');
        } else {
          _this.warning = '';
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.course.errorgetmodule')
        });
      } finally {
        _this.loaded = true;
      }
    }).apply(this, arguments);
  }
  /**
   * Load IMSCP data from WS.
   *
   * @returns Promise resolved when done.
   */
  loadImscpData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModule(_this2.cmId, _this2.courseId);
      _this2.imscp = yield _services_imscp__WEBPACK_IMPORTED_MODULE_10__.AddonModImscp.getImscp(_this2.courseId, _this2.cmId);
      return {
        module: _this2.module,
        imscp: _this2.imscp
      };
    })();
  }
  /**
   * Download a resource if needed.
   * If the download call fails the promise won't be rejected, but the error will be included in the returned object.
   * If module.contents cannot be loaded then the Promise will be rejected.
   *
   * @param module Module data.
   * @param refresh Whether we're refreshing data.
   * @returns Promise resolved when done.
   */
  downloadResourceIfNeeded(_x) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (module, refresh = false) {
      const result = {
        failed: false
      };
      let contentsAlreadyLoaded = false;
      // Get module status to determine if it needs to be downloaded.
      const status = yield _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModulePrefetchDelegate.getModuleStatus(module, _this3.courseId, undefined, refresh);
      if (status !== _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADED) {
        // Download content. This function also loads module contents if needed.
        try {
          yield _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModulePrefetchDelegate.downloadModule(module, _this3.courseId);
          // If we reach here it means the download process already loaded the contents, no need to do it again.
          contentsAlreadyLoaded = true;
        } catch (error) {
          // Mark download as failed but go on since the main files could have been downloaded.
          result.failed = true;
          result.error = error;
        }
      }
      if (!module.contents?.length || refresh && !contentsAlreadyLoaded) {
        // Try to load the contents.
        const ignoreCache = refresh && _services_network__WEBPACK_IMPORTED_MODULE_5__.CoreNetwork.isOnline();
        try {
          yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.loadModuleContents(module, undefined, undefined, false, ignoreCache);
        } catch (error) {
          // Error loading contents. If we ignored cache, try to get the cached value.
          if (ignoreCache && !module.contents) {
            yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.loadModuleContents(module);
          } else if (!module.contents) {
            // Not able to load contents, throw the error.
            throw error;
          }
        }
      }
      return result;
    }).apply(this, arguments);
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @returns Promise resolved when done.
   */
  doRefresh(refresher) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(Promise.all([_services_imscp__WEBPACK_IMPORTED_MODULE_10__.AddonModImscp.invalidateContent(_this4.cmId, _this4.courseId), _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModulePrefetchDelegate.invalidateCourseUpdates(_this4.courseId) // To detect if IMSCP was updated.
      ]));
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_this4.fetchContent(true));
      refresher?.complete();
    })();
  }
  /**
   * Loads an item.
   *
   * @param itemHref Item Href.
   * @returns Promise resolved when done.
   */
  loadItemHref(itemHref) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.module) {
        return;
      }
      const src = yield _services_imscp__WEBPACK_IMPORTED_MODULE_10__.AddonModImscp.getIframeSrc(_this5.module, itemHref);
      _this5.currentHref = itemHref;
      _this5.navigationItems = _this5.items.map(item => ({
        item: item,
        current: item.href == _this5.currentHref,
        enabled: !!item.href
      }));
      if (_this5.src && src == _this5.src) {
        // Re-loading same page. Set it to empty and then re-set the src in the next digest so it detects it has changed.
        _this5.src = '';
        setTimeout(() => {
          _this5.src = src;
        });
      } else {
        _this5.src = src;
      }
      if (_this5.imscp) {
        _services_imscp__WEBPACK_IMPORTED_MODULE_10__.AddonModImscp.storeLastItemViewed(_this5.imscp.id, itemHref, _this5.courseId);
      }
    })();
  }
  /**
   * Loads an item.
   *
   * @param item Item.
   */
  loadItem(item) {
    this.loadItemHref(item.href);
  }
  /**
   * Show the TOC.
   */
  showToc() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModImscpTocComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_imscp_components_toc_toc_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/toc/toc */ 93158));
      // Create the toc modal.
      const itemHref = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_11__.CoreModals.openSideModal({
        component: AddonModImscpTocComponent,
        componentProps: {
          items: _this6.items,
          selected: _this6.currentHref
        }
      });
      if (itemHref) {
        _this6.loadItemHref(itemHref);
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModImscpViewPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModImscpViewPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineComponent"]({
    type: AddonModImscpViewPage,
    selectors: [["page-addon-mod-imscp-view"]],
    decls: 15,
    vars: 11,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], ["type", "warning"], [3, "src", "showFullscreenOnToolbar", "autoFullscreenOnRotate"], ["collapsible-footer", "", "appearOnBottom", "", 3, "items"], ["aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-list-ul", "slot", "icon-only", "aria-hidden", "true"], [3, "innerHTML"], ["collapsible-footer", "", "appearOnBottom", "", 3, "action", "items"]],
    template: function AddonModImscpViewPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](8, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](9, AddonModImscpViewPage_Conditional_9_Template, 3, 3, "ion-button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](10, "ion-content")(11, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](12, AddonModImscpViewPage_Conditional_12_Template, 2, 1, "core-alert-card", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](13, AddonModImscpViewPage_Conditional_13_Template, 1, 3, "core-iframe", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](14, AddonModImscpViewPage_Conditional_14_Template, 1, 1, "core-navigation-bar", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.cmId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.loaded ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.warning ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.loaded ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.loaded && ctx.navigationItems.length > 1 ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_17__.CoreAlertCardComponent, _core_components_iframe_iframe__WEBPACK_IMPORTED_MODULE_18__.CoreIframeComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__.CoreLoadingComponent, _core_components_navigation_bar_navigation_bar__WEBPACK_IMPORTED_MODULE_20__.CoreNavigationBarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_21__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_22__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_23__.CoreCollapsibleFooterDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_24__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_25__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_imscp_pages_view_view_ts.js.map