"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_notes_pages_list_list_ts"],{

/***/ 87616
/*!*********************************************!*\
  !*** ./src/addons/notes/pages/list/list.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonNotesListPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/notes/services/notes */ 90378);
/* harmony import */ var _addons_notes_services_notes_offline__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/notes/services/notes-offline */ 8044);
/* harmony import */ var _addons_notes_services_notes_sync__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/notes/services/notes-sync */ 43496);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _addons_notes_services_constants__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @addons/notes/services/constants */ 22542);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../core/components/combobox/combobox */ 7570);
/* harmony import */ var _core_directives_fab__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../core/directives/fab */ 19858);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../core/pipes/date-day-or-time */ 2423);

var _staticBlock;






































const _c0 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.id;
function AddonNotesListPage_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](1, "core-user-avatar", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](2, "ion-label")(3, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("user", ctx_r0.user)("courseId", ctx_r0.courseId)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](ctx_r0.user.fullname);
  }
}
function AddonNotesListPage_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](0, "core-alert-card", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](2, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](3, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind2"](3, 5, "core.thereisdatatosync", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpureFunction1"](8, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](2, 3, _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](1, 1, "addon.notes.notes")))));
  }
}
function AddonNotesListPage_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](0, "core-empty-box", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](1, 1, "addon.notes.nonotes"));
  }
}
function AddonNotesListPage_Conditional_37_For_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](0, "core-user-avatar", 20);
  }
  if (rf & 2) {
    const note_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("user", note_r2)("courseId", ctx_r0.courseId);
  }
}
function AddonNotesListPage_Conditional_37_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const note_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](note_r2.userfullname);
  }
}
function AddonNotesListPage_Conditional_37_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "p", 2)(1, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](3, "coreDateDayOrTime");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const note_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](3, 1, note_r2.lastmodified));
  }
}
function AddonNotesListPage_Conditional_37_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](1, "ion-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](2, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](4, 1, "core.notsent"), " ");
  }
}
function AddonNotesListPage_Conditional_37_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](1, "ion-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](2, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](5, "ion-button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonNotesListPage_Conditional_37_For_1_Conditional_7_Template_ion_button_click_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r3);
      const note_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r0.undoDeleteNote($event, note_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](7, "ion-icon", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](4, 2, "core.deletedoffline"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](6, 4, "core.restore"));
  }
}
function AddonNotesListPage_Conditional_37_For_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵanimateLeave"]("slide-out-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵanimateEnter"]("slide-in-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonNotesListPage_Conditional_37_For_1_Conditional_8_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r4);
      const note_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r0.deleteNote($event, note_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](2, "ion-icon", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](1, 1, "core.delete"));
  }
}
function AddonNotesListPage_Conditional_37_For_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](2, AddonNotesListPage_Conditional_37_For_1_Conditional_2_Template, 1, 2, "core-user-avatar", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](4, AddonNotesListPage_Conditional_37_For_1_Conditional_4_Template, 2, 1, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](5, AddonNotesListPage_Conditional_37_For_1_Conditional_5_Template, 4, 3, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](6, AddonNotesListPage_Conditional_37_For_1_Conditional_6_Template, 5, 3, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](7, AddonNotesListPage_Conditional_37_For_1_Conditional_7_Template, 8, 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](8, AddonNotesListPage_Conditional_37_For_1_Conditional_8_Template, 3, 3, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](9, "ion-item", 10)(10, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](11, "core-format-text", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const note_r2 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](!ctx_r0.userId ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](!ctx_r0.userId ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](!note_r2.deleted && !note_r2.offline ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](note_r2.offline ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](note_r2.deleted ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx_r0.showDelete && !note_r2.deleted && (ctx_r0.type !== "personal" || note_r2.usermodified === ctx_r0.currentUserId) ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("text", note_r2.content)("filter", false)("sanitize", note_r2.offline);
  }
}
function AddonNotesListPage_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeaterCreate"](0, AddonNotesListPage_Conditional_37_For_1_Template, 12, 9, "ion-card", null, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeater"](ctx_r0.notes);
  }
}
function AddonNotesListPage_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-fab", 17)(1, "ion-fab-button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonNotesListPage_Conditional_38_Template_ion_fab_button_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r0.addNote($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](3, "ion-icon", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](4, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](2, 2, "addon.notes.addnewnote"));
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](6, 4, "addon.notes.addnewnote"));
  }
}
/**
 * Page that displays a list of notes.
 */
class AddonNotesListPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_4__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent);
    this.type = 'course';
    this.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
    this.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
    this.notes = [];
    this.hasOffline = false;
    this.notesLoaded = false;
    this.showDelete = false;
    this.canDeleteNotes = false;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_15__.CoreTime.once(() => this.performLogView());
    try {
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.userId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRouteNumberParam('userId');
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.back();
      return;
    }
    // Refresh data if notes are synchronized automatically.
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_14__.CoreEvents.on(_addons_notes_services_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_NOTES_AUTO_SYNCED, data => {
      if (data.courseId == this.courseId) {
        // Show the sync warnings.
        this.showSyncWarnings(data.warnings);
        // Refresh the data.
        this.notesLoaded = false;
        this.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
        this.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
        this.content().scrollToTop();
        this.fetchNotes(false);
      }
    }, _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId());
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteUserId();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.fetchNotes(true);
    })();
  }
  /**
   * Fetch notes.
   *
   * @param sync When to resync notes.
   * @param showSyncErrors When to display sync errors or not.
   * @returns Promise with the notes.
   */
  fetchNotes() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showSyncErrors = false) {
      if (sync) {
        yield _this2.syncNotes(showSyncErrors);
      }
      try {
        const allNotes = yield _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__.AddonNotes.getNotes(_this2.courseId, _this2.userId);
        const notesList = allNotes[`${_this2.type}notes`] || [];
        notesList.forEach(note => {
          note.content = _static_text__WEBPACK_IMPORTED_MODULE_10__.CoreText.decodeHTML(note.content);
        });
        yield _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__.AddonNotes.setOfflineDeletedNotes(notesList, _this2.courseId);
        _this2.hasOffline = notesList.some(note => note.offline || note.deleted);
        if (_this2.userId) {
          _this2.notes = notesList;
          // Get the user profile to retrieve the user image.
          _this2.user = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_5__.CoreUser.getProfile(_this2.userId, _this2.courseId, true);
        } else {
          _this2.notes = yield _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__.AddonNotes.getNotesUserData(notesList);
        }
        _this2.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
      } finally {
        let canDelete = _this2.notes && _this2.notes.length > 0;
        if (canDelete && _this2.type === 'personal') {
          canDelete = !!_this2.notes.find(note => note.usermodified === _this2.currentUserId);
        }
        _this2.canDeleteNotes = canDelete;
        _this2.notesLoaded = true;
        _this2.refreshIcon = "fas-rotate-right" /* CoreRefreshIcon.REFRESH */;
        _this2.syncIcon = "fas-rotate" /* CoreSyncIcon.SYNC */;
      }
    }).apply(this, arguments);
  }
  /**
   * Refresh notes on PTR.
   *
   * @param showSyncErrors Whether to display sync errors or not.
   * @param refresher Refresher instance.
   */
  refreshNotes(showSyncErrors, refresher) {
    this.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
    this.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
    _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__.AddonNotes.invalidateNotes(this.courseId, this.userId).finally(() => {
      this.fetchNotes(true, showSyncErrors).finally(() => {
        if (refresher) {
          refresher?.complete();
        }
      });
    });
  }
  /**
   * Function called when the type has changed.
   */
  typeChanged() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.notesLoaded = false;
      _this3.refreshIcon = "spinner" /* CoreRefreshIcon.LOADING */;
      _this3.syncIcon = "spinner" /* CoreSyncIcon.LOADING */;
      yield _this3.fetchNotes(true);
    })();
  }
  /**
   * Add a new Note to user and course.
   *
   * @param e Event.
   */
  addNote(e) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      _this4.logViewAdd();
      const {
        AddonNotesAddComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_notes_components_add_add-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! @addons/notes/components/add/add-modal */ 94956));
      const modalData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_17__.CoreModals.openModal({
        component: AddonNotesAddComponent,
        componentProps: {
          userId: _this4.userId,
          courseId: _this4.courseId,
          type: _this4.type
        }
      });
      if (modalData !== undefined) {
        if (modalData.sent && modalData.type) {
          if (modalData.type != _this4.type) {
            _this4.type = modalData.type;
            _this4.notesLoaded = false;
          }
          _this4.refreshNotes(false);
        } else if (modalData.type && modalData.type != _this4.type) {
          _this4.type = modalData.type;
          _this4.typeChanged();
        }
      }
    })();
  }
  /**
   * Delete a note.
   *
   * @param e Click event.
   * @param note Note to delete.
   */
  deleteNote(e, note) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      try {
        _this5.logViewDelete(note);
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.notes.deleteconfirm'));
        try {
          yield _addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__.AddonNotes.deleteNote(note, _this5.courseId);
          _this5.showDelete = false;
          _this5.refreshNotes(false);
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_16__.CoreToasts.show({
            message: 'addon.notes.eventnotedeleted',
            translateMessage: true,
            duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_16__.ToastDuration.LONG
          });
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error, {
            default: 'Delete note failed.'
          });
        }
      } catch {
        // User cancelled, nothing to do.
      }
    })();
  }
  /**
   * Restore a note.
   *
   * @param e Click event.
   * @param note Note to delete.
   */
  undoDeleteNote(e, note) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      yield _addons_notes_services_notes_offline__WEBPACK_IMPORTED_MODULE_2__.AddonNotesOffline.undoDeleteNote(note.id);
      _this6.refreshNotes(false);
    })();
  }
  /**
   * Toggle delete.
   */
  toggleDelete() {
    this.showDelete = !this.showDelete;
  }
  /**
   * Tries to synchronize course notes.
   *
   * @param showSyncErrors Whether to display sync errors or not.
   * @returns Promise resolved when done.
   */
  syncNotes(showSyncErrors) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const result = yield _addons_notes_services_notes_sync__WEBPACK_IMPORTED_MODULE_3__.AddonNotesSync.syncNotes(_this7.courseId);
        _this7.showSyncWarnings(result.warnings);
      } catch (error) {
        if (showSyncErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('core.errorsync')
          });
        }
      }
    })();
  }
  /**
   * Show sync warnings if any.
   *
   * @param warnings the warnings
   */
  showSyncWarnings(warnings) {
    const message = _static_text__WEBPACK_IMPORTED_MODULE_10__.CoreText.buildMessage(warnings);
    if (message) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.show({
        message
      });
    }
  }
  /**
   * Log view.
   */
  performLogView() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_12__.CorePromiseUtils.ignoreErrors(_addons_notes_services_notes__WEBPACK_IMPORTED_MODULE_1__.AddonNotes.logView(_this8.courseId, _this8.userId));
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_notes_view_notes',
        name: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.notes.notes'),
        data: {
          courseid: _this8.courseId,
          userid: _this8.userId || 0,
          category: 'notes'
        },
        url: _static_url__WEBPACK_IMPORTED_MODULE_11__.CoreUrl.addParamsToUrl('/notes/index.php', {
          user: _this8.userId,
          course: _this8.courseId !== _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteHomeId() ? _this8.courseId : undefined
        })
      });
    })();
  }
  /**
   * Log view.
   */
  logViewAdd() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_notes_create_notes',
        name: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.notes.notes'),
        data: {
          courseid: _this9.courseId,
          userid: _this9.userId || 0,
          category: 'notes'
        },
        url: _static_url__WEBPACK_IMPORTED_MODULE_11__.CoreUrl.addParamsToUrl('/notes/edit.php', {
          courseid: _this9.courseId,
          userid: _this9.userId,
          publishstate: _this9.type === 'personal' ? 'draft' : _this9.type === 'course' ? 'public' : 'site'
        })
      });
    })();
  }
  /**
   * Log view.
   *
   * @param note Note to log.
   */
  logViewDelete(note) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!note.id) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_notes_delete_notes',
        name: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.notes.notes'),
        data: {
          id: note.id,
          category: 'notes'
        },
        url: `/notes/delete.php?id=${note.id}`
      });
    })();
  }
  /**
   * Page destroyed.
   */
  ngOnDestroy() {
    this.syncObserver && this.syncObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonNotesListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonNotesListPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵdefineComponent"]({
    type: AddonNotesListPage,
    selectors: [["page-addon-notes-list-page"]],
    viewQuery: function AddonNotesListPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵqueryAdvance"]();
      }
    },
    decls: 39,
    vars: 45,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["slot", "end", "fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-pen", "slot", "icon-only", "aria-hidden", "true"], [3, "action", "hidden", "priority", "content", "iconAction", "closeOnClick"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-text-wrap"], [3, "selectionChange", "selection"], ["value", "site", 1, "ion-text-wrap"], ["value", "course", 1, "ion-text-wrap"], ["value", "personal", 1, "ion-text-wrap"], ["type", "warning", 3, "message"], ["icon", "fas-receipt", 3, "message"], ["slot", "fixed", "core-fab", "", "vertical", "bottom", "horizontal", "end"], ["slot", "start", 3, "user", "courseId", "linkProfile"], [1, "item-heading"], ["slot", "start", 3, "user", "courseId"], ["slot", "end", "fill", "clear", "color", "danger", 3, "ariaLabel"], [3, "text", "filter", "sanitize"], ["name", "fas-clock", "aria-hidden", "true"], ["name", "fas-trash", "aria-hidden", "true"], ["slot", "end", "fill", "clear", "color", "danger", 3, "click", "ariaLabel"], ["name", "fas-rotate-left", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-trash", "slot", "icon-only", "aria-hidden", "true"], [3, "click"], ["name", "fas-plus", "aria-hidden", "true"], [1, "sr-only"]],
    template: function AddonNotesListPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](9, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](10, "core-navbar-buttons", 2)(11, "ion-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function AddonNotesListPage_Template_ion_button_click_11_listener() {
          return ctx.toggleDelete();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](13, "ion-icon", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](14, "core-context-menu")(15, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("action", function AddonNotesListPage_Template_core_context_menu_item_action_15_listener() {
          return ctx.refreshNotes(false);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](17, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](18, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("action", function AddonNotesListPage_Template_core_context_menu_item_action_17_listener() {
          return ctx.refreshNotes(true);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](19, "ion-content", 6)(20, "ion-refresher", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("ionRefresh", function AddonNotesListPage_Template_ion_refresher_ionRefresh_20_listener($event) {
          return ctx.refreshNotes(false, $event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](21, "ion-refresher-content", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](22, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](23, "core-loading", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](24, AddonNotesListPage_Conditional_24_Template, 5, 4, "ion-item", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](25, "core-combobox", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtwoWayListener"]("selectionChange", function AddonNotesListPage_Template_core_combobox_selectionChange_25_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtwoWayBindingSet"](ctx.type, $event) || (ctx.type = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("selectionChange", function AddonNotesListPage_Template_core_combobox_selectionChange_25_listener() {
          return ctx.typeChanged();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](26, "ion-select-option", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](27);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](28, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](29, "ion-select-option", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](30);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](31, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](32, "ion-select-option", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](33);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](34, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](35, AddonNotesListPage_Conditional_35_Template, 4, 10, "core-alert-card", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](36, AddonNotesListPage_Conditional_36_Template, 2, 3, "core-empty-box", 16)(37, AddonNotesListPage_Conditional_37_Template, 2, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](38, AddonNotesListPage_Conditional_38_Template, 7, 6, "ion-fab", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](4, 27, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](8, 29, "addon.notes.notes"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵclassProp"]("hidden", !ctx.canDeleteNotes);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](12, 31, "core.toggledelete"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("hidden", !(ctx.notesLoaded && !ctx.hasOffline))("priority", 100)("content", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](16, 33, "core.refresh"))("iconAction", ctx.refreshIcon)("closeOnClick", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("hidden", !(ctx.notesLoaded && ctx.hasOffline))("priority", 100)("content", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](18, 35, "core.settings.synchronizenow"))("iconAction", ctx.syncIcon)("closeOnClick", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("disabled", !ctx.notesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](22, 37, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("hideUntil", ctx.notesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx.user ? 24 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtwoWayProperty"]("selection", ctx.type);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](28, 39, "addon.notes.sitenotes"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](31, 41, "addon.notes.coursenotes"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](34, 43, "addon.notes.personalnotes"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx.hasOffline ? 35 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx.notes && ctx.notes.length === 0 ? 36 : 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx.userId && ctx.notesLoaded ? 38 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_20__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonFab, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonFabButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_23__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_24__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_25__.CoreContextMenuItemComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_26__.CoreEmptyBoxComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_27__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_28__.CoreNavBarButtonsComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_29__.CoreUserAvatarComponent, _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_30__.CoreComboboxComponent, _core_directives_fab__WEBPACK_IMPORTED_MODULE_31__.CoreFabDirective, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_32__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_33__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_34__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_35__.CoreUpdateNonReactiveAttributesDirective, _angular_common__WEBPACK_IMPORTED_MODULE_36__.LowerCasePipe, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_37__.TranslatePipe, _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_38__.CoreDateDayOrTimePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_notes_pages_list_list_ts.js.map