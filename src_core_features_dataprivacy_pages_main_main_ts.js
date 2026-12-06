"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_dataprivacy_pages_main_main_ts"],{

/***/ 22081
/*!**********************************************************!*\
  !*** ./src/core/features/dataprivacy/pages/main/main.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreDataPrivacyMainPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/dataprivacy/services/dataprivacy */ 8398);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../directives/link */ 23007);
/* harmony import */ var _directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../directives/collapsible-footer */ 66731);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_format_date__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../pipes/format-date */ 59528);

var _staticBlock;






















const _c0 = a0 => ({
  request: a0
});
function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
  }
}
function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
  }
}
function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const request_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 2, "core.dataprivacy.requestby"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](request_r2.requestedbyuser.fullname);
  }
}
function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_20_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_20_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const request_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r3.cancelRequest(request_r2.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.cancelrequest"), " ");
  }
}
function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_20_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const request_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("href", request_r2.downloadlink)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 3, "core.dataprivacy.download"), " ");
  }
}
function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 19)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](2, CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_20_Conditional_2_Template, 3, 3, "ion-button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](3, CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_20_Conditional_3_Template, 3, 5, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const request_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](request_r2.canCancel ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](request_r2.downloadlink ? 3 : -1);
  }
}
function CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 7)(2, "ion-label")(3, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, CoreDataPrivacyMainPage_Conditional_19_ion_card_1_ng_container_4_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "ion-row", 15)(6, "ion-col", 16)(7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "ion-col", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, CoreDataPrivacyMainPage_Conditional_19_ion_card_1_ng_container_11_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](12, CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_12_Template, 7, 4, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "ion-item", 18)(14, "ion-label")(15, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](19, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](20, CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Conditional_20_Template, 4, 2, "ion-item", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const request_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    const statusBadge_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](24);
    const type_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", type_r6)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](14, _c0, request_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](9, 10, request_r2.timecreated * 1000));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", statusBadge_r5)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](16, _c0, request_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](request_r2.requestedbyuser ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("lines", request_r2.canCancel || request_r2.downloadlink ? "full" : "none");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](17, 12, "core.dataprivacy.message"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("text", request_r2.messagehtml);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](request_r2.canCancel || request_r2.downloadlink ? 20 : -1);
  }
}
function CoreDataPrivacyMainPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, CoreDataPrivacyMainPage_Conditional_19_ion_card_1_Template, 21, 18, "ion-card", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r3.requests);
  }
}
function CoreDataPrivacyMainPage_Conditional_20_tr_22_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
  }
}
function CoreDataPrivacyMainPage_Conditional_20_tr_22_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
  }
}
function CoreDataPrivacyMainPage_Conditional_20_tr_22_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-button", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function CoreDataPrivacyMainPage_Conditional_20_tr_22_Conditional_17_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r7);
      const request_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r3.cancelRequest(request_r8.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.cancelrequest"), " ");
  }
}
function CoreDataPrivacyMainPage_Conditional_20_tr_22_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const request_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("href", request_r8.downloadlink)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 3, "core.dataprivacy.download"), " ");
  }
}
function CoreDataPrivacyMainPage_Conditional_20_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "tr")(1, "td")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, CoreDataPrivacyMainPage_Conditional_20_tr_22_ng_container_3_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "td")(5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "td")(9, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](12, CoreDataPrivacyMainPage_Conditional_20_tr_22_ng_container_12_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "td")(14, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](15, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](17, CoreDataPrivacyMainPage_Conditional_20_tr_22_Conditional_17_Template, 3, 3, "ion-button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](18, CoreDataPrivacyMainPage_Conditional_20_tr_22_Conditional_18_Template, 3, 5, "ion-button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const request_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    const statusBadge_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](24);
    const type_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", type_r6)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](11, _c0, request_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 9, request_r8.timecreated * 1000));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](request_r8.requestedbyuser.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", statusBadge_r5)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction1"](13, _c0, request_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("text", request_r8.messagehtml);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](request_r8.canCancel ? 17 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](request_r8.downloadlink ? 18 : -1);
  }
}
function CoreDataPrivacyMainPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "table", 9)(1, "thead")(2, "tr")(3, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "th", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "th", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "th", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](20, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "tbody", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](22, CoreDataPrivacyMainPage_Conditional_20_tr_22_Template, 19, 15, "tr", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](5, 7, "core.dataprivacy.requesttype"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](8, 9, "core.dataprivacy.daterequested"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](11, 11, "core.dataprivacy.requestby"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](14, 13, "core.dataprivacy.requeststatus"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](17, 15, "core.dataprivacy.message"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](20, 17, "core.dataprivacy.requestactions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r3.requests);
  }
}
function CoreDataPrivacyMainPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "core-empty-box", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 1, "core.dataprivacy.nopersonaldatarequests"));
  }
}
function CoreDataPrivacyMainPage_Conditional_22_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function CoreDataPrivacyMainPage_Conditional_22_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r9);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r3.contactDPO());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-hidden", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 2, "core.dataprivacy.contactdataprotectionofficer"), " ");
  }
}
function CoreDataPrivacyMainPage_Conditional_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function CoreDataPrivacyMainPage_Conditional_22_Conditional_3_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r10);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r3.newRequest());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "ion-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-hidden", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 2, "core.dataprivacy.newrequest"), " ");
  }
}
function CoreDataPrivacyMainPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 11)(1, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](2, CoreDataPrivacyMainPage_Conditional_22_Conditional_2_Template, 4, 4, "ion-button", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](3, CoreDataPrivacyMainPage_Conditional_22_Conditional_3_Template, 4, 4, "ion-button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"]((ctx_r3.accessInfo == null ? null : ctx_r3.accessInfo.cancontactdpo) ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"]((ctx_r3.accessInfo == null ? null : ctx_r3.accessInfo.cancreatedatadownloadrequest) || (ctx_r3.accessInfo == null ? null : ctx_r3.accessInfo.cancreatedatadeletionrequest) ? 3 : -1);
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statuspending"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statuspreprocessing"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statusawaitingapproval"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statusapproved"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statusprocessing"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statuscomplete"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statuscancelled"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statusrejected"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statusready"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statusexpired"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.dataprivacy.statusdeleted"));
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-badge", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const request_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().request;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](request_r11.statuslabel);
  }
}
function CoreDataPrivacyMainPage_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](0, CoreDataPrivacyMainPage_ng_template_23_Case_0_Template, 3, 3, "ion-badge", 35)(1, CoreDataPrivacyMainPage_ng_template_23_Case_1_Template, 3, 3, "ion-badge", 35)(2, CoreDataPrivacyMainPage_ng_template_23_Case_2_Template, 3, 3, "ion-badge", 35)(3, CoreDataPrivacyMainPage_ng_template_23_Case_3_Template, 3, 3, "ion-badge", 35)(4, CoreDataPrivacyMainPage_ng_template_23_Case_4_Template, 3, 3, "ion-badge", 35)(5, CoreDataPrivacyMainPage_ng_template_23_Case_5_Template, 3, 3, "ion-badge", 36)(6, CoreDataPrivacyMainPage_ng_template_23_Case_6_Template, 3, 3, "ion-badge", 37)(7, CoreDataPrivacyMainPage_ng_template_23_Case_7_Template, 3, 3, "ion-badge", 38)(8, CoreDataPrivacyMainPage_ng_template_23_Case_8_Template, 3, 3, "ion-badge", 36)(9, CoreDataPrivacyMainPage_ng_template_23_Case_9_Template, 3, 3, "ion-badge", 39)(10, CoreDataPrivacyMainPage_ng_template_23_Case_10_Template, 3, 3, "ion-badge", 36)(11, CoreDataPrivacyMainPage_ng_template_23_Case_11_Template, 2, 1, "ion-badge", 7);
  }
  if (rf & 2) {
    let tmp_4_0;
    const request_r11 = ctx.request;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"]((tmp_4_0 = request_r11.status) === 0 ? 0 : tmp_4_0 === 1 ? 1 : tmp_4_0 === 2 ? 2 : tmp_4_0 === 3 ? 3 : tmp_4_0 === 4 ? 4 : tmp_4_0 === 5 ? 5 : tmp_4_0 === 6 ? 6 : tmp_4_0 === 7 ? 7 : tmp_4_0 === 8 ? 8 : tmp_4_0 === 9 ? 9 : tmp_4_0 === 10 ? 10 : 11);
  }
}
function CoreDataPrivacyMainPage_ng_template_25_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 1, "core.dataprivacy.requesttypeexport"), " ");
  }
}
function CoreDataPrivacyMainPage_ng_template_25_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 1, "core.dataprivacy.requesttypedelete"), " ");
  }
}
function CoreDataPrivacyMainPage_ng_template_25_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 1, "core.dataprivacy.requesttypeothers"), " ");
  }
}
function CoreDataPrivacyMainPage_ng_template_25_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const request_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().request;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", request_r12.typename, " ");
  }
}
function CoreDataPrivacyMainPage_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](0, CoreDataPrivacyMainPage_ng_template_25_Case_0_Template, 2, 3)(1, CoreDataPrivacyMainPage_ng_template_25_Case_1_Template, 2, 3)(2, CoreDataPrivacyMainPage_ng_template_25_Case_2_Template, 2, 3)(3, CoreDataPrivacyMainPage_ng_template_25_Case_3_Template, 1, 1);
  }
  if (rf & 2) {
    let tmp_4_0;
    const request_r12 = ctx.request;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"]((tmp_4_0 = request_r12.type) === 1 ? 0 : tmp_4_0 === 2 ? 1 : tmp_4_0 === 3 ? 2 : 3);
  }
}
/**
 * Page to display the main data privacy page.
 */
class CoreDataPrivacyMainPage {
  constructor() {
    this.requests = [];
    this.loaded = false;
    this.isTablet = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.isTablet = _services_screen__WEBPACK_IMPORTED_MODULE_5__.CoreScreen.isTablet;
      _this.layoutSubscription = _services_screen__WEBPACK_IMPORTED_MODULE_5__.CoreScreen.layoutObservable.subscribe(() => {
        _this.isTablet = _services_screen__WEBPACK_IMPORTED_MODULE_5__.CoreScreen.isTablet;
      });
      yield _this.fetchContent();
      const createType = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('createType');
      switch (createType) {
        case _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacyDataRequestType.DATAREQUEST_TYPE_EXPORT:
          if (_this.accessInfo?.cancreatedatadownloadrequest) {
            _this.newRequest(createType);
          }
          break;
        case _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacyDataRequestType.DATAREQUEST_TYPE_DELETE:
          if (_this.accessInfo?.cancreatedatadeletionrequest) {
            _this.newRequest(createType);
          }
          break;
        case _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacyDataRequestType.DATAREQUEST_TYPE_OTHERS:
          if (_this.accessInfo?.cancontactdpo) {
            _this.contactDPO();
          }
          break;
      }
    })();
  }
  /**
   * Fetch page content.
   */
  fetchContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.accessInfo = yield _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacy.getAccessInformation();
        _this2.requests = yield _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacy.getDataRequests();
        _this2.requests.forEach(request => {
          request.canCancel = _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacy.canCancelRequest(request);
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: 'Error fetching data privacy information'
        });
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  /**
   * Refresh the page content.
   *
   * @param refresher Refresher.
   */
  refreshContent(refresher) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacy.invalidateAll());
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_this3.fetchContent());
      refresher?.complete();
    })();
  }
  /**
   * Open the contact DPO modal.
   */
  contactDPO() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreDataPrivacyContactDPOComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_dataprivacy_components_contactdpo_contactdpo_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/dataprivacy/components/contactdpo/contactdpo */ 25117));
      // Create and show the modal.
      const succeed = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_3__.CoreModals.openModal({
        component: CoreDataPrivacyContactDPOComponent
      });
      if (succeed) {
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_2__.CoreLoadings.show();
        try {
          yield _this4.refreshContent();
        } finally {
          modal.dismiss();
        }
      }
    })();
  }
  /**
   * Open the new request modal.
   *
   * @param createType Type of request to create.
   */
  newRequest(createType) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreDataPrivacyNewRequestComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_dataprivacy_components_newrequest_newrequest_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/dataprivacy/components/newrequest/newrequest */ 35433));
      // Create and show the modal.
      const succeed = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_3__.CoreModals.openModal({
        component: CoreDataPrivacyNewRequestComponent,
        componentProps: {
          accessInfo: _this5.accessInfo,
          createType
        }
      });
      if (succeed) {
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_2__.CoreLoadings.show();
        try {
          yield _this5.refreshContent();
        } finally {
          modal.dismiss();
        }
      }
    })();
  }
  /**
   * Cancel a request.
   *
   * @param requestId Request ID.
   */
  cancelRequest(requestId) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.dataprivacy.cancelrequestconfirmation'), {
          header: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.dataprivacy.cancelrequest'),
          okText: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.dataprivacy.cancelrequest')
        });
      } catch {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_2__.CoreLoadings.show();
      try {
        yield _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_1__.CoreDataPrivacy.cancelDataRequest(requestId);
        yield _this6.refreshContent();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: 'Error cancelling data privacy request'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreDataPrivacyMainPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreDataPrivacyMainPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: CoreDataPrivacyMainPage,
    selectors: [["page-core-data-privacy-main"]],
    decls: 27,
    vars: 19,
    consts: [["statusBadge", ""], ["type", ""], ["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-text-wrap"], [1, "big"], [1, "core-table"], ["icon", "fas-bell-concierge", 3, "message"], ["collapsible-footer", "", "slot", "fixed"], [4, "ngFor", "ngForOf"], [1, "item-heading"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "ion-justify-content-between", "ion-no-padding"], [1, "ion-no-padding"], [1, "core-flex-no-grow", "ion-text-end", "ion-no-padding"], [1, "ion-text-wrap", 3, "lines"], [1, "ion-text-wrap", "ion-text-end"], ["fill", "outline", "expand", "block"], ["fill", "outline", "expand", "block", "core-link", "", 3, "href", "showBrowserWarning"], ["fill", "outline", "expand", "block", 3, "click"], [1, "shrink"], [1, "auto-striped"], ["fill", "outline", "size", "small"], ["fill", "outline", "size", "small", "core-link", "", 3, "href", "showBrowserWarning"], ["fill", "outline", "size", "small", 3, "click"], [1, "list-item-limited-width", "adaptable-buttons-row"], ["expand", "block", "fill", "outline", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", "fill", "outline", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["slot", "start", "name", "fas-envelope"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["slot", "start", "name", "fas-pen-to-square"], ["color", "info"], ["color", "success"], ["color", "warning"], ["color", "danger"], ["color", "secondary"]],
    template: function CoreDataPrivacyMainPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ionRefresh", function CoreDataPrivacyMainPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx.refreshContent($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](11, "ion-refresher-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "core-loading", 6)(14, "ion-item-divider", 7)(15, "ion-label")(16, "h2", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](18, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](19, CoreDataPrivacyMainPage_Conditional_19_Template, 2, 1, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](20, CoreDataPrivacyMainPage_Conditional_20_Template, 23, 19, "table", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](21, CoreDataPrivacyMainPage_Conditional_21_Template, 2, 3, "core-empty-box", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](22, CoreDataPrivacyMainPage_Conditional_22_Template, 4, 2, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](23, CoreDataPrivacyMainPage_ng_template_23_Template, 12, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"])(25, CoreDataPrivacyMainPage_ng_template_25_Template, 4, 1, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 11, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](8, 13, "core.dataprivacy.pluginname"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](12, 15, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](18, 17, "core.dataprivacy.datarequests"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.requests.length && !ctx.isTablet ? 19 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.requests.length && ctx.isTablet ? 20 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx.requests.length ? 21 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.loaded ? 22 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_9__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgTemplateOutlet, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_14__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_15__.CoreLoadingComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_16__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_17__.CoreFormatTextDirective, _directives_link__WEBPACK_IMPORTED_MODULE_18__.CoreLinkDirective, _directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_19__.CoreCollapsibleFooterDirective, _directives_content__WEBPACK_IMPORTED_MODULE_20__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_21__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslatePipe, _pipes_format_date__WEBPACK_IMPORTED_MODULE_23__.CoreFormatDatePipe],
    styles: ["table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  width: 20%;\n}\ntable[_ngcontent-%COMP%]   th.shrink[_ngcontent-%COMP%] {\n  width: 1%;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2RhdGFwcml2YWN5L3BhZ2VzL21haW4vbWFpbi5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVJO0VBQ0ksVUFBQTtBQURSO0FBSUk7RUFDSSxTQUFBO0FBRlIiLCJzb3VyY2VzQ29udGVudCI6WyJcbnRhYmxlIHtcbiAgICB0aCB7XG4gICAgICAgIHdpZHRoOiAyMCU7XG4gICAgfVxuXG4gICAgdGguc2hyaW5rIHtcbiAgICAgICAgd2lkdGg6IDElO1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_dataprivacy_pages_main_main_ts.js.map