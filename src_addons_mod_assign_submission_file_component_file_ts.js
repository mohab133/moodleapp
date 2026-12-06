"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_submission_file_component_file_ts"],{

/***/ 49851
/*!*****************************************************************!*\
  !*** ./src/addons/mod/assign/submission/file/component/file.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignSubmissionFileComponent: () => (/* binding */ AddonModAssignSubmissionFileComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_assign_services_assign__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/assign/services/assign */ 5505);
/* harmony import */ var _addons_mod_assign_services_assign_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/assign/services/assign-helper */ 20218);
/* harmony import */ var _addons_mod_assign_services_assign_offline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/mod/assign/services/assign-offline */ 4175);
/* harmony import */ var _services_file_session__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/file-session */ 24942);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _addons_mod_assign_classes_base_submission_plugin_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/assign/classes/base-submission-plugin-component */ 57102);
/* harmony import */ var _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @addons/mod/assign/constants */ 66016);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../constants */ 15152);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_files_files__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../../core/components/files/files */ 31498);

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













function AddonModAssignSubmissionFileComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label")(2, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "core-files", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r0.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("files", ctx_r0.files)("component", ctx_r0.component)("componentId", ctx_r0.assign.cmid)("alwaysDownload", true);
  }
}
function AddonModAssignSubmissionFileComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div")(1, "ion-item-divider", 3)(2, "ion-label")(3, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "core-attachments", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("sticky", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r0.plugin.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("files", ctx_r0.files)("maxSize", ctx_r0.maxSize)("maxSubmissions", ctx_r0.maxSubmissions)("courseId", ctx_r0.assign.course)("component", ctx_r0.component)("componentId", ctx_r0.assign.cmid)("acceptedTypes", ctx_r0.acceptedTypes)("allowOffline", ctx_r0.allowOffline);
  }
}
/**
 * Component to render a file submission plugin.
 */
class AddonModAssignSubmissionFileComponent extends _addons_mod_assign_classes_base_submission_plugin_component__WEBPACK_IMPORTED_MODULE_6__.AddonModAssignSubmissionPluginBaseComponent {
  constructor() {
    super(...arguments);
    this.component = _addons_mod_assign_constants__WEBPACK_IMPORTED_MODULE_7__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.files = [];
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.acceptedTypes = _this.configs?.filetypeslist;
      _this.maxSize = _this.configs?.maxsubmissionsizebytes ? parseInt(_this.configs.maxsubmissionsizebytes, 10) : undefined;
      _this.maxSubmissions = _this.configs?.maxfilesubmissions ? parseInt(_this.configs.maxfilesubmissions, 10) : undefined;
      // Get the offline data.
      const offlineData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_addons_mod_assign_services_assign_offline__WEBPACK_IMPORTED_MODULE_3__.AddonModAssignOffline.getSubmission(_this.assign.id), undefined);
      try {
        // Offline submission, get files if submission is not removed.
        if (offlineData?.plugindata?.files_filemanager) {
          const offlineDataFiles = offlineData.plugindata.files_filemanager;
          // It has offline data.
          let offlineFiles = [];
          if (offlineDataFiles.offline) {
            offlineFiles = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_addons_mod_assign_services_assign_helper__WEBPACK_IMPORTED_MODULE_2__.AddonModAssignHelper.getStoredSubmissionFiles(_this.assign.id, _constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MOD_ASSIGN_SUBMISSION_FILE_FOLDER_NAME), []);
          }
          _this.files = offlineDataFiles.online || [];
          _this.files = _this.files.concat(offlineFiles);
        } else {
          // No offline data, get the online files.
          _this.files = _addons_mod_assign_services_assign__WEBPACK_IMPORTED_MODULE_1__.AddonModAssign.getSubmissionPluginAttachments(_this.plugin);
        }
      } finally {
        _services_file_session__WEBPACK_IMPORTED_MODULE_4__.CoreFileSession.setFiles(_this.component, _this.assign.id, _this.files);
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModAssignSubmissionFileComponent_BaseFactory;
    return function AddonModAssignSubmissionFileComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModAssignSubmissionFileComponent_BaseFactory || (ɵAddonModAssignSubmissionFileComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetInheritedFactory"](AddonModAssignSubmissionFileComponent)))(__ngFactoryType__ || AddonModAssignSubmissionFileComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: AddonModAssignSubmissionFileComponent,
    selectors: [["addon-mod-assign-submission-file"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [[1, "ion-text-wrap"], [1, "item-heading"], [3, "files", "component", "componentId", "alwaysDownload"], [1, "ion-text-wrap", 3, "sticky"], [3, "files", "maxSize", "maxSubmissions", "courseId", "component", "componentId", "acceptedTypes", "allowOffline"]],
    template: function AddonModAssignSubmissionFileComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, AddonModAssignSubmissionFileComponent_Conditional_0_Template, 6, 5, "ion-item", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](1, AddonModAssignSubmissionFileComponent_Conditional_1_Template, 6, 10, "div");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.files && ctx.files.length && !ctx.edit ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.edit ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_12__.CoreAttachmentsComponent, _core_components_files_files__WEBPACK_IMPORTED_MODULE_13__.CoreFilesComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_submission_file_component_file_ts.js.map