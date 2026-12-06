"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_viewer_components_qr-scanner_qr-scanner_ts"],{

/***/ 59595
/*!**********************************************************************!*\
  !*** ./src/core/features/viewer/components/qr-scanner/qr-scanner.ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreViewerQRScannerComponent: () => (/* binding */ CoreViewerQRScannerComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _features_native_plugins_qrscanner__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/native/plugins/qrscanner */ 16852);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_qrscan__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/qrscan */ 68831);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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













function CoreViewerQRScannerComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-col")(1, "ion-button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreViewerQRScannerComponent_Conditional_10_Conditional_2_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.toggleCamera());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "ion-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", ctx_r1.cameraText());
  }
}
function CoreViewerQRScannerComponent_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-col")(1, "ion-button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreViewerQRScannerComponent_Conditional_10_Conditional_3_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.toggleTorch());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "ion-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", ctx_r1.torchText());
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("icon-slash", !ctx_r1.torchEnabled());
  }
}
function CoreViewerQRScannerComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-footer")(1, "ion-row", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](2, CoreViewerQRScannerComponent_Conditional_10_Conditional_2_Template, 3, 1, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](3, CoreViewerQRScannerComponent_Conditional_10_Conditional_3_Template, 3, 3, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.canSwitchCamera() ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.canEnableTorch() ? 3 : -1);
  }
}
/**
 * Page to scan a QR code.
 */
class CoreViewerQRScannerComponent {
  constructor() {
    this.title = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(_singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.viewer.qrscannertitle'), ...(ngDevMode ? [{
      debugName: "title"
    }] : []));
    this.canEnableTorch = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "canEnableTorch"
    }] : []));
    this.canSwitchCamera = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "canSwitchCamera"
    }] : []));
    this.torchEnabled = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, ...(ngDevMode ? [{
      debugName: "torchEnabled"
    }] : []));
    this.camera = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(_features_native_plugins_qrscanner__WEBPACK_IMPORTED_MODULE_5__.QRScannerCamera.FRONT_CAMERA, ...(ngDevMode ? [{
      debugName: "camera"
    }] : []));
    this.torchText = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.computed)(() => this.torchEnabled() ? _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.viewer.qrscannerturnofftorch') : _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.viewer.qrscannerturnontorch'), ...(ngDevMode ? [{
      debugName: "torchText"
    }] : []));
    this.cameraText = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.computed)(() => this.camera() === _features_native_plugins_qrscanner__WEBPACK_IMPORTED_MODULE_5__.QRScannerCamera.FRONT_CAMERA ? _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.viewer.qrscannerswitchtorearcamera') : _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.viewer.qrscannerswitchtofrontcamera'), ...(ngDevMode ? [{
      debugName: "cameraText"
    }] : []));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        if (!_services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.canScanQR()) {
          return Promise.reject('QRScanner isn\'t available in your device.');
        }
        _this.canEnableTorch.set(yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.canEnableLight());
        _this.canSwitchCamera.set(yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.canSwitchCamera());
        if (_this.canSwitchCamera()) {
          // Set initial camera.
          _this.camera.set(yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.getCurrentCamera());
        }
        if (_this.canEnableTorch()) {
          // Set initial torch state.
          _this.torchEnabled.set(yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.isLightEnabled());
        }
        let text = yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.startScanQR();
        // Text captured, return it.
        text = typeof text === 'string' ? text.trim() : '';
        _this.closeModal(text);
      } catch (error) {
        if (!_services_error_helper__WEBPACK_IMPORTED_MODULE_6__.CoreErrorHelper.isCanceledError(error)) {
          // Show error and stop scanning.
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error, {
            default: 'An error occurred while scanning the QR code.'
          });
          _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.stopScanQR();
        }
        _this.closeModal();
      }
    })();
  }
  /**
   * Cancel scanning.
   */
  cancel() {
    _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.stopScanQR();
  }
  /**
   * Close modal.
   *
   * @param text The text to return (if any).
   */
  closeModal(text) {
    _singletons__WEBPACK_IMPORTED_MODULE_9__.ModalController.dismiss(text);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    // If this code is reached and scan hasn't been stopped yet it means the user clicked the back button, cancel.
    _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.stopScanQR();
  }
  /**
   * Toggle the light of the camera.
   */
  toggleTorch() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.torchEnabled.set(yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.toggleLight());
    })();
  }
  /**
   * Toggle the camera.
   */
  toggleCamera() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.camera.set(yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.toggleCamera());
      const canEnableTorch = yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.canEnableLight();
      _this3.canEnableTorch.set(canEnableTorch);
      if (!canEnableTorch) {
        // The new camera doesn't support torch, make sure it's disabled.
        yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.toggleLight(false);
      } else {
        _this3.torchEnabled.set(yield _services_qrscan__WEBPACK_IMPORTED_MODULE_8__.CoreQRScan.isLightEnabled());
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreViewerQRScannerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreViewerQRScannerComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: CoreViewerQRScannerComponent,
    selectors: [["core-viewer-qr-scanner"]],
    inputs: {
      title: [1, "title"]
    },
    decls: 11,
    vars: 5,
    consts: [["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-xmark", "slot", "icon-only", "aria-hidden", "true"], [1, "ion-align-items-center", "ion-no-padding"], ["expand", "block", "fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-camera-rotate", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-bolt", "slot", "icon-only", "aria-hidden", "true"]],
    template: function CoreViewerQRScannerComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "ion-buttons", 0)(6, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreViewerQRScannerComponent_Template_ion_button_click_6_listener() {
          return ctx.closeModal();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](8, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](9, "ion-content");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](10, CoreViewerQRScannerComponent_Conditional_10_Template, 4, 2, "ion-footer");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx.title());
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](7, 3, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.canEnableTorch() || ctx.canSwitchCamera() ? 10 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonToolbar, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_13__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_14__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  display: block !important;\n}\nion-content[_ngcontent-%COMP%]::part(background) {\n  background-color: transparent;\n}\nion-content[_ngcontent-%COMP%]::part(background)::after {\n  content: \"\";\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  width: 300px;\n  height: 300px;\n  transform: translate(-50%, -50%);\n  background-color: transparent;\n  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.3);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3ZpZXdlci9jb21wb25lbnRzL3FyLXNjYW5uZXIvcXItc2Nhbm5lci5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0kseUJBQUE7QUFDSjtBQUNJO0VBQ0ksNkJBQUE7QUFDUjtBQUNRO0VBQ0ksV0FBQTtFQUNBLGVBQUE7RUFDQSxRQUFBO0VBQ0EsU0FBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLDJDQUFBO0FBQ1oiLCJzb3VyY2VzQ29udGVudCI6WyJpb24tY29udGVudCB7XG4gICAgZGlzcGxheTogYmxvY2sgIWltcG9ydGFudDtcblxuICAgICY6OnBhcnQoYmFja2dyb3VuZCkge1xuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcblxuICAgICAgICAmOjphZnRlciB7XG4gICAgICAgICAgICBjb250ZW50OiAnJztcbiAgICAgICAgICAgIHBvc2l0aW9uOiBmaXhlZDtcbiAgICAgICAgICAgIHRvcDogNTAlO1xuICAgICAgICAgICAgbGVmdDogNTAlO1xuICAgICAgICAgICAgd2lkdGg6IDMwMHB4O1xuICAgICAgICAgICAgaGVpZ2h0OiAzMDBweDtcbiAgICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpO1xuICAgICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gICAgICAgICAgICBib3gtc2hhZG93OiAwIDAgMCA5OTk5cHggcmdiYSgwLCAwLCAwLCAwLjMpO1xuICAgICAgICB9XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_viewer_components_qr-scanner_qr-scanner_ts.js.map