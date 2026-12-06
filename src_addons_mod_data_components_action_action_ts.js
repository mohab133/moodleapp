"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_components_action_action_ts"],{

/***/ 36488
/*!*********************************************************!*\
  !*** ./src/addons/mod/data/components/action/action.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataActionComponent: () => (/* binding */ AddonModDataActionComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/tag/services/tag */ 41094);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_data_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/data-helper */ 57934);
/* harmony import */ var _services_data_offline__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/data-offline */ 57587);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../constants */ 95209);
/* harmony import */ var _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/tag/components/list/list */ 25367);
/* harmony import */ var _features_comments_components_comments_comments__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/comments/components/comments/comments */ 81879);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_user_link__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/directives/user-link */ 37557);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

var _staticBlock;




















function AddonModDataActionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModDataActionComponent_Conditional_0_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.actionsMenu($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "addon.mod_data.actionsmenu"));
  }
}
function AddonModDataActionComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModDataActionComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.viewEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "addon.mod_data.showmore"));
  }
}
function AddonModDataActionComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModDataActionComponent_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.editEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.edit"));
  }
}
function AddonModDataActionComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModDataActionComponent_Conditional_3_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.deleteEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.delete"));
  }
}
function AddonModDataActionComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModDataActionComponent_Conditional_4_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.undoDelete());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.restore"));
  }
}
function AddonModDataActionComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModDataActionComponent_Conditional_5_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.approveEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "addon.mod_data.approve"));
  }
}
function AddonModDataActionComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModDataActionComponent_Conditional_6_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r8);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.disapproveEntry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "addon.mod_data.disapprove"));
  }
}
function AddonModDataActionComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-comments", 2);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("instanceId", ctx_r1.database.coursemodule)("itemId", ctx_r1.entry.id)("courseId", ctx_r1.database.course);
  }
}
function AddonModDataActionComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 2, ctx_r1.entry.timecreated * 1000));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](3, 4, ctx_r1.entry.timecreated * 1000, "strftimedatemonthabbr"), " ");
  }
}
function AddonModDataActionComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 2, ctx_r1.entry.timemodified * 1000));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](3, 4, ctx_r1.entry.timemodified * 1000, "strftimedatemonthabbr"), " ");
  }
}
function AddonModDataActionComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-user-avatar", 4);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("user", ctx_r1.profile)("courseId", ctx_r1.database.course);
  }
}
function AddonModDataActionComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "a", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("courseId", ctx_r1.database.course)("userId", ctx_r1.entry.userid)("title", ctx_r1.entry.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", ctx_r1.entry.fullname, " ");
  }
}
function AddonModDataActionComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-tag-list", 6);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("tags", ctx_r1.entry.tags);
  }
}
/**
 * Component that displays a database action.
 */
class AddonModDataActionComponent {
  constructor() {
    this.title = ''; // Name of the module.
    this.group = 0; // Module group.
    this.tagsEnabled = false;
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getCurrentSiteId();
    this.tagsEnabled = _features_tag_services_tag__WEBPACK_IMPORTED_MODULE_1__.CoreTag.areTagsAvailableInSite();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.action === _constants__WEBPACK_IMPORTED_MODULE_9__.AddonModDataAction.USERPICTURE) {
        _this.profile = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_2__.CoreUser.getProfile(_this.entry.userid, _this.database.course);
      }
    })();
  }
  /**
   * Approve the entry.
   */
  approveEntry() {
    _services_data_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModDataHelper.approveOrDisapproveEntry(this.database.id, this.entry.id, true, this.database.course);
  }
  /**
   * Show confirmation modal for deleting the entry.
   */
  deleteEntry() {
    _services_data_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModDataHelper.showDeleteEntryModal(this.database.id, this.entry.id, this.database.course);
  }
  /**
   * Disapprove the entry.
   */
  disapproveEntry() {
    _services_data_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModDataHelper.approveOrDisapproveEntry(this.database.id, this.entry.id, false, this.database.course);
  }
  /**
   * Go to the edit page of the entry.
   */
  editEntry() {
    const params = {
      title: this.title
    };
    const basePath = _constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MOD_DATA_PAGE_NAME;
    _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSitePath(`${basePath}/${this.database.course}/${this.database.coursemodule}/edit/${this.entry.id}`, {
      params
    });
  }
  /**
   * Go to the view page of the entry.
   */
  viewEntry() {
    const params = {
      title: this.title,
      group: this.group,
      offset: this.offset,
      sortBy: this.sortBy,
      sortDirection: this.sortDirection
    };
    const basePath = _constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MOD_DATA_PAGE_NAME;
    _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSitePath(`${basePath}/${this.database.course}/${this.database.coursemodule}/${this.entry.id}`, {
      params
    });
  }
  /**
   * Undo delete action.
   *
   * @returns Solved when done.
   */
  undoDelete() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const dataId = _this2.database.id;
      const entryId = _this2.entry.id;
      yield _services_data_offline__WEBPACK_IMPORTED_MODULE_7__.AddonModDataOffline.getEntry(dataId, entryId, _constants__WEBPACK_IMPORTED_MODULE_9__.AddonModDataAction.DELETE, _this2.siteId);
      // Found. Just delete the action.
      yield _services_data_offline__WEBPACK_IMPORTED_MODULE_7__.AddonModDataOffline.deleteEntry(dataId, entryId, _constants__WEBPACK_IMPORTED_MODULE_9__.AddonModDataAction.DELETE, _this2.siteId);
      _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MOD_DATA_ENTRY_CHANGED, {
        dataId: dataId,
        entryId: entryId
      }, _this2.siteId);
    })();
  }
  /**
   * Open actions menu popover.
   *
   * @param event Event.
   */
  actionsMenu(event) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.stopPropagation();
      event.preventDefault();
      const items = [];
      if (_this3.entry.canmanageentry) {
        items.push(_this3.entry.deleted ? {
          action: () => _this3.undoDelete(),
          text: 'core.restore',
          icon: 'fas-rotate-left'
        } : {
          action: () => _this3.deleteEntry(),
          text: 'core.delete',
          icon: 'fas-trash'
        });
        if (!_this3.entry.deleted) {
          items.unshift({
            action: () => _this3.editEntry(),
            text: 'core.edit',
            icon: 'fas-pen'
          });
        }
      }
      if (_this3.database.approval && _this3.access?.canapprove && !_this3.entry.deleted) {
        items.push(!_this3.entry.approved ? {
          action: () => _this3.approveEntry(),
          text: 'addon.mod_data.approve',
          icon: 'fas-thumbs-up'
        } : {
          action: () => _this3.disapproveEntry(),
          text: 'addon.mod_data.disapprove',
          icon: 'far-thumbs-down'
        });
      }
      if (_this3.mode === _constants__WEBPACK_IMPORTED_MODULE_9__.AddonModDataTemplateMode.LIST) {
        items.unshift({
          action: () => _this3.viewEntry(),
          text: 'addon.mod_data.showmore',
          icon: 'fas-magnifying-glass-plus'
        });
      }
      const {
        AddonModDataActionsMenuComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_data_components_actionsmenu_actionsmenu_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../actionsmenu/actionsmenu */ 77122));
      yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_8__.CorePopovers.openWithoutResult({
        component: AddonModDataActionsMenuComponent,
        componentProps: {
          items
        },
        id: 'actionsmenu-popover',
        event
      });
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModDataActionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModDataActionComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonModDataActionComponent,
    selectors: [["addon-mod-data-action"]],
    inputs: {
      access: "access",
      mode: "mode",
      action: "action",
      entry: "entry",
      database: "database",
      title: "title",
      group: "group",
      offset: "offset",
      sortBy: "sortBy",
      sortDirection: "sortDirection"
    },
    decls: 13,
    vars: 2,
    consts: [["size", "small", "fill", "clear", 3, "ariaLabel"], ["size", "small", "fill", "clear", "color", "danger", 3, "ariaLabel"], ["contextLevel", "module", "component", "mod_data", "area", "database_entry", 3, "instanceId", "itemId", "courseId"], [3, "title"], ["slot", "start", 3, "user", "courseId"], ["core-user-link", "", 3, "courseId", "userId", "title"], [3, "tags"], ["size", "small", "fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-ellipsis-vertical", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-magnifying-glass-plus", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-pen", "slot", "icon-only", "aria-hidden", "true"], ["size", "small", "fill", "clear", "color", "danger", 3, "click", "ariaLabel"], ["name", "fas-trash", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-rotate-left", "slot", "icon-only", "aria-hidden", "true"], ["name", "fas-thumbs-up", "slot", "icon-only", "aria-hidden", "true"], ["name", "far-thumbs-down", "slot", "icon-only", "aria-hidden", "true"]],
    template: function AddonModDataActionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](0, AddonModDataActionComponent_Conditional_0_Template, 3, 3, "ion-button", 0)(1, AddonModDataActionComponent_Conditional_1_Template, 3, 3, "ion-button", 0)(2, AddonModDataActionComponent_Conditional_2_Template, 3, 3, "ion-button", 0)(3, AddonModDataActionComponent_Conditional_3_Template, 3, 3, "ion-button", 1)(4, AddonModDataActionComponent_Conditional_4_Template, 3, 3, "ion-button", 1)(5, AddonModDataActionComponent_Conditional_5_Template, 3, 3, "ion-button", 0)(6, AddonModDataActionComponent_Conditional_6_Template, 3, 3, "ion-button", 0)(7, AddonModDataActionComponent_Conditional_7_Template, 1, 3, "core-comments", 2)(8, AddonModDataActionComponent_Conditional_8_Template, 4, 7, "span", 3)(9, AddonModDataActionComponent_Conditional_9_Template, 4, 7, "span", 3)(10, AddonModDataActionComponent_Conditional_10_Template, 1, 2, "core-user-avatar", 4)(11, AddonModDataActionComponent_Conditional_11_Template, 2, 4, "a", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](12, AddonModDataActionComponent_Conditional_12_Template, 1, 1, "core-tag-list", 6);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.action === "actionsmenu" ? 0 : ctx.action === "more" ? 1 : ctx.action === "edit" ? 2 : ctx.action === "delete" && !ctx.entry.deleted ? 3 : ctx.action === "delete" && ctx.entry.deleted ? 4 : ctx.action === "approve" ? 5 : ctx.action === "disapprove" ? 6 : ctx.action === "comments" && ctx.mode === "list" ? 7 : ctx.action === "timeadded" ? 8 : ctx.action === "timemodified" ? 9 : ctx.action === "userpicture" ? 10 : ctx.action === "user" && ctx.entry ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.tagsEnabled && ctx.action === "tags" && ctx.entry ? 12 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonIcon, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_16__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_17__.CoreFaIconDirective, _core_directives_user_link__WEBPACK_IMPORTED_MODULE_18__.CoreUserLinkDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_19__.CoreUpdateNonReactiveAttributesDirective, _features_comments_components_comments_comments__WEBPACK_IMPORTED_MODULE_11__.CoreCommentsCommentsComponent, _features_tag_components_list_list__WEBPACK_IMPORTED_MODULE_10__.CoreTagListComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_20__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_21__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_components_action_action_ts.js.map