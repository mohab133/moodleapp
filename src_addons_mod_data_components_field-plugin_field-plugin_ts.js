"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_components_field-plugin_field-plugin_ts"],{

/***/ 85788
/*!*********************************************************************!*\
  !*** ./src/addons/mod/data/components/field-plugin/field-plugin.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataFieldPluginComponent: () => (/* binding */ AddonModDataFieldPluginComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../core/components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _services_data_fields_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/data-fields-delegate */ 92931);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants */ 95209);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);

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
 * Component that displays a database field plugin.
 */
class AddonModDataFieldPluginComponent {
  constructor() {
    this.dynamicComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_3__.CoreDynamicComponent, ...(ngDevMode ? [{
      debugName: "dynamicComponent"
    }] : []));
    this.recordHasOffline = false; // Whether the record this field belongs to has offline data.
    this.gotoEntry = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter(); // Action to perform.
    // Output called when the field is initialized with a value and it didn't have one already.
    this.onFieldInit = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.fieldLoaded = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.field) {
        _this.fieldLoaded = true;
        return;
      }
      try {
        // Check if the plugin has defined its own component to render itself.
        _this.fieldComponent = yield _services_data_fields_delegate__WEBPACK_IMPORTED_MODULE_4__.AddonModDataFieldsDelegate.getComponentForField(_this.field);
        if (_this.fieldComponent) {
          // Prepare the data to pass to the component.
          _this.pluginData = {
            mode: _this.mode,
            field: _this.field,
            value: _this.value,
            database: _this.database,
            error: _this.error,
            form: _this.form,
            searchFields: _this.searchFields,
            recordHasOffline: _this.recordHasOffline,
            gotoEntry: _this.gotoEntry,
            onFieldInit: _this.onFieldInit
          };
        }
      } finally {
        _this.fieldLoaded = true;
      }
    })();
  }
  /**
   * Component being changed.
   */
  ngOnChanges(changes) {
    if (this.fieldLoaded && this.pluginData) {
      if (this.mode == _constants__WEBPACK_IMPORTED_MODULE_5__.AddonModDataTemplateMode.EDIT && changes.error) {
        this.pluginData.error = changes.error.currentValue;
      }
      if ((this.mode == _constants__WEBPACK_IMPORTED_MODULE_5__.AddonModDataTemplateMode.SHOW || this.mode == _constants__WEBPACK_IMPORTED_MODULE_5__.AddonModDataTemplateMode.LIST) && changes.value) {
        this.pluginData.value = changes.value.currentValue;
      }
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModDataFieldPluginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModDataFieldPluginComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonModDataFieldPluginComponent,
    selectors: [["addon-mod-data-field-plugin"]],
    viewQuery: function AddonModDataFieldPluginComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuerySignal"](ctx.dynamicComponent, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_3__.CoreDynamicComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      mode: "mode",
      field: "field",
      value: "value",
      database: "database",
      error: "error",
      form: "form",
      searchFields: "searchFields",
      recordHasOffline: [2, "recordHasOffline", "recordHasOffline", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean]
    },
    outputs: {
      gotoEntry: "gotoEntry",
      onFieldInit: "onFieldInit"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
    decls: 2,
    vars: 4,
    consts: [[3, "component", "data"], [3, "hideUntil", "fullscreen"]],
    template: function AddonModDataFieldPluginComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "core-dynamic-component", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("component", ctx.fieldComponent)("data", ctx.pluginData);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("hideUntil", ctx.fieldLoaded)("fullscreen", false);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_3__.CoreDynamicComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_8__.CoreLoadingComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_components_field-plugin_field-plugin_ts.js.map