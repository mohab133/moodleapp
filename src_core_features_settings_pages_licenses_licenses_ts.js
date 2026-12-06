"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_licenses_licenses_ts"],{

/***/ 64502
/*!*****************************************************!*\
  !*** ./src/core/features/editor/services/editor.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreEditorService: () => (/* binding */ CoreEditorService),
/* harmony export */   CoreEditorServiceProvider: () => (/* binding */ CoreEditorServiceProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;


/**
 * Service with features regarding the rich text editor.
 */
class CoreEditorServiceProvider {
  /**
   * Returns the component of the editor implementation.
   *
   * @returns Promise that resolves with the component class.
   */
  getEditorComponentClass() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const module = yield __webpack_require__.e(/*! import() */ "src_core_features_editor_components_classic-editor_classic-editor_ts").then(__webpack_require__.bind(__webpack_require__, /*! @/core/features/editor/components/classic-editor/classic-editor */ 52462));
      return module.CoreEditorClassicEditorComponent;
    })();
  }
  /**
   * Returns the information to include in the licenses page of the app settings.
   *
   * @returns Promise that resolves with the license information.
   */
  getLicenseInformation() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return [];
    })();
  }
  /**
   * Returns the component to include in the general page of the app settings.
   *
   * @returns Promise that resolves with the component class or undefined.
   */
  getSettingsComponentClass() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return undefined;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreEditorServiceProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreEditorServiceProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: CoreEditorServiceProvider,
    factory: CoreEditorServiceProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreEditorService = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(CoreEditorServiceProvider);

/***/ },

/***/ 89588
/*!***************************************************************!*\
  !*** ./src/core/features/settings/pages/licenses/licenses.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSettingsLicensesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 56196);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_editor_services_editor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/editor/services/editor */ 64502);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/link */ 23007);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
















function CoreSettingsLicensesPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "ion-button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", ctx_r0.licensesUrl)("autoLogin", false)("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](3, 7, "core.settings.opensourcelicenses"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", ctx_r0.licensesUrl)("autoLogin", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](6, 9, "core.view"));
  }
}
function CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "a", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const license_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", license_r2.repository, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"])("autoLogin", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](license_r2.name);
  }
}
function CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const license_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", license_r2.name, " ");
  }
}
function CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const license_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate3"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](2, 3, "core.settings.publisher"), "", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](3, 5, "core.labelsep"), " ", license_r2.publisher, " ");
  }
}
function CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "a", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const license_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", license_r2.url, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"])("autoLogin", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](license_r2.url);
  }
}
function CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "a", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const license_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", "mailto:" + license_r2.email, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"])("autoLogin", false)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](license_r2.email);
  }
}
function CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](2, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const license_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", license_r2.licenseUrl)("autoLogin", false)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](1, 3, "core.view"));
  }
}
function CoreSettingsLicensesPage_Conditional_15_ion_item_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label")(2, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](3, CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_3_Template, 2, 3, "a", 11)(4, CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_4_Template, 1, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](6, CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_6_Template, 4, 7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](12, CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_12_Template, 2, 3, "a", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](13, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](14, CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_14_Template, 2, 4, "a", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](15, CoreSettingsLicensesPage_Conditional_15_ion_item_0_Conditional_15_Template, 3, 5, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const license_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](license_r2.repository ? 3 : 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" - ", license_r2.version, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](license_r2.publisher ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate3"]("", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](9, 9, "core.settings.license"), "", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](10, 11, "core.labelsep"), " ", license_r2.licenses);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](license_r2.url ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](license_r2.email ? 14 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](license_r2.licenseUrl ? 15 : -1);
  }
}
function CoreSettingsLicensesPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](0, CoreSettingsLicensesPage_Conditional_15_ion_item_0_Template, 16, 13, "ion-item", 9);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r0.licenses);
  }
}
/**
 * Page that displays the open source licenses information.
 */
class CoreSettingsLicensesPage {
  constructor() {
    this.loaded = false;
    this.licenses = [];
    this.error = false;
    this.textFilter = '';
    this.allLicenses = [];
    this.filteredLicenses = [];
    this.appLicenseVersion = _core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.BUILD.isDevelopment ? 'main' : `v${_core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.CONFIG.versionname}`;
    this.licensesUrl = `https://raw.githubusercontent.com/moodlehq/moodleapp/${this.appLicenseVersion}/licenses.json`;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const licenses = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(_singletons__WEBPACK_IMPORTED_MODULE_2__.Http.get(_this.licensesUrl));
        _this.allLicenses = Object.keys(licenses).map(name => {
          const license = licenses[name];
          const nameSplit = name.lastIndexOf('@');
          license.name = name.substring(0, nameSplit);
          license.version = name.substring(nameSplit + 1);
          if (Array.isArray(license.licenses)) {
            license.licenses = license.licenses.join(', ');
          }
          if (license.repository) {
            license.repository = license.repository.replace('git://', 'https://');
            if (license.repository.indexOf('github.com') > 0) {
              const version = license.name === 'moodlemobile' ? _this.appLicenseVersion : license.version;
              license.licenseUrl = `${license.repository}/blob/${version}/${license.licenseFile}`;
            }
          }
          return license;
        });
        _this.allLicenses.push(...(yield _features_editor_services_editor__WEBPACK_IMPORTED_MODULE_5__.CoreEditorService.getLicenseInformation()));
        _this.allLicenses.sort((a, b) => a.name.localeCompare(b.name));
        _this.filterLicenses();
        _this.error = false;
      } catch {
        _this.error = true;
      }
      _this.loaded = true;
    })();
  }
  /**
   * Filter licenses using filter text.
   */
  filterLicenses() {
    const filter = this.textFilter.trim().toLowerCase();
    if (filter == '') {
      this.filteredLicenses = this.allLicenses;
    } else {
      this.filteredLicenses = this.allLicenses.filter(license => license.name.toLowerCase().indexOf(filter) >= 0 || license.version.toLowerCase().indexOf(filter) >= 0 || typeof license.licenses === 'string' && license.licenses.toLowerCase().indexOf(filter) >= 0 || license.repository && license.repository.toLowerCase().indexOf(filter) >= 0 || license.publisher && license.publisher.toLowerCase().indexOf(filter) >= 0 || license.url && license.url.toLowerCase().indexOf(filter) >= 0 || license.email && license.email.toLowerCase().indexOf(filter) >= 0);
    }
    this.licenses = this.filteredLicenses.slice(0, CoreSettingsLicensesPage.LICENSES_PER_PAGE);
  }
  /**
   * Text filter changed.
   *
   * @param target Searchbar element.
   */
  filterChanged(target) {
    this.textFilter = target.value || '';
    this.filterLicenses();
  }
  get canLoadMore() {
    return this.licenses.length < this.filteredLicenses.length;
  }
  /**
   * Load more licenses.
   *
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   * @returns Resolved when done.
   */
  loadMore(infiniteComplete) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const start = _this2.licenses.length;
      const end = start + CoreSettingsLicensesPage.LICENSES_PER_PAGE;
      _this2.licenses.push(..._this2.filteredLicenses.slice(start, end));
      infiniteComplete?.();
    })();
  }
  static #_ = (() => _staticBlock = () => (this.LICENSES_PER_PAGE = 50, this.ɵfac = function CoreSettingsLicensesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSettingsLicensesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: CoreSettingsLicensesPage,
    selectors: [["page-core-app-settings-licenses"]],
    decls: 17,
    vars: 13,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["placeholderType", "column", "placeholderHeight", "48px", 3, "hideUntil"], [1, "ion-margin-vertical", 3, "ngModelChange", "ionInput", "ionCancel", "ngModel", "placeholder"], ["button", "", "core-link", "", 1, "ion-text-wrap", 3, "href", "autoLogin", "detail"], ["lines", "inset", 1, "ion-text-wrap"], [3, "action", "enabled"], ["target", "_blank", "fill", "clear", "slot", "end", "core-link", "", 3, "href", "autoLogin"], ["class", "ion-text-wrap", "lines", "inset", 4, "ngFor", "ngForOf"], [1, "item-heading"], ["core-link", "", 3, "href", "autoLogin"], ["core-link", "", 3, "href", "autoLogin", "showBrowserWarning"], ["target", "_blank", "fill", "clear", "slot", "end", "core-link", "", 3, "href", "autoLogin", "ariaLabel"], ["slot", "icon-only", "name", "fas-up-right-from-square", "aria-hidden", "true"]],
    template: function CoreSettingsLicensesPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "ion-content", 2)(10, "core-loading", 3)(11, "ion-searchbar", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsLicensesPage_Template_ion_searchbar_ngModelChange_11_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtwoWayBindingSet"](ctx.textFilter, $event) || (ctx.textFilter = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ionInput", function CoreSettingsLicensesPage_Template_ion_searchbar_ionInput_11_listener($event) {
          return ctx.filterChanged($event.target);
        })("ionCancel", function CoreSettingsLicensesPage_Template_ion_searchbar_ionCancel_11_listener($event) {
          return ctx.filterChanged($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](13, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](14, CoreSettingsLicensesPage_Conditional_14_Template, 7, 11, "ion-item", 5)(15, CoreSettingsLicensesPage_Conditional_15_Template, 1, 1, "ion-item", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "core-infinite-loading", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("action", function CoreSettingsLicensesPage_Template_core_infinite_loading_action_16_listener($event) {
          return ctx.loadMore($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](8, 9, "core.settings.opensourcelicenses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtwoWayProperty"]("ngModel", ctx.textFilter);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](12, 11, "core.filter"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](ctx.error ? 14 : 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("enabled", ctx.canLoadMore);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonSearchbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonBackButton, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_10__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_11__.CoreLoadingComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__.CoreFaIconDirective, _directives_link__WEBPACK_IMPORTED_MODULE_13__.CoreLinkDirective, _directives_content__WEBPACK_IMPORTED_MODULE_14__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_licenses_licenses_ts.js.map