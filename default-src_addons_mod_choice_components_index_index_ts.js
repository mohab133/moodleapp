"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_choice_components_index_index_ts"],{

/***/ 14279
/*!*********************************************************!*\
  !*** ./src/addons/mod/choice/components/index/index.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModChoiceIndexComponent: () => (/* binding */ AddonModChoiceIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_choice__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/choice */ 11793);
/* harmony import */ var _services_choice_offline__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../services/choice-offline */ 68511);
/* harmony import */ var _services_choice_sync__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../services/choice-sync */ 7265);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../constants */ 72890);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_chart_chart__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/components/chart/chart */ 47222);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_user_link__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/user-link */ 37557);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;


































const _c0 = (a0, a1) => ({
  option: a0,
  choice: a1
});
const _c1 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.optionid;
const _forTrack1 = ($index, $item) => $item.id;
const _forTrack2 = ($index, $item) => $item.userid;
function AddonModChoiceIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function AddonModChoiceIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](2, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModChoiceIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("action", function AddonModChoiceIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "core-alert-card", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 1, "addon.mod_choice.previewing"));
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "core-alert-card", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 1, ctx_r2.publishInfo));
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_0_For_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", option_r5.text)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.courseId);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 10)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](6, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_0_For_7_Template, 2, 3, "p", null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](5, 1, "addon.mod_choice.yourselection"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx_r2.userResponse);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_1_For_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementContainer"](0);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 10)(1, "ion-checkbox", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayListener"]("ngModelChange", function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_1_For_1_Template_ion_checkbox_ngModelChange_1_listener($event) {
      const option_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r6).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayBindingSet"](option_r7.checked, $event) || (option_r7.checked = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtemplate"](2, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_1_For_1_ng_container_2_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const option_r7 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](5);
    const optionLabelTemplate_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵreference"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayProperty"]("ngModel", option_r7.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("disabled", option_r7.disabled || ctx_r2.showPreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("ngTemplateOutlet", optionLabelTemplate_r8)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction2"](4, _c0, option_r7, ctx_r2.choice));
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](0, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_1_For_1_Template, 3, 7, "ion-item", 10, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx_r2.options);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_2_For_2_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementContainer"](0);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 10)(1, "ion-radio", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtemplate"](2, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_2_For_2_ng_container_2_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const option_r10 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](5);
    const optionLabelTemplate_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵreference"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("value", option_r10.id)("disabled", option_r10.disabled || ctx_r2.showPreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("ngTemplateOutlet", optionLabelTemplate_r8)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction2"](4, _c0, option_r10, ctx_r2.choice));
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-radio-group", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayListener"]("ngModelChange", function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_2_Template_ion_radio_group_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayBindingSet"](ctx_r2.selectedOption.id, $event) || (ctx_r2.selectedOption.id = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](1, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_2_For_2_Template, 3, 7, "ion-item", 10, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.selectedOption.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx_r2.options);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_1_Template, 2, 0)(2, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Conditional_2_Template, 3, 1, "ion-radio-group", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.choice.allowmultiple ? 1 : 2);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](0, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_0_Template, 8, 3, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Conditional_1_Template, 3, 1, "ion-card");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"]((ctx_r2.userResponse == null ? null : ctx_r2.userResponse.length) ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.canEdit || ctx_r2.showPreview ? 1 : -1);
  }
}
function AddonModChoiceIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](0, AddonModChoiceIndexComponent_Conditional_5_Conditional_0_Template, 2, 3, "core-alert-card", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonModChoiceIndexComponent_Conditional_5_Conditional_1_Template, 2, 3, "core-alert-card", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](2, AddonModChoiceIndexComponent_Conditional_5_Conditional_2_Template, 2, 2);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.showPreview ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.publishInfo ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.choice ? 2 : -1);
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "core-group-selector", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayListener"]("selectedChange", function AddonModChoiceIndexComponent_Conditional_6_Conditional_5_Template_core_group_selector_selectedChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r11);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayBindingSet"](ctx_r2.groupId, $event) || (ctx_r2.groupId = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("selectedChange", function AddonModChoiceIndexComponent_Conditional_6_Conditional_5_Template_core_group_selector_selectedChange_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r11);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r2.groupChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("groupInfo", ctx_r2.groupInfo);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtwoWayProperty"]("selected", ctx_r2.groupId);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("courseId", ctx_r2.courseId);
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](4, 1, "addon.mod_choice.resultsnotsynced"));
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const result_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind2"](2, 1, "addon.mod_choice.limita", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction1"](4, _c1, result_r13.maxanswer)), " ");
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Conditional_12_For_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "core-user-avatar", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "ion-label")(3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const user_r14 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("courseId", ctx_r2.courseId)("userId", user_r14.userid);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵattribute"]("aria-label", user_r14.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("user", user_r14)("courseId", ctx_r2.courseId)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](user_r14.fullname);
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](0, AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Conditional_12_For_1_Template, 5, 7, "ion-item", 28, _forTrack2);
  }
  if (rf & 2) {
    const result_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](result_r13.userresponses);
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item-group")(1, "ion-item", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Template_ion_item_click_1_listener() {
      const result_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r12).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r2.toggle(result_r13));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](3, "ion-icon", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](4, "ion-label")(5, "h3", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](6, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](11, AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Conditional_11_Template, 3, 6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](12, AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Conditional_12_Template, 2, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const result_r13 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("button", result_r13.numberofuser > 0)("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 14, result_r13.expanded ? "core.collapse" : "core.expand"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵclassProp"]("expandable-status-icon-expanded", result_r13.expanded);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("name", result_r13.numberofuser > 0 ? "fas-chevron-right" : "");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", result_r13.text)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate3"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](9, 16, "addon.mod_choice.numberofuser"), ": ", result_r13.numberofuser, " (", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind2"](10, 18, "core.percentagenumber", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction1"](21, _c1, result_r13.percentageamountfixed)), ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.choice.limitanswers && ctx_r2.choice.showavailable ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](result_r13.expanded ? 12 : -1);
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-col", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](1, AddonModChoiceIndexComponent_Conditional_6_Conditional_14_For_2_Template, 13, 23, "ion-item-group", null, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx_r2.results);
  }
}
function AddonModChoiceIndexComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](5, AddonModChoiceIndexComponent_Conditional_6_Conditional_5_Template, 1, 3, "core-group-selector", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](6, "core-loading", 18)(7, "ion-grid", 19)(8, "ion-row")(9, "ion-col", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](10, AddonModChoiceIndexComponent_Conditional_6_Conditional_10_Template, 5, 3, "ion-item", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](11, "ion-item")(12, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](13, "core-chart", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](14, AddonModChoiceIndexComponent_Conditional_6_Conditional_14_Template, 3, 0, "ion-col", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](4, 10, "addon.mod_choice.responses"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.groupsSupported && ctx_r2.groupInfo ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("hideUntil", !ctx_r2.showResultsLoading)("fullscreen", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.hasOffline ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("data", ctx_r2.data)("labels", ctx_r2.labels)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.choice.publish && ctx_r2.results ? 14 : -1);
  }
}
function AddonModChoiceIndexComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "core-alert-card", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](1, 1, "addon.mod_choice.noresultsviewable"));
  }
}
function AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r15);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r2.delete());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 1, "addon.mod_choice.removemychoice"), " ");
  }
}
function AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r16);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r2.save());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("disabled", !ctx_r2.canSave());
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 2, "addon.mod_choice.savemychoice"), " ");
  }
}
function AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Conditional_1_Template, 3, 3, "ion-button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](2, AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Conditional_2_Template, 3, 4, "ion-button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.canDelete ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.canEdit ? 2 : -1);
  }
}
function AddonModChoiceIndexComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonModChoiceIndexComponent_Conditional_8_Conditional_1_Template, 3, 2, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](2, "core-course-module-navigation", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r2.options.length && ctx_r2.choice && (ctx_r2.canEdit || ctx_r2.canDelete) ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("courseId", ctx_r2.courseId)("currentModuleId", ctx_r2.module.id);
  }
}
function AddonModChoiceIndexComponent_ng_template_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 1, "addon.mod_choice.full"), " ");
  }
}
function AddonModChoiceIndexComponent_ng_template_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().option;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind2"](2, 2, "addon.mod_choice.responsesa", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction1"](8, _c1, option_r17.countanswers)));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind2"](5, 5, "addon.mod_choice.limita", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpureFunction1"](10, _c1, option_r17.maxanswers)));
  }
}
function AddonModChoiceIndexComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](2, AddonModChoiceIndexComponent_ng_template_9_Conditional_2_Template, 3, 3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](3, AddonModChoiceIndexComponent_ng_template_9_Conditional_3_Template, 6, 12);
  }
  if (rf & 2) {
    const option_r17 = ctx.option;
    const choice_r18 = ctx.choice;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", option_r17.text)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](choice_r18.limitanswers && option_r17.countanswers >= option_r17.maxanswers ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](choice_r18.limitanswers && choice_r18.showavailable ? 3 : -1);
  }
}
/**
 * Component that displays a choice.
 */
class AddonModChoiceIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super(...arguments);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_10__.ADDON_MOD_CHOICE_COMPONENT_LEGACY;
    this.pluginName = _constants__WEBPACK_IMPORTED_MODULE_10__.ADDON_MOD_CHOICE_MODNAME;
    this.options = [];
    this.selectedOption = {
      id: -1
    };
    this.showPreview = false;
    this.showResultsMessage = false;
    this.canEdit = false;
    this.canDelete = false;
    this.canSeeResults = false;
    this.showResultsLoading = true;
    this.data = [];
    this.labels = [];
    this.results = [];
    this.groupsSupported = false;
    this.groupId = 0;
    this.syncEventName = _constants__WEBPACK_IMPORTED_MODULE_10__.ADDON_MOD_CHOICE_AUTO_SYNCED;
    this.hasAnsweredOnline = false;
    this.now = _static_time__WEBPACK_IMPORTED_MODULE_4__.CoreTime.timestamp();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      _this.userId = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteUserId();
      try {
        yield _this.loadContent(false, true);
      } finally {
        _this.showResultsLoading = false;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.invalidateChoiceData(_this2.courseId));
      if (_this2.choice) {
        promises.push(_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.invalidateOptions(_this2.choice.id));
        promises.push(_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.invalidateResults(_this2.choice.id));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  isRefreshSyncNeeded(syncEventData) {
    if (this.choice && syncEventData.choiceId === this.choice.id && syncEventData.userId === this.userId) {
      this.content?.scrollToTop();
      return true;
    }
    return false;
  }
  /**
   * @inheritdoc
   */
  fetchContent(_x) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      _this3.now = _static_time__WEBPACK_IMPORTED_MODULE_4__.CoreTime.timestamp();
      _this3.choice = yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.getChoice(_this3.courseId, _this3.module.id);
      if (sync) {
        // Try to synchronize the choice.
        const updated = yield _this3.syncActivity(showErrors);
        if (updated) {
          // Responses were sent, update the choice.
          _this3.choice = yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.getChoice(_this3.courseId, _this3.module.id);
        }
      }
      _this3.description = _this3.choice.intro;
      _this3.dataRetrieved.emit(_this3.choice);
      // Check if there are responses stored in offline.
      _this3.hasOffline = yield _services_choice_offline__WEBPACK_IMPORTED_MODULE_8__.AddonModChoiceOffline.hasResponse(_this3.choice.id);
      // We need fetchOptions to finish before calling fetchResults because it needs hasAnsweredOnline variable.
      yield _this3.fetchOptions(_this3.choice);
      yield _this3.fetchGroupsAndResults(_this3.choice);
    }).apply(this, arguments);
  }
  /**
   * Convenience function to get choice options.
   *
   * @param choice Choice data.
   */
  fetchOptions(choice) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let options = yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.getOptions(choice.id, {
        cmId: _this4.module.id
      });
      // Check if the user has answered (synced) to allow show results.
      _this4.hasAnsweredOnline = options.some(option => option.checked);
      if (_this4.hasOffline) {
        options = yield _this4.getOfflineResponses(choice, options);
      }
      const isOpen = _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.choiceHasBeenOpened(choice, _this4.now) && !_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.choiceHasBeenClosed(choice, _this4.now);
      _this4.selectedOption = {
        id: -1
      }; // Single choice model.
      const hasAnswered = options.some(option => {
        if (!option.checked) {
          return false;
        }
        if (!choice.allowmultiple) {
          _this4.selectedOption.id = option.id;
        }
        return true;
      });
      _this4.canEdit = isOpen && (!!choice.allowupdate || !hasAnswered);
      _this4.canDelete = isOpen && !!choice.allowupdate && hasAnswered;
      _this4.options = options;
      _this4.setPublishInfo(choice, hasAnswered);
    })();
  }
  /**
   * Set publish info message.
   *
   * @param choice Choice data.
   * @param hasAnswered Whether the user has answered the choice or not.
   */
  setPublishInfo(choice, hasAnswered) {
    const choiceOpen = !_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.choiceHasBeenOpened(choice, this.now) && !_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.choiceHasBeenClosed(choice, this.now);
    if (!choice.allowupdate && hasAnswered || !choiceOpen) {
      this.showPreview = false;
      this.showResultsMessage = true;
      this.publishInfo = '';
      return;
    }
    this.showResultsMessage = false;
    this.showPreview = !!choice.showpreview;
    // Calculate the publish info message.
    switch (choice.showresults) {
      case 0 /* AddonModChoiceShowResults.SHOWRESULTS_NOT */:
        this.publishInfo = 'addon.mod_choice.publishinfonever';
        break;
      case 1 /* AddonModChoiceShowResults.SHOWRESULTS_AFTER_ANSWER */:
        if (choice.publish === _constants__WEBPACK_IMPORTED_MODULE_10__.ADDON_MOD_CHOICE_PUBLISH_ANONYMOUS) {
          this.publishInfo = 'addon.mod_choice.publishinfoanonafter';
        } else {
          this.publishInfo = 'addon.mod_choice.publishinfofullafter';
        }
        break;
      case 2 /* AddonModChoiceShowResults.SHOWRESULTS_AFTER_CLOSE */:
        if (choice.publish === _constants__WEBPACK_IMPORTED_MODULE_10__.ADDON_MOD_CHOICE_PUBLISH_ANONYMOUS) {
          this.publishInfo = 'addon.mod_choice.publishinfoanonclose';
        } else {
          this.publishInfo = 'addon.mod_choice.publishinfofullclose';
        }
        break;
      default:
        // No need to inform the user since it's obvious that the results are being published.
        this.publishInfo = '';
    }
  }
  /**
   * Get offline responses.
   *
   * @param choice Choice.
   * @param options Online options.
   * @returns Promise resolved with the options.
   */
  getOfflineResponses(choice, options) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const response = yield _services_choice_offline__WEBPACK_IMPORTED_MODULE_8__.AddonModChoiceOffline.getResponse(choice.id);
      const optionsMap = {};
      options.forEach(option => {
        optionsMap[option.id] = option;
      });
      // Update options with the offline data.
      if (response.deleting) {
        // Uncheck selected options.
        if (response.responses.length > 0) {
          // Uncheck all options selected in responses.
          response.responses.forEach(selected => {
            if (optionsMap[selected] && optionsMap[selected].checked) {
              optionsMap[selected].checked = false;
              optionsMap[selected].countanswers--;
            }
          });
        } else {
          // On empty responses, uncheck all selected.
          Object.keys(optionsMap).forEach(key => {
            if (optionsMap[key].checked) {
              optionsMap[key].checked = false;
              optionsMap[key].countanswers--;
            }
          });
        }
      } else {
        // Uncheck all options to check again the offlines'.
        Object.keys(optionsMap).forEach(key => {
          if (optionsMap[key].checked) {
            optionsMap[key].checked = false;
            optionsMap[key].countanswers--;
          }
        });
        // Then check selected ones.
        response.responses.forEach(selected => {
          if (optionsMap[selected]) {
            optionsMap[selected].checked = true;
            optionsMap[selected].countanswers++;
          }
        });
      }
      // Convert it again to array.
      return Object.keys(optionsMap).map(key => optionsMap[key]);
    })();
  }
  /**
   * Fetch group info if needed and choice results.
   *
   * @param choice Choice instance.
   */
  fetchGroupsAndResults(choice) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.choiceHasBeenOpened(choice, _this5.now)) {
        // Cannot see results yet.
        _this5.canSeeResults = false;
        return;
      }
      _this5.groupsSupported = yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.areGroupsSupported();
      if (_this5.groupsSupported) {
        _this5.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_16__.CoreGroups.getActivityGroupInfo(_this5.module.id, false);
        _this5.groupId = _services_groups__WEBPACK_IMPORTED_MODULE_16__.CoreGroups.validateGroupId(_this5.groupId, _this5.groupInfo);
      }
      yield _this5.fetchResults(choice);
    })();
  }
  /**
   * Convenience function to get choice results.
   *
   * @param choice Choice.
   */
  fetchResults(choice) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.choiceHasBeenOpened(choice, _this6.now)) {
        // Cannot see results yet.
        _this6.canSeeResults = false;
        return;
      }
      const results = yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.getResults(choice.id, {
        cmId: _this6.module.id,
        groupId: _this6.groupId
      });
      let hasVotes = false;
      _this6.data = [];
      _this6.labels = [];
      _this6.results = results.options.map(result => {
        if (result.numberofuser > 0) {
          hasVotes = true;
        }
        _this6.data.push(result.numberofuser);
        _this6.labels.push(result.text);
        return Object.assign(result, {
          percentageamountfixed: result.percentageamount.toFixed(1)
        });
      });
      const site = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite();
      if (results.userresponse) {
        _this6.userResponse = results.userresponse;
      } else if (_this6.results.length && !_this6.showPreview && !site.isVersionGreaterEqualThan('5.2')) {
        // Workaround of MDL-86932.
        // Show the user choice when the results are not anonymous. It does not cover the anonymous case.
        _this6.userResponse = _this6.results.filter(result => result.id > 0 && result.userresponses.some(response => response.userid === _this6.userId)).map(result => ({
          optionid: result.id,
          text: result.text
        }));
      }
      _this6.canSeeResults = hasVotes || _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.canStudentSeeResults(choice, _this6.hasAnsweredOnline, _this6.now);
    })();
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.choice) {
        return; // Shouldn't happen.
      }
      yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.logView(_this7.choice.id);
      _this7.analyticsLogEvent('mod_choice_view_choice');
    })();
  }
  /**
   * Return true if the user has selected at least one option.
   *
   * @returns Whether the user has responded.
   */
  canSave() {
    if (!this.choice) {
      return false;
    }
    if (this.choice.allowmultiple) {
      return this.options.some(option => option.checked);
    } else {
      return this.selectedOption.id !== -1;
    }
  }
  /**
   * Save options selected.
   */
  save() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this8.choice) {
        return;
      }
      // Only show confirm if choice doesn't allow update.
      if (!_this8.choice.allowupdate) {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.areyousure'));
      }
      const responses = [];
      if (_this8.choice.allowmultiple) {
        _this8.options.forEach(option => {
          if (option.checked) {
            responses.push(option.id);
          }
        });
      } else {
        responses.push(_this8.selectedOption.id);
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_11__.CoreLoadings.show('core.sending', true);
      try {
        const online = yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.submitResponse(_this8.choice.id, _this8.choice.name, _this8.courseId, responses);
        _this8.content?.scrollToTop();
        if (online) {
          _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.ACTIVITY_DATA_SENT, {
            module: _this8.moduleName
          });
          // Check completion since it could be configured to complete once the user answers the choice.
          _this8.checkCompletion();
        }
        _this8.analyticsLogEvent('mod_choice_view_choice', {
          data: {
            notify: 'choicesaved'
          }
        });
        yield _this8.dataUpdated(online);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('addon.mod_choice.cannotsubmit')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Delete options selected.
   */
  delete() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this9.choice) {
        return;
      }
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.areyousure'));
      } catch {
        // User cancelled.
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_11__.CoreLoadings.show('core.sending', true);
      try {
        yield _services_choice__WEBPACK_IMPORTED_MODULE_7__.AddonModChoice.deleteResponses(_this9.choice.id, _this9.choice.name, _this9.courseId);
        _this9.content?.scrollToTop();
        _this9.analyticsLogEvent('mod_choice_view_choice', {
          data: {
            action: 'delchoice'
          }
        });
        // Refresh the data. Don't call dataUpdated because deleting an answer doesn't mark the choice as outdated.
        yield _this9.refreshContent(false);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('addon.mod_choice.cannotsubmit')
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Function to call when some data has changed. It will refresh/prefetch data.
   *
   * @param online Whether the data was sent to server or stored in offline.
   */
  dataUpdated(online) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!online || !_this0.isPrefetched()) {
        // Not downloaded, just refresh the data.
        yield _this0.refreshContent(false);
        return;
      }
      try {
        // The choice is downloaded, update the data.
        yield _services_choice_sync__WEBPACK_IMPORTED_MODULE_9__.AddonModChoiceSync.prefetchModuleAfterUpdate(_this0.module, _this0.courseId);
        // Update the view.
        _this0.showLoadingAndFetch(false, false);
      } catch {
        // Prefetch failed, refresh the data.
        yield _this0.refreshContent(false);
        return;
      }
    })();
  }
  /**
   * Toggle list of users in a result visible.
   *
   * @param result Result to expand.
   */
  toggle(result) {
    result.expanded = !result.expanded;
  }
  /**
   * @inheritdoc
   */
  sync() {
    if (!this.choice) {
      throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Cannot sync without a choice.');
    }
    return _services_choice_sync__WEBPACK_IMPORTED_MODULE_9__.AddonModChoiceSync.syncChoice(this.choice.id, this.userId);
  }
  /**
   * Group changed, reload some data.
   */
  groupChanged() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.choice) {
        return;
      }
      _this1.showResultsLoading = true;
      try {
        yield _this1.fetchResults(_this1.choice);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
      } finally {
        _this1.showResultsLoading = false;
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModChoiceIndexComponent_BaseFactory;
    return function AddonModChoiceIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModChoiceIndexComponent_BaseFactory || (ɵAddonModChoiceIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetInheritedFactory"](AddonModChoiceIndexComponent)))(__ngFactoryType__ || AddonModChoiceIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵdefineComponent"]({
    type: AddonModChoiceIndexComponent,
    selectors: [["addon-mod-choice-index"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵInheritDefinitionFeature"]],
    decls: 11,
    vars: 12,
    consts: [["optionLabelTemplate", ""], ["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], ["type", "info", 3, "message"], ["collapsible-footer", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [1, "ion-text-wrap"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], [3, "ngModel"], [3, "ngModelChange", "ngModel", "disabled"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [3, "ngModelChange", "ngModel"], [3, "value", "disabled"], [3, "groupInfo", "selected", "courseId"], [3, "hideUntil", "fullscreen"], [1, "ion-no-padding", "addon-mod-choice-chart-results"], ["size", "12", "size-lg", "6"], [1, "ion-text-wrap", "core-warning-item"], ["type", "pie", "height", "300", "contextLevel", "module", 3, "data", "labels", "contextInstanceId", "courseId"], [3, "selectedChange", "groupInfo", "selected", "courseId"], ["slot", "start", "name", "fas-triangle-exclamation", "color", "warning", "aria-hidden", "true"], [1, "divider", "ion-text-wrap", 3, "click", "button", "detail"], ["flip-rtl", "", "slot", "start", "aria-hidden", "true", 1, "expandable-status-icon", 3, "name"], [1, "item-heading"], ["core-user-link", "", 1, "ion-text-wrap", 3, "courseId", "userId"], ["slot", "start", 3, "user", "courseId", "linkProfile"], [1, "list-item-limited-width", "adaptable-buttons-row"], [3, "courseId", "currentModuleId"], ["expand", "block", "fill", "outline", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "disabled"], ["expand", "block", "fill", "outline", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click", "disabled"]],
    template: function AddonModChoiceIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "core-navbar-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonModChoiceIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 2)(2, AddonModChoiceIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](3, "core-loading", 3)(4, "core-course-module-info", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("completionChanged", function AddonModChoiceIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx.onCompletionChange());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](5, AddonModChoiceIndexComponent_Conditional_5_Template, 3, 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](6, AddonModChoiceIndexComponent_Conditional_6_Template, 15, 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](7, AddonModChoiceIndexComponent_Conditional_7_Template, 2, 3, "core-alert-card", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](8, AddonModChoiceIndexComponent_Conditional_8_Template, 3, 3, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtemplate"](9, AddonModChoiceIndexComponent_ng_template_9_Template, 4, 5, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("module", ctx.module)("description", ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.options.length || (ctx.userResponse == null ? null : ctx.userResponse.length) ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.canSeeResults && ctx.choice ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](!ctx.canSeeResults && ctx.showResultsMessage ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](!ctx.showLoading ? 8 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgTemplateOutlet, _angular_forms__WEBPACK_IMPORTED_MODULE_20__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_20__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonItemGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.SelectValueAccessor, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_22__.CoreAlertCardComponent, _core_components_chart_chart__WEBPACK_IMPORTED_MODULE_23__.CoreChartComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_24__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_25__.CoreContextMenuItemComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_26__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_27__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_28__.CoreNavBarButtonsComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_29__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_30__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_31__.CoreFormatTextDirective, _core_directives_user_link__WEBPACK_IMPORTED_MODULE_32__.CoreUserLinkDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_33__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_34__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_15__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_14__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_35__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .addon-mod-choice-chart-results[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2Nob2ljZS9jb21wb25lbnRzL2luZGV4L2luZGV4LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSxXQUFBO0FBQVIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgLmFkZG9uLW1vZC1jaG9pY2UtY2hhcnQtcmVzdWx0cyB7XG4gICAgICAgIHdpZHRoOiAxMDAlO1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 69006
/*!*********************************************************************!*\
  !*** ./src/core/features/course/classes/main-activity-component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleMainActivityComponent: () => (/* binding */ CoreCourseModuleMainActivityComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _main_resource_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./main-resource-component */ 23063);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_course__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/course */ 44682);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/course-module-helper */ 95384);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);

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
 * Template class to easily create CoreCourseModuleMainComponent of activities.
 */
class CoreCourseModuleMainActivityComponent extends _main_resource_component__WEBPACK_IMPORTED_MODULE_3__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.moduleName = ''; // Translated module name. Calculated from pluginName.
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonContent);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _superprop_getNgOnInit().call(_this);
      _this.hasOffline = false;
      _this.moduleName = _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.translateModuleName(_this.pluginName || _this.moduleName || '');
      if (_this.syncEventName) {
        // Refresh data if this discussion is synchronized automatically.
        _this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_this.syncEventName, data => {
          _this.autoSyncEventReceived(data);
        }, _this.siteId);
      }
    })();
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data received on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isRefreshSyncNeeded(syncEventData) {
    return false;
  }
  /**
   * An autosync event has been received, check if refresh is needed and update the view.
   *
   * @param syncEventData Data receiven on sync observer.
   */
  autoSyncEventReceived(syncEventData) {
    if (this.isRefreshSyncNeeded(syncEventData)) {
      // Refresh the data.
      this.showLoadingAndRefresh(false);
    }
  }
  /**
   * Perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  refreshContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (!_this2.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(Promise.all([_this2.invalidateContent(), _this2.showCompletion ? _services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.invalidateModule(_this2.module.id) : undefined]));
      yield _this2.loadContent(true, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the load content function.
   *
   * @param sync If the fetch needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndFetch() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      _this3.showLoading = true;
      _this3.content?.scrollToTop();
      yield _this3.loadContent(false, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndRefresh(sync = false, showErrors = false) {
    this.showLoading = true;
    this.content?.scrollToTop();
    return this.refreshContent(sync, showErrors);
  }
  /**
   * Download the component contents.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  fetchContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false, sync = false, showErrors = false) {
      return;
    }).apply(this, arguments);
  }
  /**
   * Loads the component contents and shows the corresponding error.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  loadContent(_x) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      if (!_this4.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      try {
        if (refresh && _this4.showCompletion) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_this4.fetchModule());
        }
        yield _this4.fetchContent(refresh, sync, showErrors);
        _this4.finishSuccessfulFetch();
      } catch (error) {
        if (!refresh && !_services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite()?.isOfflineDisabled() && _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.isNotFoundError(error)) {
          // Module not found, retry without using cache.
          return yield _this4.refreshContent(sync);
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant(_this4.fetchContentDefaultError)
        });
      } finally {
        _this4.showLoading = false;
      }
    }).apply(this, arguments);
  }
  /**
   * Performs the sync of the activity.
   *
   * @returns Promise resolved when done.
   */
  sync() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return {
        updated: false,
        warnings: []
      };
    })();
  }
  /**
   * Checks if sync has updated data on the server.
   *
   * @param result Data returned on the sync function.
   * @returns If data has been updated or not.
   */
  hasSyncSucceed(result) {
    return result.updated;
  }
  /**
   * Tries to synchronize the activity.
   *
   * @param showErrors If show errors to the user of hide them.
   * @returns Promise resolved with true if sync hast updated data to the server, false otherwise.
   */
  syncActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showErrors = false) {
      try {
        const result = yield _this5.sync();
        if (result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        return _this5.hasSyncSucceed(result);
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorsync')
          });
        }
        return false;
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.syncObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreCourseModuleMainActivityComponent_BaseFactory;
    return function CoreCourseModuleMainActivityComponent_Factory(__ngFactoryType__) {
      return (ɵCoreCourseModuleMainActivityComponent_BaseFactory || (ɵCoreCourseModuleMainActivityComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](CoreCourseModuleMainActivityComponent)))(__ngFactoryType__ || CoreCourseModuleMainActivityComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: CoreCourseModuleMainActivityComponent,
    selectors: [["ng-component"]],
    inputs: {
      group: "group"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵInheritDefinitionFeature"]],
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleMainActivityComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_choice_components_index_index_ts.js.map