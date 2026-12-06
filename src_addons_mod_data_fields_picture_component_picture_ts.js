"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_fields_picture_component_picture_ts"],{

/***/ 11023
/*!*****************************************************************!*\
  !*** ./src/addons/mod/data/fields/picture/component/picture.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataFieldPictureComponent: () => (/* binding */ AddonModDataFieldPictureComponent)
/* harmony export */ });
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _services_file_session__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/file-session */ 24942);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../classes/base-field-plugin-component */ 10093);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _addons_mod_data_constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @addons/mod/data/constants */ 95209);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_directives_external_content__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../../core/directives/external-content */ 10892);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;














function AddonModDataFieldPictureComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "core-input-errors", 4);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("errorText", ctx_r0.error);
  }
}
function AddonModDataFieldPictureComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "core-attachments", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](3, AddonModDataFieldPictureComponent_Conditional_0_Conditional_3_Template, 1, 1, "core-input-errors", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "ion-input", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("files", ctx_r0.files)("maxSize", ctx_r0.maxSizeBytes)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("allowOffline", true)("courseId", ctx_r0.database == null ? null : ctx_r0.database.course)("required", ctx_r0.field.required)("title", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](2, 13, "addon.mod_data_fields_picture.fieldtypelabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx_r0.error ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](5, 15, "addon.mod_data.alttext"))("formControlName", "f_" + ctx_r0.field.id + "_alttext")("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](6, 17, "addon.mod_data.alttext"));
  }
}
function AddonModDataFieldPictureComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "ion-input", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formControlName", "f_" + ctx_r0.field.id)("placeholder", ctx_r0.field.name);
  }
}
function AddonModDataFieldPictureComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AddonModDataFieldPictureComponent_Conditional_2_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r0.navigateEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "img", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("url", ctx_r0.imageUrl)("alt", ctx_r0.title);
  }
}
function AddonModDataFieldPictureComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "img", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("url", ctx_r0.imageUrl)("alt", ctx_r0.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("width", ctx_r0.width)("height", ctx_r0.height);
  }
}
/**
 * Component to render data picture field.
 */
class AddonModDataFieldPictureComponent extends _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_3__.AddonModDataFieldPluginBaseComponent {
  constructor() {
    super(...arguments);
    this.files = [];
  }
  /**
   * Get the files from the input value.
   *
   * @param value Input value.
   * @returns List of files.
   */
  getFiles(value) {
    let files = value?.files || [];
    // Reduce to first element.
    if (files.length > 0) {
      files = [files[0]];
    }
    return files;
  }
  /**
   * Find file in a list.
   *
   * @param files File list where to search.
   * @param filenameSeek Filename to search.
   * @returns File found or false.
   */
  findFile(files, filenameSeek) {
    return files.find(file => ('name' in file ? file.name : file.filename) == filenameSeek) || undefined;
  }
  /**
   * @inheritdoc
   */
  init() {
    if (this.searchMode) {
      this.addControl(`f_${this.field.id}`);
      return;
    }
    this.component = _addons_mod_data_constants__WEBPACK_IMPORTED_MODULE_5__.ADDON_MOD_DATA_COMPONENT_LEGACY;
    this.componentId = this.database.coursemodule;
    this.updateValue(this.value);
    if (this.editMode) {
      this.maxSizeBytes = parseInt(this.field.param3, 10);
      _services_file_session__WEBPACK_IMPORTED_MODULE_1__.CoreFileSession.setFiles(this.component, `${this.database.id}_${this.field.id}`, this.files);
      const alttext = this.value && this.value.content1 || '';
      this.addControl(`f_${this.field.id}_alttext`, alttext);
    }
  }
  /**
   * @inheritdoc
   */
  updateValue(value) {
    // Edit mode, the list shouldn't change so there is no need to watch it.
    const files = value?.files || [];
    // Get image or thumb.
    if (files.length > 0) {
      const filenameSeek = this.listMode ? `thumb_${value?.content}` : value?.content;
      this.image = this.findFile(files, filenameSeek || '');
      if (!this.image && this.listMode) {
        this.image = this.findFile(files, value?.content || '');
      }
      if (this.image) {
        this.files = [this.image];
      }
    } else {
      this.image = undefined;
      this.files = [];
    }
    if (!this.editMode) {
      this.entryId = value && value.recordid || undefined;
      this.title = value && value.content1 || '';
      this.imageUrl = undefined;
      setTimeout(() => {
        if (this.image) {
          this.imageUrl = 'name' in this.image ? _services_file__WEBPACK_IMPORTED_MODULE_4__.CoreFile.convertFileSrc(_services_file__WEBPACK_IMPORTED_MODULE_4__.CoreFile.getFileEntryURL(this.image)) // Is Offline.
          : _services_file_helper__WEBPACK_IMPORTED_MODULE_0__.CoreFileHelper.getFileUrl(this.image);
        }
      }, 1);
      this.width = _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.formatSizeUnits(this.field.param1);
      this.height = _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.formatSizeUnits(this.field.param2);
    }
  }
  /**
   * Navigate to the entry.
   */
  navigateEntry() {
    this.gotoEntry.emit(this.entryId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataFieldPictureComponent_BaseFactory;
    return function AddonModDataFieldPictureComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModDataFieldPictureComponent_BaseFactory || (ɵAddonModDataFieldPictureComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetInheritedFactory"](AddonModDataFieldPictureComponent)))(__ngFactoryType__ || AddonModDataFieldPictureComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: AddonModDataFieldPictureComponent,
    selectors: [["addon-mod-data-field-picture"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵInheritDefinitionFeature"]],
    decls: 4,
    vars: 4,
    consts: [[3, "formGroup"], [1, "as-link"], ["core-external-content", "", 1, "core-media-adapt-width", "list_picture", 3, "url", "alt"], ["maxSubmissions", "1", "acceptedTypes", "image", 3, "files", "maxSize", "component", "componentId", "allowOffline", "courseId", "required", "title"], [3, "errorText"], ["labelPlacement", "stacked", "type", "text", 3, "label", "formControlName", "placeholder"], ["type", "text", 3, "formControlName", "placeholder"], [1, "as-link", 3, "click"]],
    template: function AddonModDataFieldPictureComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](0, AddonModDataFieldPictureComponent_Conditional_0_Template, 7, 19, "ng-container", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](1, AddonModDataFieldPictureComponent_Conditional_1_Template, 2, 3, "ng-container", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](2, AddonModDataFieldPictureComponent_Conditional_2_Template, 2, 2, "button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](3, AddonModDataFieldPictureComponent_Conditional_3_Template, 1, 4, "img", 2);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx.editMode && ctx.form ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx.searchMode && ctx.form ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx.listMode && ctx.imageUrl ? 2 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](ctx.showMode && ctx.imageUrl ? 3 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.TextValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControlName, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_11__.CoreAttachmentsComponent, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_12__.CoreInputErrorsComponent, _core_directives_external_content__WEBPACK_IMPORTED_MODULE_13__.CoreExternalContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_fields_picture_component_picture_ts.js.map