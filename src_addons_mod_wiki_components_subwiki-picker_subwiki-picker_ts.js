"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_wiki_components_subwiki-picker_subwiki-picker_ts"],{

/***/ 89030
/*!*************************************************************************!*\
  !*** ./src/addons/mod/wiki/components/subwiki-picker/subwiki-picker.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWikiSubwikiPickerComponent: () => (/* binding */ AddonModWikiSubwikiPickerComponent)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
var _staticBlock;








function AddonModWikiSubwikiPickerComponent_ng_container_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const group_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", group_r1.label)("contextInstanceId", ctx_r1.courseId)("wsNotFiltered", true);
  }
}
function AddonModWikiSubwikiPickerComponent_ng_container_2_ion_item_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "ion-icon", 5);
  }
}
function AddonModWikiSubwikiPickerComponent_ng_container_2_ion_item_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModWikiSubwikiPickerComponent_ng_container_2_ion_item_2_Template_ion_item_click_0_listener() {
      const subwiki_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openSubwiki(subwiki_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](3, AddonModWikiSubwikiPickerComponent_ng_container_2_ion_item_2_Conditional_3_Template, 1, 0, "ion-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const subwiki_r4 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-current", ctx_r1.isSubwikiSelected(subwiki_r4) ? "page" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", subwiki_r4.name)("contextInstanceId", ctx_r1.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r1.isSubwikiSelected(subwiki_r4) ? 3 : -1);
  }
}
function AddonModWikiSubwikiPickerComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModWikiSubwikiPickerComponent_ng_container_2_Conditional_1_Template, 4, 3, "ion-item-divider");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, AddonModWikiSubwikiPickerComponent_ng_container_2_ion_item_2_Template, 4, 6, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const group_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](group_r1.label ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", group_r1.subwikis);
  }
}
/**
 * Component to display the a list of subwikis in a wiki.
 */
class AddonModWikiSubwikiPickerComponent {
  constructor() {
    this.subwikis = [];
  }
  /**
   * Checks if the given subwiki is the one currently selected.
   *
   * @param subwiki Subwiki to check.
   * @returns Whether it's the selected subwiki.
   */
  isSubwikiSelected(subwiki) {
    if (subwiki.id > 0 && this.currentSubwiki.id > 0) {
      return subwiki.id === this.currentSubwiki.id;
    }
    return subwiki.userid === this.currentSubwiki.userid && subwiki.groupid === this.currentSubwiki.groupid;
  }
  /**
   * Function called when a subwiki is clicked.
   *
   * @param subwiki The subwiki to open.
   */
  openSubwiki(subwiki) {
    // Check if it isn't current subwiki.
    if (subwiki !== this.currentSubwiki) {
      _singletons__WEBPACK_IMPORTED_MODULE_0__.PopoverController.dismiss(subwiki);
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWikiSubwikiPickerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWikiSubwikiPickerComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModWikiSubwikiPickerComponent,
    selectors: [["addon-mod-wiki-subwiki-picker"]],
    inputs: {
      courseId: "courseId",
      subwikis: "subwikis",
      currentSubwiki: "currentSubwiki"
    },
    decls: 3,
    vars: 1,
    consts: [[4, "ngFor", "ngForOf"], ["class", "ion-text-wrap", "button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], [1, "item-heading"], ["contextLevel", "course", 3, "text", "contextInstanceId", "wsNotFiltered"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["name", "fas-check", "slot", "end", "aria-hidden", "true"]],
    template: function AddonModWikiSubwikiPickerComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-content")(1, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, AddonModWikiSubwikiPickerComponent_ng_container_2_Template, 3, 2, "ng-container", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.subwikis);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonList, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_6__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_7__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_8__.CoreContentDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_wiki_components_subwiki-picker_subwiki-picker_ts.js.map