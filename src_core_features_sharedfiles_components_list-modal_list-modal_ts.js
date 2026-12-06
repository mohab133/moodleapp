"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_sharedfiles_components_list-modal_list-modal_ts"],{

/***/ 34399
/*!***************************************************************************!*\
  !*** ./src/core/features/sharedfiles/components/list-modal/list-modal.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSharedFilesListModalComponent: () => (/* binding */ CoreSharedFilesListModalComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _static_file_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/file-utils */ 31169);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _list_list__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../list/list */ 87207);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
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
 * Modal to display the list of shared files.
 */
class CoreSharedFilesListModalComponent {
  constructor() {
    this.manage = false;
    this.pick = false; // To pick a file you MUST use a modal.
    this.hideSitePicker = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.calculateTitle(this.path);
  }
  /**
   * Calculate the title.
   *
   * @param path Path to use.
   */
  calculateTitle(path) {
    if (path) {
      this.title = _static_file_utils__WEBPACK_IMPORTED_MODULE_2__.CoreFileUtils.getFileAndDirectoryFromPath(path).name;
    } else {
      this.title = _singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant('core.sharedfiles.sharedfiles');
    }
  }
  /**
   * Close modal.
   */
  closeModal() {
    _singletons__WEBPACK_IMPORTED_MODULE_3__.ModalController.dismiss();
  }
  /**
   * A file was picked.
   *
   * @param file Picked file.
   */
  filePicked(file) {
    _singletons__WEBPACK_IMPORTED_MODULE_3__.ModalController.dismiss(file);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSharedFilesListModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSharedFilesListModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: CoreSharedFilesListModalComponent,
    selectors: [["core-shared-files-list-modal"]],
    inputs: {
      siteId: "siteId",
      mimetypes: "mimetypes",
      manage: [2, "manage", "manage", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      pick: [2, "pick", "pick", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      path: "path",
      hideSitePicker: [2, "hideSitePicker", "hideSitePicker", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean]
    },
    decls: 11,
    vars: 11,
    consts: [["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-xmark", "slot", "icon-only", "aria-hidden", "true"], [3, "onPathChanged", "onFilePicked", "siteId", "mimetypes", "isModal", "manage", "pick", "path", "showSitePicker"]],
    template: function CoreSharedFilesListModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "ion-buttons", 0)(6, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CoreSharedFilesListModalComponent_Template_ion_button_click_6_listener() {
          return ctx.closeModal();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](8, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "ion-content")(10, "core-shared-files-list", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("onPathChanged", function CoreSharedFilesListModalComponent_Template_core_shared_files_list_onPathChanged_10_listener($event) {
          return ctx.calculateTitle($event);
        })("onFilePicked", function CoreSharedFilesListModalComponent_Template_core_shared_files_list_onFilePicked_10_listener($event) {
          return ctx.filePicked($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx.title);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](7, 9, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("siteId", ctx.siteId)("mimetypes", ctx.mimetypes)("isModal", true)("manage", ctx.manage)("pick", ctx.pick)("path", ctx.path)("showSitePicker", !ctx.hideSitePicker);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonToolbar, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_7__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_8__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_9__.CoreUpdateNonReactiveAttributesDirective, _list_list__WEBPACK_IMPORTED_MODULE_4__.CoreSharedFilesListComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_sharedfiles_components_list-modal_list-modal_ts.js.map