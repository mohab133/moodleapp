"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_scorm_pages_online-player_online-player_ts"],{

/***/ 37670
/*!*******************************************************************!*\
  !*** ./src/addons/mod/scorm/pages/online-player/online-player.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModScormOnlinePlayerPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_scorm__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/scorm */ 1717);
/* harmony import */ var _services_scorm_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/scorm-helper */ 8214);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _components_iframe_iframe__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/iframe/iframe */ 7476);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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



















function AddonModScormOnlinePlayerPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "core-format-text", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", ctx_r0.scorm.name)("contextInstanceId", ctx_r0.cmId)("courseId", ctx_r0.courseId);
  }
}
function AddonModScormOnlinePlayerPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "core-iframe", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("loaded", function AddonModScormOnlinePlayerPage_Conditional_11_Template_core_iframe_loaded_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx_r0.iframeLoaded());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("src", ctx_r0.src)("iframeWidth", ctx_r0.scormWidth)("iframeHeight", ctx_r0.scormHeight)("showFullscreenOnToolbar", true)("autoFullscreenOnRotate", ctx_r0.enableFullScreenOnRotate);
  }
}
function AddonModScormOnlinePlayerPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, ctx_r0.errorMessage));
  }
}
/**
 * Page that allows playing a SCORM in online, served from the server.
 */
class AddonModScormOnlinePlayerPage {
  constructor() {
    this.iframe = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_iframe_iframe__WEBPACK_IMPORTED_MODULE_12__.CoreIframeComponent, ...(ngDevMode ? [{
      debugName: "iframe"
    }] : []));
    this.loaded = false; // Whether the data has been loaded.
    this.enableFullScreenOnRotate = false;
    this.newAttempt = false; // Whether to start a new attempt.
    this.attempt = 0; // The attempt number.
    this.isDestroyed = false;
    const isOnlineOnEnter = _services_network__WEBPACK_IMPORTED_MODULE_8__.CoreNetwork.isOnline();
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.effect)(() => {
      const isOnline = _services_network__WEBPACK_IMPORTED_MODULE_8__.CoreNetwork.isOnline();
      if (!isOnline && isOnlineOnEnter) {
        // User lost connection while playing an online package. Show an error.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(new _classes_errors_error__WEBPACK_IMPORTED_MODULE_10__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.course.changesofflinemaybelost'), {
          title: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.youreoffline')
        }));
      }
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this.mode = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParam('mode') || "normal" /* AddonModScormMode.NORMAL */;
        _this.moduleUrl = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParam('moduleUrl') || '';
        _this.newAttempt = !!_services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteBooleanParam('newAttempt');
        _this.organizationId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParam('organizationId');
        _this.initialScoId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteNumberParam('scoId');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.back();
        return;
      }
      try {
        // Fetch the SCORM data.
        yield _this.fetchData();
        if (!_this.src) {
          _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.back();
          return;
        }
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Initialize.
   */
  initialize() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the SCORM instance.
      _this2.scorm = yield _services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getScorm(_this2.courseId, _this2.cmId, {
        moduleUrl: _this2.moduleUrl,
        readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
      });
      if (!_this2.scorm.popup || !_this2.scorm.width || _this2.scorm.width <= 100) {
        return;
      }
      // If we receive a value > 100 we assume it's a fixed pixel size.
      _this2.scormWidth = _this2.scorm.width;
      // Only get fixed size on height if width is also fixed.
      if (_this2.scorm.height && _this2.scorm.height > 100) {
        _this2.scormHeight = _this2.scorm.height;
      }
    })();
  }
  /**
   * Determine the attempt to use, the mode (normal/preview) and if it's offline or online.
   *
   * @param attemptsData Attempts count.
   * @param accessInfo Access info.
   */
  determineAttemptAndMode(attemptsData, accessInfo) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModScormHelper.determineAttemptToContinue(_this3.scorm, attemptsData);
      let incomplete = false;
      _this3.attempt = data.num;
      // Check if current attempt is incomplete.
      if (_this3.attempt > 0) {
        incomplete = yield _services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.isAttemptIncomplete(_this3.scorm.id, _this3.attempt, {
          cmId: _this3.cmId
        });
      }
      // Determine mode and attempt to use.
      const result = _services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.determineAttemptAndMode(_this3.scorm, _this3.mode, _this3.attempt, _this3.newAttempt, incomplete, accessInfo.cansavetrack);
      if (result.attempt > _this3.attempt) {
        // We're creating a new attempt, verify that we can create a new online attempt. We ignore cache.
        yield _services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getScormUserData(_this3.scorm.id, result.attempt, {
          cmId: _this3.cmId,
          readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
        });
      }
      _this3.mode = result.mode;
      _this3.newAttempt = result.newAttempt;
      _this3.attempt = result.attempt;
    })();
  }
  /**
   * Fetch data needed to play the SCORM.
   */
  fetchData() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this4.initialize();
      try {
        // Get attempts data.
        const [attemptsData, accessInfo] = yield Promise.all([_services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getAttemptCount(_this4.scorm.id, {
          cmId: _this4.cmId
        }), _services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getAccessInformation(_this4.scorm.id, {
          cmId: _this4.cmId
        })]);
        yield _this4.determineAttemptAndMode(attemptsData, accessInfo);
        const sco = yield _this4.getScoToLoad();
        if (!sco) {
          // We couldn't find a SCO to load: they're all inactive or without launch URL.
          _this4.errorMessage = 'addon.mod_scorm.errornovalidsco';
          return;
        }
        // Load SCO.
        _this4.src = yield _services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.getScoSrcForOnlinePlayer(_this4.scorm, sco, {
          mode: _this4.mode,
          organization: _this4.organizationId,
          newAttempt: _this4.newAttempt
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_scorm.errorgetscorm')
        });
      }
    })();
  }
  /**
   * Fetch the TOC.
   *
   * @returns SCO to load.
   */
  getScoToLoad() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // We need to check incomplete again: attempt number or status might have changed.
      const incomplete = yield _services_scorm__WEBPACK_IMPORTED_MODULE_5__.AddonModScorm.isAttemptIncomplete(_this5.scorm.id, _this5.attempt, {
        cmId: _this5.cmId
      });
      // Get TOC.
      const toc = yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModScormHelper.getToc(_this5.scorm.id, _this5.attempt, incomplete, {
        organization: _this5.organizationId,
        cmId: _this5.cmId
      });
      if (_this5.newAttempt) {
        // Creating a new attempt, use the first SCO defined by the SCORM.
        _this5.initialScoId = _this5.scorm.launch;
      }
      // Determine current SCO if we received an ID.
      let currentSco;
      if (_this5.initialScoId && _this5.initialScoId > 0) {
        // SCO set by parameter, get it from TOC.
        currentSco = _services_scorm_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModScormHelper.getScoFromToc(toc, _this5.initialScoId);
      }
      if (currentSco) {
        return currentSco;
      }
      // No SCO defined. Get the first valid one.
      return yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModScormHelper.getFirstSco(_this5.scorm.id, _this5.attempt, {
        toc,
        organization: _this5.organizationId,
        mode: _this5.mode,
        cmId: _this5.cmId
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    // Empty src when leaving the state so unload event is triggered in the iframe.
    this.src = '';
    _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.ACTIVITY_DATA_SENT, {
      module: 'scorm'
    });
  }
  /**
   * SCORM iframe has been loaded.
   */
  iframeLoaded() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // When using online player, some packages don't calculate the right height. Sending a 'resize' event doesn't fix it, but
      // changing the iframe size makes the SCORM recalculate the size.
      // Wait 1 second (to let inner iframes load) and then force full screen to make the SCORM recalculate the size.
      yield _static_wait__WEBPACK_IMPORTED_MODULE_11__.CoreWait.wait(1000);
      if (_this6.isDestroyed) {
        return;
      }
      _this6.iframe()?.toggleFullscreen(true);
      _this6.enableFullScreenOnRotate = true;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModScormOnlinePlayerPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModScormOnlinePlayerPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineComponent"]({
    type: AddonModScormOnlinePlayerPage,
    selectors: [["page-addon-mod-scorm-online-player"]],
    viewQuery: function AddonModScormOnlinePlayerPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuerySignal"](ctx.iframe, _components_iframe_iframe__WEBPACK_IMPORTED_MODULE_12__.CoreIframeComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryAdvance"]();
      }
    },
    decls: 13,
    vars: 7,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], [3, "hideUntil"], ["id", "scorm_object", "allow", "camera; microphone", 3, "src", "iframeWidth", "iframeHeight", "showFullscreenOnToolbar", "autoFullscreenOnRotate"], ["id", "scorm_object", "allow", "camera; microphone", 3, "loaded", "src", "iframeWidth", "iframeHeight", "showFullscreenOnToolbar", "autoFullscreenOnRotate"]],
    template: function AddonModScormOnlinePlayerPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](7, AddonModScormOnlinePlayerPage_Conditional_7_Template, 1, 3, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](8, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "ion-content")(10, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](11, AddonModScormOnlinePlayerPage_Conditional_11_Template, 1, 5, "core-iframe", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](12, AddonModScormOnlinePlayerPage_Conditional_12_Template, 3, 3, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 5, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.scorm ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.loaded ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](!ctx.src && ctx.errorMessage ? 12 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBackButton, _components_iframe_iframe__WEBPACK_IMPORTED_MODULE_12__.CoreIframeComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_18__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_19__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_scorm_pages_online-player_online-player_ts.js.map