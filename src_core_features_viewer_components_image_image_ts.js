"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_viewer_components_image_image_ts"],{

/***/ 42257
/*!************************************************************!*\
  !*** ./src/core/features/viewer/components/image/image.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreViewerImageComponent: () => (/* binding */ CoreViewerImageComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/math */ 66493);
/* harmony import */ var _static_swiper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/swiper */ 99035);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_external_content__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../directives/external-content */ 10892);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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












const _c0 = ["swiperRef"];
function CoreViewerImageComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "div", 1);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("innerHTML", ctx_r1.imageHTML(), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsanitizeHtml"]);
  }
}
function CoreViewerImageComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "img", 7);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("src", ctx_r1.dataUrl(), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsanitizeUrl"])("alt", ctx_r1.title());
  }
}
function CoreViewerImageComponent_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "img", 8);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("url", ctx_r1.image())("alt", ctx_r1.title())("component", ctx_r1.component())("componentId", ctx_r1.componentId());
  }
}
function CoreViewerImageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](1, CoreViewerImageComponent_Conditional_5_Conditional_1_Template, 1, 2, "img", 7)(2, CoreViewerImageComponent_Conditional_5_Conditional_2_Template, 1, 4, "img", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx_r1.dataUrl() ? 1 : 2);
  }
}
function CoreViewerImageComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-col", 4)(1, "ion-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CoreViewerImageComponent_Conditional_13_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.zoom(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](3, "ion-icon", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "ion-col", 4)(5, "ion-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CoreViewerImageComponent_Conditional_13_Template_ion_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.zoom(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](7, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](2, 2, "core.zoomout"));
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](6, 4, "core.zoomin"));
  }
}
/**
 * Modal component to view an image.
 */
class CoreViewerImageComponent {
  constructor() {
    this.title = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(_singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.imageviewer'), ...(ngDevMode ? [{
      debugName: "title"
    }] : [])); // Modal title.
    this.image = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)('', ...(ngDevMode ? [{
      debugName: "image"
    }] : [])); // Image URL.
    this.imageHTMLElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "imageHTMLElement"
    }] : [])); // Image HTML element.
    this.imageHTML = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => {
      // Clone the image HTML element to avoid modifying the original one.
      const imageElement = this.imageHTMLElement();
      if (!imageElement) {
        return null;
      }
      // Remove classes and styles in all the cloned elements that may affect the image display in the modal.
      imageElement.className = '';
      imageElement.removeAttribute('style');
      imageElement.querySelectorAll('*').forEach(element => {
        element.className = '';
        element.removeAttribute('style');
      });
      // Remove also style tags in the cloned element, as they may affect the image display in the modal.
      imageElement.querySelectorAll('style').forEach(style => {
        style.remove();
      });
      return imageElement.outerHTML;
    }, ...(ngDevMode ? [{
      debugName: "imageHTML"
    }] : []));
    this.component = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "component"
    }] : [])); // Component to use in external-content.
    this.componentId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "componentId"
    }] : [])); // Component ID to use in external-content.
    this.dataUrl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => {
      const image = this.image();
      if (image.startsWith('data:')) {
        // It's a data image, sanitize it so it can be rendered.
        return _singletons__WEBPACK_IMPORTED_MODULE_2__.DomSanitizer.bypassSecurityTrustResourceUrl(image);
      }
      return null;
    }, ...(ngDevMode ? [{
      debugName: "dataUrl"
    }] : []));
    this.swiperOpts = {
      freeMode: true,
      slidesPerView: 1,
      centerInsufficientSlides: true,
      centeredSlides: true,
      zoom: {
        maxRatio: CoreViewerImageComponent.MAX_RATIO,
        minRatio: CoreViewerImageComponent.MIN_RATIO,
        toggle: true
      }
    };
  }
  set swiperRef(swiperRef) {
    /**
     * This setTimeout waits for Ionic's async initialization to complete.
     * Otherwise, an outdated swiper reference will be used.
     */
    setTimeout(() => {
      const swiper = _static_swiper__WEBPACK_IMPORTED_MODULE_4__.CoreSwiper.initSwiperIfAvailable(this.swiper, swiperRef, this.swiperOpts);
      if (!swiper) {
        return;
      }
      this.swiper = swiper;
      this.swiper.zoom.enable();
    });
  }
  /**
   * Close modal.
   */
  closeModal() {
    _singletons__WEBPACK_IMPORTED_MODULE_2__.ModalController.dismiss();
  }
  /**
   * Zoom In or Out.
   *
   * @param zoomIn True to zoom in, false to zoom out.
   */
  zoom(zoomIn = true) {
    if (!this.swiper) {
      return;
    }
    let zoomRatio = this.swiper.zoom.scale;
    if (zoomIn) {
      zoomRatio *= 2;
    } else {
      zoomRatio /= 2;
    }
    zoomRatio = _static_math__WEBPACK_IMPORTED_MODULE_3__.CoreMath.clamp(zoomRatio, CoreViewerImageComponent.MIN_RATIO, CoreViewerImageComponent.MAX_RATIO);
    this.swiper.zoom.in(zoomRatio);
  }
  static #_ = (() => _staticBlock = () => (this.MAX_RATIO = 8, this.MIN_RATIO = 0.5, this.ɵfac = function CoreViewerImageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreViewerImageComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreViewerImageComponent,
    selectors: [["core-viewer-image"]],
    viewQuery: function CoreViewerImageComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵloadQuery"]()) && (ctx.swiperRef = _t.first);
      }
    },
    inputs: {
      title: [1, "title"],
      image: [1, "image"],
      imageHTMLElement: [1, "imageHTMLElement"],
      component: [1, "component"],
      componentId: [1, "componentId"]
    },
    decls: 14,
    vars: 5,
    consts: [["swiperRef", ""], [1, "swiper-zoom-container", 3, "innerHTML"], [1, "swiper-zoom-container"], [1, "ion-justify-content-between", "ion-align-items-center", "ion-no-padding"], ["size", "auto"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-xmark", "slot", "icon-only", "aria-hidden", "true"], [3, "src", "alt"], ["core-external-content", "", 3, "url", "alt", "component", "componentId"], ["name", "fas-magnifying-glass-minus", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-magnifying-glass-plus", "slot", "icon-only", "aria-hidden", "true"]],
    template: function CoreViewerImageComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-content")(1, "swiper-container", null, 0)(3, "swiper-slide");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](4, CoreViewerImageComponent_Conditional_4_Template, 1, 1, "div", 1)(5, CoreViewerImageComponent_Conditional_5_Template, 3, 1, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "ion-footer")(7, "ion-row", 3)(8, "ion-col", 4)(9, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CoreViewerImageComponent_Template_ion_button_click_9_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx.closeModal());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](11, "ion-icon", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](12, "ion-col");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](13, CoreViewerImageComponent_Conditional_13_Template, 8, 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx.imageHTML() ? 4 : 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](10, 3, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx.swiper ? 13 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonRow, _directives_external_content__WEBPACK_IMPORTED_MODULE_9__.CoreExternalContentDirective, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_11__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslatePipe],
    styles: ["swiper-container[_ngcontent-%COMP%] {\n  height: 100%;\n}\n\nimg[_ngcontent-%COMP%] {\n  max-width: 100%;\n}\n\nion-footer[_ngcontent-%COMP%] {\n  background: var(--contrast-background);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3ZpZXdlci9jb21wb25lbnRzL2ltYWdlL2ltYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0FBQ0o7O0FBRUE7RUFDSSxlQUFBO0FBQ0o7O0FBRUE7RUFDSSxzQ0FBQTtBQUNKIiwic291cmNlc0NvbnRlbnQiOlsic3dpcGVyLWNvbnRhaW5lciB7XG4gICAgaGVpZ2h0OiAxMDAlO1xufVxuXG5pbWcge1xuICAgIG1heC13aWR0aDogMTAwJTtcbn1cblxuaW9uLWZvb3RlciB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tY29udHJhc3QtYmFja2dyb3VuZCk7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_viewer_components_image_image_ts.js.map