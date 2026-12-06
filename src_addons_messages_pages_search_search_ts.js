"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_messages_pages_search_search_ts"],{

/***/ 37047
/*!****************************************************!*\
  !*** ./src/addons/messages/pages/search/search.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonMessagesSearchPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_messages__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/messages */ 20728);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../core/components/split-view/split-view */ 29492);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _addons_messages_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @addons/messages/constants */ 40152);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/search/components/search-box/search-box */ 75357);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../core/components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _core_directives_page_title__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../core/directives/page-title */ 49111);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../core/pipes/date-day-or-time */ 2423);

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





























const _c0 = a0 => ({
  item: a0
});
const _forTrack0 = ($index, $item) => $item.userid ?? $item.id;
function AddonMessagesSearchPage_Conditional_16_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainer"](0);
  }
}
function AddonMessagesSearchPage_Conditional_16_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainer"](0);
  }
}
function AddonMessagesSearchPage_Conditional_16_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainer"](0);
  }
}
function AddonMessagesSearchPage_Conditional_16_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "core-empty-box", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](1, 1, "core.noresults"));
  }
}
function AddonMessagesSearchPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](1, AddonMessagesSearchPage_Conditional_16_ng_container_1_Template, 1, 0, "ng-container", 7)(2, AddonMessagesSearchPage_Conditional_16_ng_container_2_Template, 1, 0, "ng-container", 7)(3, AddonMessagesSearchPage_Conditional_16_ng_container_3_Template, 1, 0, "ng-container", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "core-infinite-loading", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("action", function AddonMessagesSearchPage_Conditional_16_Template_core_infinite_loading_action_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx_r2.search(ctx_r2.query, "messages", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](5, AddonMessagesSearchPage_Conditional_16_Conditional_5_Template, 2, 3, "core-empty-box", 9);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    const resultsTemplate_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵreference"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngTemplateOutlet", resultsTemplate_r4)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpureFunction1"](9, _c0, ctx_r2.contacts));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngTemplateOutlet", resultsTemplate_r4)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpureFunction1"](11, _c0, ctx_r2.nonContacts));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngTemplateOutlet", resultsTemplate_r4)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpureFunction1"](13, _c0, ctx_r2.messages));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("enabled", ctx_r2.messages.canLoadMore)("error", ctx_r2.messages.loadMoreError);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](!ctx_r2.contacts.results.length && !ctx_r2.nonContacts.results.length && !ctx_r2.messages.results.length ? 5 : -1);
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](0, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](1, 1, "addon.messages.contactblocked"));
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-note");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "coreDateDayOrTime");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const result_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, result_r6.lastmessagedate), " ");
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, "addon.messages.you"), " ");
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-item", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Template_ion_item_click_0_listener() {
      const result_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx_r2.openConversation(result_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "core-user-avatar", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "ion-label")(3, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](4, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](5, AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Conditional_5_Template, 2, 3, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](6, AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Conditional_6_Template, 3, 3, "ion-note");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](8, AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Conditional_8_Template, 3, 3, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](9, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const result_r6 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-label", result_r6.fullname)("aria-current", result_r6 === ctx_r2.selectedResult ? "page" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("user", result_r6)("checkOnline", result_r6.showonlinestatus)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", result_r6.fullname)("highlight", result_r6.highlightName)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](result_r6.isblocked ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](result_r6.lastmessagedate > 0 ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](result_r6.sentfromcurrentuser ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("clean", true)("singleLine", true)("text", result_r6.lastmessage)("highlight", result_r6.highlightMessage)("contextInstanceId", 0);
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](2, 1, "core.loading"));
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 21)(1, "ion-button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("click", function AddonMessagesSearchPage_ng_template_17_Conditional_0_Conditional_7_Conditional_1_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r7);
      const item_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](3).item;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx_r2.search(ctx_r2.query, item_r8.type));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](3, 1, "core.loadmore"), " ");
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](0, AddonMessagesSearchPage_ng_template_17_Conditional_0_Conditional_7_Conditional_0_Template, 3, 3, "div", 20)(1, AddonMessagesSearchPage_ng_template_17_Conditional_0_Conditional_7_Conditional_1_Template, 4, 3, "div", 21);
  }
  if (rf & 2) {
    const item_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2).item;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](item_r8.loadingMore ? 0 : item_r8.canLoadMore ? 1 : -1);
  }
}
function AddonMessagesSearchPage_ng_template_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-item-divider", 10)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrepeaterCreate"](5, AddonMessagesSearchPage_ng_template_17_Conditional_0_For_6_Template, 10, 17, "ion-item", 11, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](7, AddonMessagesSearchPage_ng_template_17_Conditional_0_Conditional_7_Template, 2, 1);
  }
  if (rf & 2) {
    const item_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]().item;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 2, item_r8.titleString));
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrepeater"](item_r8.results);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](item_r8.type !== "messages" ? 7 : -1);
  }
}
function AddonMessagesSearchPage_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](0, AddonMessagesSearchPage_ng_template_17_Conditional_0_Template, 8, 4);
  }
  if (rf & 2) {
    const item_r8 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](item_r8.results.length > 0 ? 0 : -1);
  }
}
/**
 * Page for searching users.
 */
class AddonMessagesSearchPage {
  constructor() {
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent);
    this.disableSearch = false;
    this.displaySearching = false;
    this.displayResults = false;
    this.query = '';
    this.contacts = {
      type: 'contacts',
      titleString: 'addon.messages.contacts',
      results: [],
      canLoadMore: false,
      loadingMore: false
    };
    this.nonContacts = {
      type: 'noncontacts',
      titleString: 'addon.messages.noncontacts',
      results: [],
      canLoadMore: false,
      loadingMore: false
    };
    this.messages = {
      type: 'messages',
      titleString: 'addon.messages.messages',
      results: [],
      canLoadMore: false,
      loadingMore: false,
      loadMoreError: false
    };
    // Update block status of a user.
    this.memberInfoObserver = _static_events__WEBPACK_IMPORTED_MODULE_2__.CoreEvents.on(_addons_messages_constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MESSAGES_MEMBER_INFO_CHANGED_EVENT, data => {
      if (!data.userBlocked && !data.userUnblocked) {
        // The block status has not changed, ignore.
        return;
      }
      const contact = this.contacts.results.find(user => user.id === data.userId);
      if (contact) {
        contact.isblocked = !!data.userBlocked;
      } else {
        const nonContact = this.nonContacts.results.find(user => user.id === data.userId);
        if (nonContact) {
          nonContact.isblocked = !!data.userBlocked;
        }
      }
      this.messages.results.forEach(message => {
        if (message.userid === data.userId) {
          message.isblocked = !!data.userBlocked;
        }
      });
    }, _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId());
  }
  /**
   * Clear search.
   */
  clearSearch() {
    this.query = '';
    this.displayResults = false;
    // Empty details.
    const path = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRelativePathToParent('/messages/search');
    if (path) {
      _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.navigate(path);
    }
  }
  /**
   * Start a new search or load more results.
   *
   * @param query Text to search for.
   * @param loadMore Load more contacts, noncontacts or messages. If undefined, start a new search.
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   * @returns Resolved when done.
   */
  search(query, loadMore, infiniteComplete) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (query.trim() === '') {
        _this.clearSearch();
        return;
      }
      _static_keyboard__WEBPACK_IMPORTED_MODULE_8__.CoreKeyboard.close();
      _this.query = query;
      _this.disableSearch = true;
      _this.displaySearching = !loadMore;
      const promises = [];
      let newContacts = [];
      let newNonContacts = [];
      let newMessages = [];
      let canLoadMoreContacts = false;
      let canLoadMoreNonContacts = false;
      let canLoadMoreMessages = false;
      if (!loadMore || loadMore === 'contacts' || loadMore === 'noncontacts') {
        const limitNum = loadMore ? _addons_messages_constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MESSAGES_LIMIT_SEARCH : _addons_messages_constants__WEBPACK_IMPORTED_MODULE_9__.ADDON_MESSAGES_LIMIT_INITIAL_USER_SEARCH;
        let limitFrom = 0;
        if (loadMore === 'contacts') {
          limitFrom = _this.contacts.results.length;
          _this.contacts.loadingMore = true;
        } else if (loadMore === 'noncontacts') {
          limitFrom = _this.nonContacts.results.length;
          _this.nonContacts.loadingMore = true;
        }
        promises.push(_services_messages__WEBPACK_IMPORTED_MODULE_4__.AddonMessages.searchUsers(query, limitFrom, limitNum).then(result => {
          if (!loadMore || loadMore === 'contacts') {
            newContacts = result.contacts;
            canLoadMoreContacts = result.canLoadMoreContacts;
          }
          if (!loadMore || loadMore === 'noncontacts') {
            newNonContacts = result.nonContacts;
            canLoadMoreNonContacts = result.canLoadMoreNonContacts;
          }
          return;
        }));
      }
      if (!loadMore || loadMore === 'messages') {
        let limitFrom = 0;
        if (loadMore === 'messages') {
          limitFrom = _this.messages.results.length;
          _this.messages.loadingMore = true;
        }
        promises.push(_services_messages__WEBPACK_IMPORTED_MODULE_4__.AddonMessages.searchMessages(query, undefined, limitFrom).then(result => {
          newMessages = result.messages;
          canLoadMoreMessages = result.canLoadMore;
          return;
        }));
      }
      try {
        yield Promise.all(promises);
        if (!loadMore) {
          _this.contacts.results = [];
          _this.nonContacts.results = [];
          _this.messages.results = [];
        }
        _this.displayResults = true;
        if (!loadMore || loadMore === 'contacts') {
          _this.contacts.results.push(...newContacts);
          _this.contacts.canLoadMore = canLoadMoreContacts;
          _this.setHighlight(newContacts, true);
        }
        if (!loadMore || loadMore === 'noncontacts') {
          _this.nonContacts.results.push(...newNonContacts);
          _this.nonContacts.canLoadMore = canLoadMoreNonContacts;
          _this.setHighlight(newNonContacts, true);
        }
        if (!loadMore || loadMore === 'messages') {
          _this.messages.results.push(...newMessages);
          _this.messages.canLoadMore = canLoadMoreMessages;
          _this.messages.loadMoreError = false;
          _this.setHighlight(newMessages, false);
        }
        if (!loadMore) {
          if (_this.contacts.results.length > 0) {
            _this.openConversation(_this.contacts.results[0], true);
          } else if (_this.nonContacts.results.length > 0) {
            _this.openConversation(_this.nonContacts.results[0], true);
          } else if (_this.messages.results.length > 0) {
            _this.openConversation(_this.messages.results[0], true);
          }
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.messages.errorwhileretrievingusers')
        });
        if (loadMore === 'messages') {
          _this.messages.loadMoreError = true;
        }
      } finally {
        _this.disableSearch = false;
        _this.displaySearching = false;
        if (loadMore === 'contacts') {
          _this.contacts.loadingMore = false;
        } else if (loadMore === 'noncontacts') {
          _this.nonContacts.loadingMore = false;
        } else if (loadMore === 'messages') {
          _this.messages.loadingMore = false;
        }
        infiniteComplete && infiniteComplete();
      }
    })();
  }
  /**
   * Open a conversation in the split view.
   *
   * @param result User or message.
   * @param onInit Whether the tser was selected on initial load.
   */
  openConversation(result, onInit = false) {
    if (!onInit || _services_screen__WEBPACK_IMPORTED_MODULE_6__.CoreScreen.isTablet) {
      this.selectedResult = result;
      let conversationId;
      let userId;
      if ('conversationid' in result) {
        conversationId = result.conversationid;
      } else {
        userId = result.id;
      }
      const path = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRelativePathToParent('/messages/search') + 'discussion/' + (conversationId ? conversationId : `user/${userId}`);
      const splitView = this.splitView();
      _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.navigate(path, {
        reset: _services_screen__WEBPACK_IMPORTED_MODULE_6__.CoreScreen.isTablet && !!splitView && !splitView.isNested
      });
    }
  }
  /**
   * Set the highlight values for each entry.
   *
   * @param results Results to highlight.
   * @param isUser Whether the results are from a user search or from a message search.
   */
  setHighlight(results, isUser = false) {
    results.forEach(result => {
      result.highlightName = isUser ? this.query : undefined;
      result.highlightMessage = !isUser ? this.query : undefined;
    });
  }
  /**
   * Component destroyed.
   */
  ngOnDestroy() {
    this.memberInfoObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonMessagesSearchPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonMessagesSearchPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineComponent"]({
    type: AddonMessagesSearchPage,
    selectors: [["page-addon-messages-search"]],
    viewQuery: function AddonMessagesSearchPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryAdvance"]();
      }
    },
    decls: 19,
    vars: 14,
    consts: [["resultsTemplate", ""], ["slot", "start"], [3, "text"], ["core-page-title", ""], ["slot", "end"], ["autocorrect", "off", "searchArea", "AddonMessagesSearch", 3, "searchTextChange", "disabled", "spellcheck", "autoFocus"], [3, "hideUntil", "message"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [3, "action", "enabled", "error"], ["icon", "fas-magnifying-glass", "role", "alert", 3, "message"], [1, "ion-text-wrap"], ["button", "", 1, "addon-message-discussion", "ion-text-wrap", 3, "detail"], ["button", "", 1, "addon-message-discussion", "ion-text-wrap", 3, "click", "detail"], ["slot", "start", 3, "user", "checkOnline", "linkProfile"], [1, "item-heading"], [3, "text", "highlight", "filter"], ["name", "fas-ban"], [1, "addon-message-last-message"], [1, "addon-message-last-message-user"], ["contextLevel", "system", 1, "addon-message-last-message-text", 3, "clean", "singleLine", "text", "highlight", "contextInstanceId"], [1, "ion-padding", "ion-text-center"], [1, "ion-padding-horizontal"], ["expand", "block", "fill", "outline", 3, "click"]],
    template: function AddonMessagesSearchPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](5, "ion-title")(6, "h1", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](9, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](10, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](11, "ion-content")(12, "core-split-view")(13, "core-search-box", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("searchTextChange", function AddonMessagesSearchPage_Template_core_search_box_searchTextChange_13_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵresetView"](ctx.search($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](14, "core-loading", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipe"](15, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](16, AddonMessagesSearchPage_Conditional_16_Template, 6, 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](17, AddonMessagesSearchPage_ng_template_17_Template, 1, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](4, 8, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](8, 10, "addon.messages.searchcombined"));
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("disabled", ctx.disableSearch)("spellcheck", false)("autoFocus", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("hideUntil", !ctx.displaySearching)("message", _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵpipeBind1"](15, 12, "core.searching"));
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.displayResults ? 16 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgTemplateOutlet, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonNote, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonBackButton, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_18__.CoreContextMenuComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_19__.CoreEmptyBoxComponent, _core_components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_20__.CoreInfiniteLoadingComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_7__.CoreSplitViewComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_22__.CoreUserAvatarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_24__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_25__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_26__.CoreUpdateNonReactiveAttributesDirective, _core_directives_page_title__WEBPACK_IMPORTED_MODULE_27__.CorePageTitleDirective, _features_search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_12__.CoreSearchBoxComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_28__.TranslatePipe, _core_pipes_date_day_or_time__WEBPACK_IMPORTED_MODULE_29__.CoreDateDayOrTimePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_messages_pages_search_search_ts.js.map