"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_components_site-logo_site-logo_ts"],{

/***/ 43074
/*!****************************************************!*\
  !*** ./src/core/components/site-logo/site-logo.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSiteLogoComponent: () => (/* binding */ CoreSiteLogoComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _classes_sites_site__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/sites/site */ 2661);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _core_base_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/base.module */ 2469);
/* harmony import */ var _directives_external_content__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @directives/external-content */ 10892);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @directives/format-text */ 50302);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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












const _c0 = a0 => ({
  $a: a0
});
function CoreSiteLogoComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "img", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("onLoad", function CoreSiteLogoComponent_Conditional_0_Conditional_1_Template_img_onLoad_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.imageLoaded($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("url", ctx_r1.siteLogo())("alt", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](1, 4, "core.login.logoof", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](7, _c0, ctx_r1.siteName())))("siteId", ctx_r1.siteId())("hidden", ctx_r1.logoError());
  }
}
function CoreSiteLogoComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "img", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", ctx_r1.fallbackLogo(), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"])("alt", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](1, 2, "core.login.logoof", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](5, _c0, ctx_r1.appName())));
  }
}
function CoreSiteLogoComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, CoreSiteLogoComponent_Conditional_0_Conditional_1_Template, 2, 9, "img", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](2, CoreSiteLogoComponent_Conditional_0_Conditional_2_Template, 2, 7, "img", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx_r1.siteLogo() ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ctx_r1.siteLogo() || ctx_r1.logoError() ? 2 : -1);
  }
}
function CoreSiteLogoComponent_Conditional_1_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-format-text", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", ctx_r1.siteName())("contextInstanceId", 0)("siteId", ctx_r1.siteId());
  }
}
function CoreSiteLogoComponent_Conditional_1_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-format-text", 5);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", ctx_r1.siteName())("contextInstanceId", 0)("siteId", ctx_r1.siteId());
  }
}
function CoreSiteLogoComponent_Conditional_1_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "h2", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-format-text", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", ctx_r1.siteName())("contextInstanceId", 0)("siteId", ctx_r1.siteId());
  }
}
function CoreSiteLogoComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](0, CoreSiteLogoComponent_Conditional_1_Case_0_Template, 2, 3, "p", 4)(1, CoreSiteLogoComponent_Conditional_1_Case_1_Template, 1, 3, "core-format-text", 5)(2, CoreSiteLogoComponent_Conditional_1_Case_2_Template, 2, 3, "h2", 6);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"]((tmp_1_0 = ctx_r1.siteNameMode()) === "p" ? 0 : tmp_1_0 === "" ? 1 : tmp_1_0 === "h2" ? 2 : -1);
  }
}
/**
 * Component to render the current site logo.
 */
class CoreSiteLogoComponent {
  constructor() {
    var _this = this;
    this.hideOnError = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(false, ...(ngDevMode ? [{
      debugName: "hideOnError",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }]));
    this.siteNameMode = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)("" /* CoreSiteLogoSiteNameMode.NOTAG */, ...(ngDevMode ? [{
      debugName: "siteNameMode"
    }] : []));
    this.showLogo = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(true, ...(ngDevMode ? [{
      debugName: "showLogo",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean
    }]));
    this.site = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "site"
    }] : []));
    this.logoType = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)("login" /* CoreSiteLogoType.LOGIN */, ...(ngDevMode ? [{
      debugName: "logoType"
    }] : []));
    this.showLogoEffective = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      const site = this.siteEffective();
      const logoType = this.logoType();
      const showLogo = this.showLogo();
      const logoError = this.logoError();
      const hideOnError = this.hideOnError();
      const siteConfig = this.siteConfig();
      if (!showLogo || logoType === "top" /* CoreSiteLogoType.TOP */ && site.getShowTopLogo(siteConfig) === 'hidden') {
        return false;
      }
      return !logoError || !hideOnError;
    }, ...(ngDevMode ? [{
      debugName: "showLogoEffective"
    }] : []));
    this.siteConfig = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "siteConfig"
    }] : []));
    this.siteEffective = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.site() ?? _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getRequiredCurrentSite(), ...(ngDevMode ? [{
      debugName: "siteEffective"
    }] : []));
    this.siteName = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "siteName"
    }] : []));
    this.showSiteName = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.logoType() !== "top" /* CoreSiteLogoType.TOP */ || !this.showLogoEffective(), ...(ngDevMode ? [{
      debugName: "showSiteName"
    }] : []));
    this.siteId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      const site = this.siteEffective();
      if (site instanceof _classes_sites_site__WEBPACK_IMPORTED_MODULE_6__.CoreSite) {
        return site.getId();
      }
    }, ...(ngDevMode ? [{
      debugName: "siteId"
    }] : []));
    this.siteLogo = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "siteLogo"
    }] : []));
    this.logoLoaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "logoLoaded"
    }] : []));
    this.logoError = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "logoError"
    }] : []));
    this.fallbackLogo = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.logoType() === "top" /* CoreSiteLogoType.TOP */ ? 'assets/img/top_logo.png' : 'assets/img/login_logo.png', ...(ngDevMode ? [{
      debugName: "fallbackLogo"
    }] : []));
    this.appName = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(_core_constants__WEBPACK_IMPORTED_MODULE_9__.CoreConstants.CONFIG.appname, ...(ngDevMode ? [{
      debugName: "appName"
    }] : []));
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = _this.siteEffective();
      (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.untracked)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _this.updateSiteConfig(site);
        void _this.loadInfo(site);
      }));
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.SITE_UPDATED, /*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        const site = _this2.siteEffective();
        (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.untracked)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          yield _this2.updateSiteConfig(site);
          void _this2.loadInfo(site);
        }));
      }), _this2.siteId());
    })();
  }
  /**
   * Function to handle the image loaded.
   *
   * @param success Whether the image was loaded successfully or not.
   */
  imageLoaded(success) {
    this.logoError.set(!success);
  }
  /**
   * Update the site config.
   *
   * @param site The site to update the config from.
   */
  updateSiteConfig(site) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (site instanceof _classes_sites_site__WEBPACK_IMPORTED_MODULE_6__.CoreSite && _this3.logoType() === "top" /* CoreSiteLogoType.TOP */) {
        _this3.siteConfig.set(yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(site.getConfig()));
      }
    })();
  }
  /**
   * Load the site name, config and logo.
   *
   * @param site The site to load the info from.
   */
  loadInfo(site) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const siteName = yield site.getSiteName();
      _this4.siteName.set(siteName || '');
      if (!_this4.showLogo() || _this4.logoType() === "top" /* CoreSiteLogoType.TOP */ && site.getShowTopLogo(_this4.siteConfig()) === 'hidden') {
        _this4.siteLogo.set(undefined);
        return;
      }
      // Get the public config to avoid race conditions when retrieving the logo.
      const publicConfig = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(site.getPublicConfig());
      const siteLogo = _this4.logoType() === "top" /* CoreSiteLogoType.TOP */ ? site.getTopLogoUrl(publicConfig) : site.getLogoUrl(publicConfig);
      _this4.siteLogo.set(siteLogo);
      _this4.logoError.set(false);
      _this4.logoLoaded.set(true);
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.updateSiteObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSiteLogoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSiteLogoComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: CoreSiteLogoComponent,
    selectors: [["core-site-logo"]],
    inputs: {
      hideOnError: [1, "hideOnError"],
      siteNameMode: [1, "siteNameMode"],
      showLogo: [1, "showLogo"],
      site: [1, "site"],
      logoType: [1, "logoType"]
    },
    decls: 2,
    vars: 2,
    consts: [[1, "core-logo-container"], ["core-external-content", "", 1, "core-logo", 3, "url", "alt", "siteId", "hidden"], [1, "core-logo", "core-logo-fallback", 3, "src", "alt"], ["core-external-content", "", 1, "core-logo", 3, "onLoad", "url", "alt", "siteId", "hidden"], [1, "ion-no-margin", "ion-no-padding", "core-logo-sitename"], ["contextLevel", "system", 1, "core-logo-sitename", 3, "text", "contextInstanceId", "siteId"], [1, "ion-margin-top", "ion-no-padding", "core-logo-sitename"], ["contextLevel", "system", 3, "text", "contextInstanceId", "siteId"]],
    template: function CoreSiteLogoComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](0, CoreSiteLogoComponent_Conditional_0_Template, 3, 2, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, CoreSiteLogoComponent_Conditional_1_Template, 3, 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.showLogoEffective() && ctx.logoLoaded() ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.showSiteName() ? 1 : -1);
      }
    },
    dependencies: [_core_base_module__WEBPACK_IMPORTED_MODULE_10__.CoreBaseModule, _directives_external_content__WEBPACK_IMPORTED_MODULE_11__.CoreExternalContentDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_12__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.core-logo-container[_ngcontent-%COMP%] {\n  max-width: var(--core-site-logo-max-width, 100%);\n  width: var(--core-site-logo-width, auto);\n  margin: var(--core-site-logo-margin, 0px);\n}\n\nimg.core-logo[_ngcontent-%COMP%] {\n  max-height: var(--core-site-logo-max-height);\n}\n\n.core-logo-sitename[_ngcontent-%COMP%] {\n  display: var(--core-site-logo-sitename-display, block);\n  font: var(--core-site-logo-sitename-font);\n  margin-bottom: var(--core-site-logo-sitename-margin-bottom, 0px);\n}\n\nion-header[_nghost-%COMP%]   .core-logo-container[_ngcontent-%COMP%], ion-header   [_nghost-%COMP%]   .core-logo-container[_ngcontent-%COMP%] {\n  display: flex;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2NvbXBvbmVudHMvc2l0ZS1sb2dvL3NpdGUtbG9nby5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksY0FBQTtBQUNKOztBQUVBO0VBQ0ksZ0RBQUE7RUFFQSx3Q0FBQTtFQUNBLHlDQUFBO0FBQUo7O0FBR0E7RUFDSSw0Q0FBQTtBQUFKOztBQUdBO0VBQ0ksc0RBQUE7RUFDQSx5Q0FBQTtFQUNBLGdFQUFBO0FBQUo7O0FBS0k7RUFDSSxhQUFBO0FBRlIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5jb3JlLWxvZ28tY29udGFpbmVyIHtcbiAgICBtYXgtd2lkdGg6IHZhcigtLWNvcmUtc2l0ZS1sb2dvLW1heC13aWR0aCwgMTAwJSk7XG5cbiAgICB3aWR0aDogdmFyKC0tY29yZS1zaXRlLWxvZ28td2lkdGgsIGF1dG8pO1xuICAgIG1hcmdpbjogdmFyKC0tY29yZS1zaXRlLWxvZ28tbWFyZ2luLCAwcHgpO1xufVxuXG5pbWcuY29yZS1sb2dvIHtcbiAgICBtYXgtaGVpZ2h0OiB2YXIoLS1jb3JlLXNpdGUtbG9nby1tYXgtaGVpZ2h0KTtcbn1cblxuLmNvcmUtbG9nby1zaXRlbmFtZSB7XG4gICAgZGlzcGxheTogdmFyKC0tY29yZS1zaXRlLWxvZ28tc2l0ZW5hbWUtZGlzcGxheSwgYmxvY2spO1xuICAgIGZvbnQ6IHZhcigtLWNvcmUtc2l0ZS1sb2dvLXNpdGVuYW1lLWZvbnQpO1xuICAgIG1hcmdpbi1ib3R0b206IHZhcigtLWNvcmUtc2l0ZS1sb2dvLXNpdGVuYW1lLW1hcmdpbi1ib3R0b20sIDBweCk7XG59XG5cblxuOmhvc3QtY29udGV4dChpb24taGVhZGVyKSB7XG4gICAgLmNvcmUtbG9nby1jb250YWluZXIge1xuICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_components_site-logo_site-logo_ts.js.map