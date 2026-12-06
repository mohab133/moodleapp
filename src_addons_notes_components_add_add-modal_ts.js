"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_notes_components_add_add-modal_ts"],{

/***/ 94956
/*!******************************************************!*\
  !*** ./src/addons/notes/components/add/add-modal.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonNotesAddComponent: () => (/* binding */ AddonNotesAddComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/notes/services/notes */ 90378);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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

















const _c0 = ["itemEdit"];
/**
 * Component that displays a text area for composing a note.
 */
class AddonNotesAddComponent {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)('itemEdit', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.type = 'personal';
    this.text = '';
    this.processing = false;
  }
  /**
   * Send the note or store it offline.
   *
   * @param e Event.
   */
  addNote(e) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      _static_keyboard__WEBPACK_IMPORTED_MODULE_6__.CoreKeyboard.close();
      const loadingModal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_9__.CoreLoadings.show('core.sending', true);
      // Freeze the add note button.
      _this.processing = true;
      try {
        _this.userId = _this.userId || _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteUserId();
        const sent = yield _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__.AddonNotes.addNote(_this.userId, _this.courseId, _this.type, _this.text);
        _static_form__WEBPACK_IMPORTED_MODULE_4__.CoreForms.triggerFormSubmittedEvent(_this.formElement(), sent, _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId());
        _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss({
          type: _this.type,
          sent: true
        }).finally(() => {
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_8__.CoreToasts.show({
            message: sent ? 'addon.notes.eventnotecreated' : 'core.datastoredoffline',
            translateMessage: true,
            duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_8__.ToastDuration.LONG
          });
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error);
        _this.processing = false;
      } finally {
        loadingModal.dismiss();
      }
    })();
  }
  /**
   * Close modal.
   */
  closeModal() {
    _static_form__WEBPACK_IMPORTED_MODULE_4__.CoreForms.triggerFormCancelledEvent(this.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId());
    _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss({
      type: this.type
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonNotesAddComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonNotesAddComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
    type: AddonNotesAddComponent,
    selectors: [["ng-component"]],
    viewQuery: function AddonNotesAddComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      courseId: "courseId",
      userId: "userId",
      type: "type"
    },
    decls: 33,
    vars: 31,
    consts: [["itemEdit", ""], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-xmark", "slot", "icon-only", "aria-hidden", "true"], ["name", "itemEdit", 3, "ngSubmit"], ["name", "publishState", "interface", "popover", 3, "ngModelChange", "ngModel", "label"], ["value", "personal"], ["value", "course"], ["value", "site"], ["lines", "none"], ["rows", "5", "name", "text", "required", "required", 3, "ngModelChange", "ariaLabel", "placeholder", "ngModel"], [1, "ion-padding"], ["expand", "block", "type", "submit", 3, "disabled"]],
    template: function AddonNotesAddComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "ion-buttons", 1)(7, "ion-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function AddonNotesAddComponent_Template_ion_button_click_7_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx.closeModal());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](9, "ion-icon", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](10, "ion-content")(11, "form", 4, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("ngSubmit", function AddonNotesAddComponent_Template_form_ngSubmit_11_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx.addNote($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](13, "ion-item")(14, "ion-select", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](15, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotesAddComponent_Template_ion_select_ngModelChange_14_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayBindingSet"](ctx.type, $event) || (ctx.type = $event);
          return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"]($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](16, "ion-select-option", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](17);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](18, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](19, "ion-select-option", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](20);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](22, "ion-select-option", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](25, "ion-item", 9)(26, "ion-textarea", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](27, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](28, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotesAddComponent_Template_ion_textarea_ngModelChange_26_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayBindingSet"](ctx.text, $event) || (ctx.text = $event);
          return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"]($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](29, "div", 11)(30, "ion-button", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](31);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](32, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](5, 13, "addon.notes.addnewnote"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](8, 15, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayProperty"]("ngModel", ctx.type);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](15, 17, "addon.notes.publishstate"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](18, 19, "addon.notes.personalnotes"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](21, 21, "addon.notes.coursenotes"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](24, 23, "addon.notes.sitenotes"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](27, 25, "addon.notes.note")))("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](28, 27, "addon.notes.note"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayProperty"]("ngModel", ctx.text);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", ctx.processing || ctx.text.length < 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](32, 29, "addon.notes.addnewnote"), " ");
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_13__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.TextValueAccessor, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_15__.CoreFaIconDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_16__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_notes_components_add_add-modal_ts.js.map