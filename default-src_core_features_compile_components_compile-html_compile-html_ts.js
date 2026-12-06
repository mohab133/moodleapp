"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_compile_components_compile-html_compile-html_ts"],{

/***/ 16068
/*!*******************************************!*\
  !*** ./src/core/classes/errors/errors.ts ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getCoreErrorsExportedObjects: () => (/* binding */ getCoreErrorsExportedObjects)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);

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
 * Get core errors exported objects.
 *
 * @returns Core errors exported objects.
 */
function getCoreErrorsExportedObjects() {
  return _getCoreErrorsExportedObjects.apply(this, arguments);
}
function _getCoreErrorsExportedObjects() {
  _getCoreErrorsExportedObjects = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
    const {
      CoreError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./error */ 75629));
    const {
      CoreWSError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./wserror */ 43411));
    const {
      CoreCanceledError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./cancelederror */ 63508));
    const {
      CoreSilentError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./silenterror */ 29306));
    const {
      CoreAjaxError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./ajaxerror */ 82855));
    const {
      CoreAjaxWSError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./ajaxwserror */ 4573));
    const {
      CoreCaptureError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./captureerror */ 19751));
    const {
      CoreNetworkError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./network-error */ 49446));
    const {
      CoreSiteError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./siteerror */ 51092));
    const {
      CoreLoginError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./loginerror */ 99622));
    const {
      CoreErrorWithOptions
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./errorwithoptions */ 2243));
    const {
      CoreHttpError
    } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./httperror */ 95445));
    /* eslint-disable @typescript-eslint/naming-convention */
    return {
      CoreError,
      CoreWSError,
      CoreCanceledError,
      CoreSilentError,
      CoreAjaxError,
      CoreAjaxWSError,
      CoreCaptureError,
      CoreNetworkError,
      CoreSiteError,
      CoreLoginError,
      CoreErrorWithOptions,
      CoreHttpError
    };
    /* eslint-enable @typescript-eslint/naming-convention */
  });
  return _getCoreErrorsExportedObjects.apply(this, arguments);
}

/***/ },

/***/ 74978
/*!***************************************************************************!*\
  !*** ./src/core/features/compile/components/compile-html/compile-html.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCompileHtmlComponent: () => (/* binding */ CoreCompileHtmlComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_utils_signals__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/utils/signals */ 91919);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/compile/services/compile */ 48236);
/* harmony import */ var _static_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/angular */ 10709);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_ws__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/ws */ 98271);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);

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













const _c0 = ["dynamicComponent"];
/**
 * This component has a behaviour similar to $compile for AngularJS. Given an HTML code, it will compile it so all its
 * components and directives are instantiated.
 *
 * IMPORTANT: Use this component only if it is a must. It will create and compile a new component and module everytime this
 * component is used, so it can slow down the app.
 *
 * This component has its own module to prevent circular dependencies. If you want to use it,
 * you need to import CoreCompileHtmlComponent.
 *
 * You can provide some Javascript code (as text) to be executed inside the component. The context of the javascript code (this)
 * will be the component instance created to compile the template. This means your javascript code can interact with the template.
 * The component instance will have most of the providers so you can use them in the javascript code. E.g. if you want to use
 * CoreAppProvider, you can do it with "this.CoreAppProvider".
 */
class CoreCompileHtmlComponent {
  constructor() {
    this.extraImports = []; // Extra import modules.
    this.extraProviders = []; // Extra providers.
    this.forceCompile = false; // True to force compile even if the text/javascript hasn't changed.
    this.created = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter(); // Will emit an event when the component is instantiated.
    this.compiling = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter(); // Event that indicates whether the template is being compiled.
    this.loaded = false;
    // Get the container where to put the content.
    this.container = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.viewChild)('dynamicComponent', ...(ngDevMode ? [{
      debugName: "container",
      read: _angular_core__WEBPACK_IMPORTED_MODULE_5__.ViewContainerRef
    }] : [{
      read: _angular_core__WEBPACK_IMPORTED_MODULE_5__.ViewContainerRef
    }]));
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_5__.ElementRef).nativeElement;
    this.creatingComponent = false;
    this.pendingCalls = {};
    this.componentStyles = '';
    this.changeDetector = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef);
    this.injector = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injector);
    const differs = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.KeyValueDiffers);
    this.differ = differs.find([]).create();
  }
  /**
   * @inheritdoc
   */
  ngDoCheck() {
    if (!this.componentInstance || this.creatingComponent) {
      return;
    }
    // Check if there's any change in the jsData object.
    const changes = this.differ.diff(this.jsData || {});
    if (!changes) {
      return;
    }
    this.setInputData();
    if (this.componentInstance.ngOnChanges) {
      this.componentInstance.ngOnChanges(_static_angular__WEBPACK_IMPORTED_MODULE_8__.CoreAngular.createChangesFromKeyValueDiff(changes));
    }
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Only compile if text/javascript has changed or the forceCompile flag has been set to true.
      if (_this.text === undefined || !(changes.text || changes.javascript || changes.cssCode || changes.stylesPath || changes.forceCompile && _this.forceCompile)) {
        return;
      }
      // Create a new component and a new module.
      _this.creatingComponent = true;
      _this.compiling.emit(true);
      try {
        const componentClass = yield _this.getComponentClass();
        // Destroy previous components.
        _this.componentRef?.destroy();
        // Create the component.
        const container = _this.container();
        if (container) {
          yield _this.loadCSSCode();
          _this.componentRef = yield _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__.CoreCompile.createAndCompileComponent(_this.text, componentClass, container, _this.extraImports, _this.componentStyles);
          _this.element.addEventListener('submit', event => {
            event.preventDefault();
          });
        }
        _this.componentRef && _this.created.emit(_this.componentRef.instance);
        _this.loaded = true;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
        _this.loaded = true;
      } finally {
        _this.creatingComponent = false;
        _this.compiling.emit(false);
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.componentRef?.destroy();
  }
  /**
   * Retrieve the CSS code from the stylesPath if not loaded yet.
   */
  loadCSSCode() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Do not allow (yet) to load CSS code to a component that doesn't have text.
      if (!_this2.text) {
        _this2.componentStyles = '';
        return;
      }
      if (_this2.stylesPath && !_this2.cssCode) {
        _this2.cssCode = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__.CorePromiseUtils.ignoreErrors(_services_ws__WEBPACK_IMPORTED_MODULE_10__.CoreWS.getText(_this2.stylesPath));
      }
      // Prepend all CSS rules with :host to avoid conflicts.
      if (!_this2.cssCode || _this2.cssCode.includes(':host')) {
        _this2.componentStyles = _this2.cssCode ?? '';
        return;
      }
      // Prefix all CSS rules with the host attribute and [compiled-component-id].
      // We need [compiled-component-id] to increase the specificity of the prefix to 0,2,0.
      // This way rules added by the parent component using a class has the same base
      // specificity and do not override the added rules.
      _this2.componentStyles = _static_dom__WEBPACK_IMPORTED_MODULE_11__.CoreDom.prefixCSS(_this2.cssCode, ':host([compiled-component-id]) ::ng-deep', ':host([compiled-component-id])');
    })();
  }
  /**
   * Get a class that defines the dynamic component.
   *
   * @returns The component class.
   */
  getComponentClass() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // eslint-disable-next-line @typescript-eslint/no-this-alias
      const compileInstance = _this3;
      yield _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__.CoreCompile.loadLibraries();
      // Create the component, using the text as the template.
      return class CoreCompileHtmlFakeComponent {
        constructor() {
          this.ongoingLifecycleHooks = new Set();
          this.effectRefs = [];
          // Store this instance so it can be accessed by the outer component.
          compileInstance.componentInstance = this;
          // Create 2 empty properties that can be used by the template to store data.
          this['dataObject'] = {};
          this['dataArray'] = [];
          const effectWithContext = (0,_core_utils_signals__WEBPACK_IMPORTED_MODULE_2__.effectWithInjectionContext)(compileInstance.injector);
          // Inject the libraries.
          _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__.CoreCompile.injectLibraries(this, {
            extraLibraries: compileInstance.extraProviders,
            injector: compileInstance.injector,
            // Capture calls to effect to retrieve the effectRefs and destroy them when this component is destroyed.
            // Otherwise effects are only destroyed when the parent component is destroyed.
            effectWrapper: (effectFn, options) => {
              const effectRef = effectWithContext(effectFn, options);
              this.effectRefs.push(effectRef);
              return effectRef;
            }
          });
          // Always add these elements, they could be needed on component init (componentObservable).
          this['ChangeDetectorRef'] = compileInstance.changeDetector;
          this['componentContainer'] = compileInstance.element;
          // Add the data passed to the component.
          compileInstance.setInputData();
        }
        /**
         * @inheritdoc
         */
        ngOnInit() {
          // If there is some javascript to run, do it now.
          if (compileInstance.javascript) {
            _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__.CoreCompile.executeJavascript(this, compileInstance.javascript);
          }
          // Call the pending functions.
          for (const name in compileInstance.pendingCalls) {
            const pendingCall = compileInstance.pendingCalls[name];
            if (typeof this[name] === 'function') {
              // Call the function.
              Promise.resolve(this[name](...pendingCall.params)).then(pendingCall.defer.resolve).catch(pendingCall.defer.reject);
            } else {
              // Function not defined, resolve the promise.
              pendingCall.defer.resolve();
            }
          }
          compileInstance.pendingCalls = {};
        }
        /**
         * @inheritdoc
         */
        ngAfterContentInit() {
          this.callLifecycleHookOverride('ngAfterContentInit');
        }
        /**
         * @inheritdoc
         */
        ngAfterViewInit() {
          this.callLifecycleHookOverride('ngAfterViewInit');
        }
        /**
         * @inheritdoc
         */
        ngOnDestroy() {
          this.effectRefs.forEach(effectRef => effectRef.destroy());
          this.effectRefs = [];
          this.callLifecycleHookOverride('ngOnDestroy');
        }
        /**
         * Call a lifecycle method that can be overridden in plugins.
         *
         * This is necessary because overriding lifecycle hooks at runtime does not work in Angular. This may be happening
         * because lifecycle hooks are special methods treated by the Angular compiler, so it is possible that it's storing
         * a reference to the method defined during compilation. In order to work around that, this will call the actual method
         * from the plugin without causing infinite loops in case it wasn't overridden.
         *
         * @param method Lifecycle hook method name.
         */
        callLifecycleHookOverride(method) {
          if (this.ongoingLifecycleHooks.has(method)) {
            return;
          }
          this.ongoingLifecycleHooks.add(method);
          this[method]();
          this.ongoingLifecycleHooks.delete(method);
        }
      };
    })();
  }
  /**
   * Set the JS data as input data of the component instance.
   */
  setInputData() {
    if (!this.componentInstance) {
      return;
    }
    for (const name in this.jsData) {
      this.componentInstance[name] = this.jsData[name];
    }
  }
  /**
   * Call a certain function on the component instance.
   *
   * @param name Name of the function to call.
   * @param params List of params to send to the function.
   * @param callWhenCreated If this param is true and the component hasn't been created yet, call the function
   *                        once the component has been created.
   * @returns Result of the call. Undefined if no component instance or the function doesn't exist.
   */
  callComponentFunction(name, params, callWhenCreated = true) {
    if (this.componentInstance) {
      if (typeof this.componentInstance[name] === 'function') {
        return this.componentInstance[name](...(params || []));
      }
    } else if (callWhenCreated) {
      // Call it when the component is created.
      if (this.pendingCalls[name]) {
        // Call already pending, just update the params (allow only 1 call per function until it's initialized).
        this.pendingCalls[name].params = params;
        return this.pendingCalls[name].defer.promise;
      }
      const defer = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_6__.CorePromisedValue();
      this.pendingCalls[name] = {
        params,
        defer
      };
      return defer;
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCompileHtmlComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCompileHtmlComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: CoreCompileHtmlComponent,
    selectors: [["core-compile-html"]],
    viewQuery: function CoreCompileHtmlComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuerySignal"](ctx.container, _c0, 5, _angular_core__WEBPACK_IMPORTED_MODULE_5__.ViewContainerRef);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      text: "text",
      javascript: "javascript",
      jsData: "jsData",
      cssCode: "cssCode",
      stylesPath: "stylesPath",
      extraImports: "extraImports",
      extraProviders: "extraProviders",
      forceCompile: [2, "forceCompile", "forceCompile", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean]
    },
    outputs: {
      created: "created",
      compiling: "compiling"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵNgOnChangesFeature"]],
    decls: 3,
    vars: 1,
    consts: [["dynamicComponent", ""], [3, "hideUntil"]],
    template: function CoreCompileHtmlComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainer"](1, null, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("hideUntil", ctx.loaded);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__.CoreLoadingComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvbXBpbGUvY29tcG9uZW50cy9jb21waWxlLWh0bWwvY29tcGlsZS1odG1sLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLFFBQVEsaUJBQWlCLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7IGRpc3BsYXk6IGNvbnRlbnRzOyB9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 48236
/*!*******************************************************!*\
  !*** ./src/core/features/compile/services/compile.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCompile: () => (/* binding */ CoreCompile),
/* harmony export */   CoreCompileProvider: () => (/* binding */ CoreCompileProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_utils_signals__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/utils/signals */ 91919);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_core_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/core.module */ 5739);
/* harmony import */ var _features_block_block_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/block/block.module */ 65863);
/* harmony import */ var _features_comments_comments_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/comments/comments.module */ 2997);
/* harmony import */ var _features_contentlinks_contentlinks_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/contentlinks/contentlinks.module */ 28709);
/* harmony import */ var _features_course_course_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/course/course.module */ 50599);
/* harmony import */ var _features_courses_courses_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/courses/courses.module */ 59035);
/* harmony import */ var _features_editor_editor_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/editor/editor.module */ 83431);
/* harmony import */ var _features_enrol_enrol_module__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/enrol/enrol.module */ 33099);
/* harmony import */ var _features_fileuploader_fileuploader_module__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @features/fileuploader/fileuploader.module */ 14777);
/* harmony import */ var _features_filter_filter_module__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/filter/filter.module */ 93509);
/* harmony import */ var _features_grades_grades_module__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @features/grades/grades.module */ 84225);
/* harmony import */ var _features_h5p_h5p_module__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/h5p/h5p.module */ 55335);
/* harmony import */ var _features_login_login_module__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @features/login/login.module */ 75563);
/* harmony import */ var _features_mainmenu_mainmenu_module__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @features/mainmenu/mainmenu.module */ 46189);
/* harmony import */ var _features_native_native_module__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @features/native/native.module */ 64107);
/* harmony import */ var _features_pushnotifications_pushnotifications_module__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @features/pushnotifications/pushnotifications.module */ 16991);
/* harmony import */ var _features_question_question_module__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @features/question/question.module */ 88633);
/* harmony import */ var _features_rating_rating_module__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @features/rating/rating.module */ 791);
/* harmony import */ var _features_reminders_reminders_module__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @features/reminders/reminders.module */ 55183);
/* harmony import */ var _features_search_search_module__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @features/search/search.module */ 3397);
/* harmony import */ var _features_settings_settings_module__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @features/settings/settings.module */ 42599);
/* harmony import */ var _features_sharedfiles_sharedfiles_module__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @features/sharedfiles/sharedfiles.module */ 8891);
/* harmony import */ var _features_sitehome_sitehome_module__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @features/sitehome/sitehome.module */ 30421);
/* harmony import */ var _features_styles_styles_module__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @features/styles/styles.module */ 34877);
/* harmony import */ var _features_tag_tag_module__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @features/tag/tag.module */ 80411);
/* harmony import */ var _features_user_user_module__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! @features/user/user.module */ 85587);
/* harmony import */ var _features_xapi_xapi_module__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! @features/xapi/xapi.module */ 57673);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _core_utils_dayjs__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! @/core/utils/dayjs */ 94339);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _classes_base_sync__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! @classes/base-sync */ 42008);
/* harmony import */ var _static_array__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! @static/array */ 16406);
/* harmony import */ var _static_colors__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! @static/colors */ 5463);
/* harmony import */ var _static_countries__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! @static/countries */ 73665);
/* harmony import */ var _classes_delegate__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! @classes/delegate */ 59296);
/* harmony import */ var _static_directives_registry__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! @static/directives-registry */ 52057);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_file_utils__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(/*! @static/file-utils */ 31169);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_geolocation__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(/*! @services/geolocation */ 98347);
/* harmony import */ var _static_iframe__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(/*! @static/iframe */ 24103);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_54__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _static_media__WEBPACK_IMPORTED_MODULE_55__ = __webpack_require__(/*! @static/media */ 63951);
/* harmony import */ var _static_mimetype__WEBPACK_IMPORTED_MODULE_56__ = __webpack_require__(/*! @static/mimetype */ 28951);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_57__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_58__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _static_opener__WEBPACK_IMPORTED_MODULE_59__ = __webpack_require__(/*! @static/opener */ 70584);
/* harmony import */ var _static_path__WEBPACK_IMPORTED_MODULE_60__ = __webpack_require__(/*! @static/path */ 340);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_61__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_sso__WEBPACK_IMPORTED_MODULE_62__ = __webpack_require__(/*! @static/sso */ 91624);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_63__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_64__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_65__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_66__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_67__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _static_window__WEBPACK_IMPORTED_MODULE_68__ = __webpack_require__(/*! @static/window */ 97779);
/* harmony import */ var _classes_errors_errors__WEBPACK_IMPORTED_MODULE_69__ = __webpack_require__(/*! @classes/errors/errors */ 16068);
/* harmony import */ var _addons_badges_badges_module__WEBPACK_IMPORTED_MODULE_70__ = __webpack_require__(/*! @addons/badges/badges.module */ 62899);
/* harmony import */ var _addons_calendar_calendar_module__WEBPACK_IMPORTED_MODULE_71__ = __webpack_require__(/*! @addons/calendar/calendar.module */ 61979);
/* harmony import */ var _addons_competency_competency_module__WEBPACK_IMPORTED_MODULE_72__ = __webpack_require__(/*! @addons/competency/competency.module */ 62481);
/* harmony import */ var _addons_coursecompletion_coursecompletion_module__WEBPACK_IMPORTED_MODULE_73__ = __webpack_require__(/*! @addons/coursecompletion/coursecompletion.module */ 74509);
/* harmony import */ var _addons_messageoutput_messageoutput_module__WEBPACK_IMPORTED_MODULE_74__ = __webpack_require__(/*! @addons/messageoutput/messageoutput.module */ 89553);
/* harmony import */ var _addons_messages_messages_module__WEBPACK_IMPORTED_MODULE_75__ = __webpack_require__(/*! @addons/messages/messages.module */ 42279);
/* harmony import */ var _addons_mod_assign_assign_module__WEBPACK_IMPORTED_MODULE_76__ = __webpack_require__(/*! @addons/mod/assign/assign.module */ 87632);
/* harmony import */ var _addons_mod_quiz_quiz_module__WEBPACK_IMPORTED_MODULE_77__ = __webpack_require__(/*! @addons/mod/quiz/quiz.module */ 15276);
/* harmony import */ var _addons_mod_workshop_workshop_module__WEBPACK_IMPORTED_MODULE_78__ = __webpack_require__(/*! @addons/mod/workshop/workshop.module */ 35192);
/* harmony import */ var _addons_notes_notes_module__WEBPACK_IMPORTED_MODULE_79__ = __webpack_require__(/*! @addons/notes/notes.module */ 55837);
/* harmony import */ var _addons_notifications_notifications_module__WEBPACK_IMPORTED_MODULE_80__ = __webpack_require__(/*! @addons/notifications/notifications.module */ 35525);
/* harmony import */ var _addons_privatefiles_privatefiles_module__WEBPACK_IMPORTED_MODULE_81__ = __webpack_require__(/*! @addons/privatefiles/privatefiles.module */ 41923);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_82__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_83__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _features_autologout_services_autologout__WEBPACK_IMPORTED_MODULE_84__ = __webpack_require__(/*! @features/autologout/services/autologout */ 61798);
/* harmony import */ var _features_siteplugins_siteplugins_module__WEBPACK_IMPORTED_MODULE_85__ = __webpack_require__(/*! @features/siteplugins/siteplugins.module */ 4519);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_86__ = __webpack_require__(/*! @classes/errors/error */ 75629);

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







// Import core services and exported directives/objects.




























// Import other libraries and providers.





// Import core classes that can be useful for site plugins.



























// Import addon providers. Do not import database module because it causes circular dependencies.












// Import some addon modules that define components, directives and pipes. Only import the important ones.






/**
 * Service to provide functionalities regarding compiling dynamic HTML and Javascript.
 */
class CoreCompileProvider {
  constructor() {
    this.injector = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_1__.Injector);
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_6__.CoreLogger.getInstance('CoreCompileProvider');
    this.componentId = 0;
  }
  // Other Ionic/Angular providers that don't depend on where they are injected.

  // List of imports for dynamic module. Since the template can have any component we need to import all core components modules.

  /**
   * Create and compile a dynamic component.
   *
   * @param template The template of the component.
   * @param componentClass The JS class of the component.
   * @param viewContainerRef View container reference to inject the component.
   * @param extraImports Extra imported modules if needed and not imported by this class.
   * @param styles CSS code to apply to the component.
   * @returns Promise resolved with the component reference.
   */
  createAndCompileComponent(_x, _x2, _x3) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (template, componentClass, viewContainerRef, extraImports = [],
    // eslint-disable-line @typescript-eslint/no-explicit-any
    styles) {
      // Import the Angular compiler to be able to compile components in runtime.
      yield __webpack_require__.e(/*! import() */ "node_modules_angular_compiler_fesm2022_compiler_mjs").then(__webpack_require__.bind(__webpack_require__, /*! @angular/compiler */ 45568));
      const lazyImports = yield Promise.all(CoreCompileProvider.LAZY_IMPORTS.map(getModules => getModules()));
      const imports = [...lazyImports.flat(), ...CoreCompileProvider.IMPORTS, ...extraImports];
      // Create the component using the template and the class.
      const component = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
        template,
        host: {
          'compiled-component-id': String(_this.componentId++)
        },
        styles,
        imports,
        schemas: [_angular_core__WEBPACK_IMPORTED_MODULE_2__.NO_ERRORS_SCHEMA]
      })(componentClass);
      try {
        viewContainerRef.clear();
        return viewContainerRef.createComponent(component);
      } catch (error) {
        _this.logger.error('Error compiling template', template);
        _this.logger.error(error);
        error.message = 'Template has some errors and cannot be displayed.';
        throw error;
      }
    }).apply(this, arguments);
  }
  /**
   * Eval some javascript using the context of the function.
   *
   * @param javascript The javascript to eval.
   * @returns Result of the eval.
   */
  evalInContext(javascript) {
    // eslint-disable-next-line no-eval
    return eval(javascript);
  }
  /**
   * Execute some javascript code, using a certain instance as the context.
   *
   * @param instance Instance to use as the context. In the JS code, "this" will be this instance.
   * @param javascript The javascript code to eval.
   * @returns Result of the javascript execution.
   */
  executeJavascript(instance, javascript) {
    try {
      return this.evalInContext.call(instance, javascript);
    } catch (ex) {
      this.logger.error('Error evaluating javascript', ex);
    }
  }
  /**
   * Inject all the core libraries in a certain object.
   *
   * @param instance The instance where to inject the libraries.
   * @param options Options.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  injectLibraries(instance, options = {}) {
    if (!this.libraries || !this.exportedObjects) {
      throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_86__.CoreError('Libraries not loaded. You need to call loadLibraries before calling injectLibraries.');
    }
    const libraries = [...this.libraries, ...(options.extraLibraries ?? [])];
    const injector = options.injector ?? this.injector;
    // We cannot inject anything to this constructor. Use the Injector to inject all the providers into the instance.
    for (const i in libraries) {
      const libraryDef = libraries[i];
      if (typeof libraryDef === 'function' && libraryDef.name) {
        try {
          // Inject the provider to the instance. We use the class name as the property name.
          instance[libraryDef.name.replace(/DelegateService$/, 'Delegate')] = injector.get(libraryDef);
        } catch (ex) {
          this.logger.error('Error injecting provider', libraryDef.name, ex);
        }
      }
    }
    // Inject current service.
    instance['CoreCompileProvider'] = this;
    // Add some final classes.
    instance['Validators'] = _angular_forms__WEBPACK_IMPORTED_MODULE_39__.Validators;
    instance['CoreEventsProvider'] = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents;
    instance['CoreLoggerProvider'] = _static_logger__WEBPACK_IMPORTED_MODULE_6__.CoreLogger;
    /**
     * @deprecated since 5.0, plugins should use native Date parsing functions instead.
     * Also now it uses dayjs.
     */
    instance['moment'] = _core_utils_dayjs__WEBPACK_IMPORTED_MODULE_41__.dayjs;
    instance['Md5'] = ts_md5__WEBPACK_IMPORTED_MODULE_42__.Md5;
    instance['signal'] = _angular_core__WEBPACK_IMPORTED_MODULE_1__.signal;
    instance['computed'] = _angular_core__WEBPACK_IMPORTED_MODULE_3__.computed;
    instance['untracked'] = _angular_core__WEBPACK_IMPORTED_MODULE_3__.untracked;
    instance['effect'] = options.effectWrapper ?? (0,_core_utils_signals__WEBPACK_IMPORTED_MODULE_9__.effectWithInjectionContext)(injector);
    instance['CoreNetwork'] = _services_network__WEBPACK_IMPORTED_MODULE_57__.CoreNetwork.instance;
    instance['CoreArray'] = _static_array__WEBPACK_IMPORTED_MODULE_44__.CoreArray;
    instance['CoreColors'] = _static_colors__WEBPACK_IMPORTED_MODULE_45__.CoreColors;
    instance['CoreCountries'] = _static_countries__WEBPACK_IMPORTED_MODULE_46__.CoreCountries;
    instance['CoreDirectivesRegistry'] = _static_directives_registry__WEBPACK_IMPORTED_MODULE_48__.CoreDirectivesRegistry;
    instance['CoreDom'] = _static_dom__WEBPACK_IMPORTED_MODULE_49__.CoreDom;
    instance['CoreFileUtils'] = _static_file_utils__WEBPACK_IMPORTED_MODULE_50__.CoreFileUtils;
    instance['CoreForms'] = _static_form__WEBPACK_IMPORTED_MODULE_51__.CoreForms;
    instance['CoreIframe'] = _static_iframe__WEBPACK_IMPORTED_MODULE_53__.CoreIframe;
    instance['CoreKeyboard'] = _static_keyboard__WEBPACK_IMPORTED_MODULE_54__.CoreKeyboard;
    instance['CoreMedia'] = _static_media__WEBPACK_IMPORTED_MODULE_55__.CoreMedia;
    instance['CoreMimetype'] = _static_mimetype__WEBPACK_IMPORTED_MODULE_56__.CoreMimetype;
    instance['CoreObject'] = _static_object__WEBPACK_IMPORTED_MODULE_58__.CoreObject;
    instance['CoreOpener'] = _static_opener__WEBPACK_IMPORTED_MODULE_59__.CoreOpener;
    instance['CorePath'] = _static_path__WEBPACK_IMPORTED_MODULE_60__.CorePath;
    instance['CorePlatform'] = _services_platform__WEBPACK_IMPORTED_MODULE_83__.CorePlatform.instance;
    instance['CorePromiseUtils'] = _static_promise_utils__WEBPACK_IMPORTED_MODULE_61__.CorePromiseUtils;
    instance['CoreSSO'] = _static_sso__WEBPACK_IMPORTED_MODULE_62__.CoreSSO;
    instance['CoreSyncBaseProvider'] = _classes_base_sync__WEBPACK_IMPORTED_MODULE_43__.CoreSyncBaseProvider;
    instance['CoreText'] = _static_text__WEBPACK_IMPORTED_MODULE_63__.CoreText;
    instance['CoreTime'] = _static_time__WEBPACK_IMPORTED_MODULE_64__.CoreTime;
    instance['CoreUrl'] = _static_url__WEBPACK_IMPORTED_MODULE_65__.CoreUrl;
    instance['CoreUtils'] = _static_utils__WEBPACK_IMPORTED_MODULE_66__.CoreUtils;
    instance['CoreWait'] = _static_wait__WEBPACK_IMPORTED_MODULE_67__.CoreWait;
    instance['CoreWindow'] = _static_window__WEBPACK_IMPORTED_MODULE_68__.CoreWindow;
    instance['CoreDelegate'] = _classes_delegate__WEBPACK_IMPORTED_MODULE_47__.CoreDelegate;
    instance['CorePromisedValue'] = _classes_promised_value__WEBPACK_IMPORTED_MODULE_82__.CorePromisedValue;
    /**
     * @deprecated since 5.0, geolocation is deprecated and will be removed in future versions.
     */
    instance['CoreGeolocationError'] = _services_geolocation__WEBPACK_IMPORTED_MODULE_52__.CoreGeolocationError; // eslint-disable-line @typescript-eslint/no-deprecated
    instance['CoreGeolocationErrorReason'] = _services_geolocation__WEBPACK_IMPORTED_MODULE_52__.CoreGeolocationErrorReason; // eslint-disable-line @typescript-eslint/no-deprecated
    // Inject exported objects.
    for (const name in this.exportedObjects) {
      instance[name] = this.exportedObjects[name];
    }
  }
  /**
   * Load all the libraries needed for the compile service.
   */
  loadLibraries() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.libraries) {
        _this2.libraries = yield _this2.getLibraries();
      }
      if (!_this2.exportedObjects) {
        _this2.exportedObjects = yield _this2.getExportedObjects();
      }
    })();
  }
  /**
   * Get lazy libraries to inject.
   *
   * @returns Lazy libraries.
   */
  getLibraries() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const services = yield Promise.all([(0,_core_core_module__WEBPACK_IMPORTED_MODULE_11__.getCoreServices)(), (0,_features_block_block_module__WEBPACK_IMPORTED_MODULE_12__.getBlockServices)(), (0,_features_comments_comments_module__WEBPACK_IMPORTED_MODULE_13__.getCommentsServices)(), (0,_features_contentlinks_contentlinks_module__WEBPACK_IMPORTED_MODULE_14__.getContentLinksServices)(), (0,_features_course_course_module__WEBPACK_IMPORTED_MODULE_15__.getCourseServices)(), (0,_features_courses_courses_module__WEBPACK_IMPORTED_MODULE_16__.getCoursesServices)(), (0,_features_editor_editor_module__WEBPACK_IMPORTED_MODULE_17__.getEditorServices)(), (0,_features_enrol_enrol_module__WEBPACK_IMPORTED_MODULE_18__.getEnrolServices)(), (0,_features_fileuploader_fileuploader_module__WEBPACK_IMPORTED_MODULE_19__.getFileUploadedServices)(), (0,_features_filter_filter_module__WEBPACK_IMPORTED_MODULE_20__.getFilterServices)(), (0,_features_grades_grades_module__WEBPACK_IMPORTED_MODULE_21__.getGradesServices)(), (0,_features_h5p_h5p_module__WEBPACK_IMPORTED_MODULE_22__.getH5PServices)(), (0,_features_login_login_module__WEBPACK_IMPORTED_MODULE_23__.getLoginServices)(), (0,_features_mainmenu_mainmenu_module__WEBPACK_IMPORTED_MODULE_24__.getMainMenuServices)(), (0,_features_native_native_module__WEBPACK_IMPORTED_MODULE_25__.getNativeServices)(), (0,_features_pushnotifications_pushnotifications_module__WEBPACK_IMPORTED_MODULE_26__.getPushNotificationsServices)(), (0,_features_question_question_module__WEBPACK_IMPORTED_MODULE_27__.getQuestionServices)(), (0,_features_rating_rating_module__WEBPACK_IMPORTED_MODULE_28__.getRatingServices)(), (0,_features_search_search_module__WEBPACK_IMPORTED_MODULE_30__.getSearchServices)(), (0,_features_settings_settings_module__WEBPACK_IMPORTED_MODULE_31__.getSettingsServices)(), (0,_features_sharedfiles_sharedfiles_module__WEBPACK_IMPORTED_MODULE_32__.getSharedFilesServices)(), (0,_features_sitehome_sitehome_module__WEBPACK_IMPORTED_MODULE_33__.getSiteHomeServices)(), (0,_features_styles_styles_module__WEBPACK_IMPORTED_MODULE_34__.getStyleServices)(), (0,_features_tag_tag_module__WEBPACK_IMPORTED_MODULE_35__.getTagServices)(), (0,_features_user_user_module__WEBPACK_IMPORTED_MODULE_36__.getUsersServices)(), (0,_features_xapi_xapi_module__WEBPACK_IMPORTED_MODULE_37__.getXAPIServices)(), (0,_addons_badges_badges_module__WEBPACK_IMPORTED_MODULE_70__.getBadgesServices)(), (0,_addons_calendar_calendar_module__WEBPACK_IMPORTED_MODULE_71__.getCalendarServices)(), (0,_addons_competency_competency_module__WEBPACK_IMPORTED_MODULE_72__.getCompetencyServices)(), (0,_addons_coursecompletion_coursecompletion_module__WEBPACK_IMPORTED_MODULE_73__.getCourseCompletionServices)(), (0,_addons_messageoutput_messageoutput_module__WEBPACK_IMPORTED_MODULE_74__.getMessageOutputServices)(), (0,_addons_messages_messages_module__WEBPACK_IMPORTED_MODULE_75__.getMessagesServices)(), (0,_addons_mod_assign_assign_module__WEBPACK_IMPORTED_MODULE_76__.getModAssignServices)(), (0,_addons_mod_quiz_quiz_module__WEBPACK_IMPORTED_MODULE_77__.getModQuizServices)(), (0,_addons_mod_workshop_workshop_module__WEBPACK_IMPORTED_MODULE_78__.getModWorkshopServices)(), (0,_addons_notes_notes_module__WEBPACK_IMPORTED_MODULE_79__.getNotesServices)(), (0,_addons_notifications_notifications_module__WEBPACK_IMPORTED_MODULE_80__.getNotificationsServices)(), (0,_addons_privatefiles_privatefiles_module__WEBPACK_IMPORTED_MODULE_81__.getPrivateFilesServices)(), (0,_features_reminders_reminders_module__WEBPACK_IMPORTED_MODULE_29__.getRemindersServices)(), (0,_features_siteplugins_siteplugins_module__WEBPACK_IMPORTED_MODULE_85__.getSitePluginsServices)()]);
      const lazyLibraries = services.flat();
      return [...lazyLibraries, _features_autologout_services_autologout__WEBPACK_IMPORTED_MODULE_84__.CoreAutoLogoutService, ...CoreCompileProvider.OTHER_SERVICES];
    })();
  }
  /**
   * Get lazy exported objects to inject.
   *
   * @returns Lazy exported objects.
   */
  getExportedObjects() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const objects = yield Promise.all([(0,_core_core_module__WEBPACK_IMPORTED_MODULE_11__.getCoreExportedObjects)(), (0,_classes_errors_errors__WEBPACK_IMPORTED_MODULE_69__.getCoreErrorsExportedObjects)(), (0,_features_course_course_module__WEBPACK_IMPORTED_MODULE_15__.getCourseExportedObjects)(), (0,_features_courses_courses_module__WEBPACK_IMPORTED_MODULE_16__.getCoursesExportedObjects)(), (0,_features_mainmenu_mainmenu_module__WEBPACK_IMPORTED_MODULE_24__.getMainMenuExportedObjects)(), (0,_features_contentlinks_contentlinks_module__WEBPACK_IMPORTED_MODULE_14__.getContentLinksExportedObjects)(), (0,_features_siteplugins_siteplugins_module__WEBPACK_IMPORTED_MODULE_85__.getSitePluginsExportedObjects)()]);
      return Object.assign({}, ...objects);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.OTHER_SERVICES = [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateService, _angular_common_http__WEBPACK_IMPORTED_MODULE_40__.HttpClient, _angular_platform_browser__WEBPACK_IMPORTED_MODULE_38__.DomSanitizer, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ActionSheetController, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.AlertController, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.LoadingController, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.PopoverController, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ToastController, _angular_forms__WEBPACK_IMPORTED_MODULE_39__.FormBuilder], this.IMPORTS = [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule], this.LAZY_IMPORTS = [_features_block_block_module__WEBPACK_IMPORTED_MODULE_12__.getBlockExportedDirectives, _features_course_course_module__WEBPACK_IMPORTED_MODULE_15__.getCourseExportedDirectives, _features_courses_courses_module__WEBPACK_IMPORTED_MODULE_16__.getCoursesExportedDirectives, _features_editor_editor_module__WEBPACK_IMPORTED_MODULE_17__.getEditorExportedDirectives, _features_question_question_module__WEBPACK_IMPORTED_MODULE_27__.getQuestionExportedDirectives, _features_reminders_reminders_module__WEBPACK_IMPORTED_MODULE_29__.getRemindersExportedDirectives, _features_search_search_module__WEBPACK_IMPORTED_MODULE_30__.getSearchExportedDirectives, _features_siteplugins_siteplugins_module__WEBPACK_IMPORTED_MODULE_85__.getSitePluginsExportedDirectives, _features_user_user_module__WEBPACK_IMPORTED_MODULE_36__.getUsersExportedDirectives], this.ɵfac = function CoreCompileProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCompileProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: CoreCompileProvider,
    factory: CoreCompileProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreCompile = (0,_singletons__WEBPACK_IMPORTED_MODULE_8__.makeSingleton)(CoreCompileProvider);

/***/ },

/***/ 98347
/*!******************************************!*\
  !*** ./src/core/services/geolocation.ts ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreGeolocation: () => (/* binding */ CoreGeolocation),
/* harmony export */   CoreGeolocationError: () => (/* binding */ CoreGeolocationError),
/* harmony export */   CoreGeolocationErrorReason: () => (/* binding */ CoreGeolocationErrorReason),
/* harmony export */   CoreGeolocationProvider: () => (/* binding */ CoreGeolocationProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;





/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
class CoreGeolocationProvider {
  constructor() {
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_3__.CoreLogger.getInstance('CoreGeolocationProvider');
  }
  /**
   * Get current user coordinates.
   *
   * @throws {CoreGeolocationError}
   * @returns Promise resolved with the geolocation coordinates.
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  getCoordinates() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.locationnolongeravailable', {
        howToObtain: _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.howtoobtaincoordinates', {
          url: _static_url__WEBPACK_IMPORTED_MODULE_4__.CoreUrl.buildMapsURL()
        })
      }));
    })();
  }
  /**
   * Make sure that using device location has been authorized and ask for permission if it hasn't.
   *
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  authorizeLocation() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Make sure that location is enabled and open settings to enable it if necessary.
   *
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  enableLocation() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Prechecks if it can request location services.
   *
   * @returns If location can be requested.
   * @deprecated since 5.0. Geo location is no longer available in the app.
   */
  canRequest() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return false;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreGeolocationProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreGeolocationProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
    token: CoreGeolocationProvider,
    factory: CoreGeolocationProvider.ɵfac,
    providedIn: 'root'
  })))();
}
/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
_staticBlock();
const CoreGeolocation = (0,_singletons__WEBPACK_IMPORTED_MODULE_2__.makeSingleton)(CoreGeolocationProvider); // eslint-disable-line @typescript-eslint/no-deprecated
/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
var CoreGeolocationErrorReason;
(function (CoreGeolocationErrorReason) {
  CoreGeolocationErrorReason["PERMISSION_DENIED"] = "permission-denied";
  CoreGeolocationErrorReason["LOCATION_NOT_ENABLED"] = "location-not-enabled";
})(CoreGeolocationErrorReason || (CoreGeolocationErrorReason = {}));
/**
 * @deprecated since 5.0. Geo location is no longer available in the app.
 */
class CoreGeolocationError extends _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError {
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  constructor(reason) {
    super(`GeolocationError: ${reason}`);
    this.reason = reason;
  }
}

/***/ },

/***/ 91919
/*!***********************************!*\
  !*** ./src/core/utils/signals.ts ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   effectWithInjectionContext: () => (/* binding */ effectWithInjectionContext)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 53705);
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
 * Return an effect wrapper that can be used to create an effect with a certain injection context.
 * Example:
 *
 * ```
 * const effectWrapper = effectWithInjectionContext(injector);
 *
 * effectWrapper(() => {
 *    // Your effect code here.
 * });
 * ```
 *
 * @param injector Injector to use for the effect.
 * @returns Function to create the effect.
 */
function effectWithInjectionContext(injector) {
  return (effectFn, options) => (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.effect)(effectFn, {
    ...options,
    injector
  });
}

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_compile_components_compile-html_compile-html_ts.js.map