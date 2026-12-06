"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_rating_components_aggregate_aggregate_ts-src_core_features_rating_c-dfbc93"],{

/***/ 55608
/*!********************************************************************!*\
  !*** ./src/core/features/rating/components/aggregate/aggregate.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRatingAggregateComponent: () => (/* binding */ CoreRatingAggregateComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/rating/services/rating */ 87326);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;








function CoreRatingAggregateComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("(", ctx_r1.item.count, ")");
  }
}
function CoreRatingAggregateComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CoreRatingAggregateComponent_Conditional_0_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.openRatings());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](5, CoreRatingAggregateComponent_Conditional_0_Conditional_5_Template, 2, 1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("detail", ctx_r1.ratingInfo.canviewall && ctx_r1.item.count)("button", ctx_r1.ratingInfo.canviewall && ctx_r1.item.count);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate3"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](3, 6, ctx_r1.labelKey), "", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](4, 8, "core.labelsep"), " ", ctx_r1.item.aggregatestr || "-", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx_r1.showCount && ctx_r1.item.count && ctx_r1.item.count > 0 ? 5 : -1);
  }
}
/**
 * Component that displays the aggregation of a rating item.
 */
class CoreRatingAggregateComponent {
  constructor() {
    this.showCount = false;
    this.disabled = false;
    this.labelKey = '';
    this.disabled = _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRating.isRatingDisabledInSite();
    // Update visibility if current site info is updated.
    this.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.SITE_UPDATED, () => {
      this.disabled = _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRating.isRatingDisabledInSite();
    }, _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId());
  }
  /**
   * @inheritdoc
   */
  ngOnChanges() {
    this.aggregateObserver?.off();
    delete this.aggregateObserver;
    this.item = (this.ratingInfo.ratings || []).find(rating => rating.itemid === this.itemId);
    if (!this.item) {
      return;
    }
    switch (this.aggregateMethod) {
      case _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRatingProvider.AGGREGATE_AVERAGE:
        this.labelKey = 'core.rating.aggregateavg';
        break;
      case _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRatingProvider.AGGREGATE_COUNT:
        this.labelKey = 'core.rating.aggregatecount';
        break;
      case _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRatingProvider.AGGREGATE_MAXIMUM:
        this.labelKey = 'core.rating.aggregatemax';
        break;
      case _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRatingProvider.AGGREGATE_MINIMUM:
        this.labelKey = 'core.rating.aggregatemin';
        break;
      case _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRatingProvider.AGGREGATE_SUM:
        this.labelKey = 'core.rating.aggregatesum';
        break;
      default:
        this.labelKey = '';
        return;
    }
    this.showCount = this.aggregateMethod != _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRatingProvider.AGGREGATE_COUNT;
    // Update aggrgate when the user adds or edits a rating.
    this.aggregateObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_features_rating_services_rating__WEBPACK_IMPORTED_MODULE_1__.CoreRatingProvider.AGGREGATE_CHANGED_EVENT, data => {
      if (this.item && data.contextLevel === this.contextLevel && data.instanceId === this.instanceId && data.component === this.ratingInfo.component && data.ratingArea === this.ratingInfo.ratingarea && data.itemId === this.itemId) {
        this.item.aggregatestr = data.aggregate;
        this.item.count = data.count;
      }
    });
  }
  /**
   * Open the individual ratings page.
   */
  openRatings() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.ratingInfo.canviewall || !_this.item?.count || _this.disabled) {
        return;
      }
      const {
        CoreRatingRatingsComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_rating_components_ratings_ratings_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/rating/components/ratings/ratings */ 80024));
      yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_2__.CoreModals.openModal({
        component: CoreRatingRatingsComponent,
        componentProps: {
          contextLevel: _this.contextLevel,
          instanceId: _this.instanceId,
          ratingComponent: _this.ratingInfo.component,
          ratingArea: _this.ratingInfo.ratingarea,
          itemId: _this.itemId,
          scaleId: _this.scaleId,
          courseId: _this.courseId
        }
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.aggregateObserver?.off();
    this.updateSiteObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreRatingAggregateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreRatingAggregateComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreRatingAggregateComponent,
    selectors: [["core-rating-aggregate"]],
    inputs: {
      ratingInfo: "ratingInfo",
      contextLevel: "contextLevel",
      instanceId: "instanceId",
      itemId: "itemId",
      aggregateMethod: "aggregateMethod",
      scaleId: "scaleId",
      courseId: "courseId"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵNgOnChangesFeature"]],
    decls: 1,
    vars: 1,
    consts: [[1, "ion-text-wrap", 3, "detail", "button"], [1, "ion-text-wrap", 3, "click", "detail", "button"]],
    template: function CoreRatingAggregateComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](0, CoreRatingAggregateComponent_Conditional_0_Template, 6, 10, "ion-item", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx.item && ctx.item.canviewaggregate && ctx.labelKey && !ctx.disabled ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonLabel, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 76990
/*!**********************************************************!*\
  !*** ./src/core/features/rating/components/rate/rate.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRatingRateComponent: () => (/* binding */ CoreRatingRateComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/rating/services/rating */ 87326);
/* harmony import */ var _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/rating/services/rating-offline */ 32440);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;















const _c0 = a0 => ({
  header: a0
});
function CoreRatingRateComponent_Conditional_0_ion_select_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-select-option", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const scaleItem_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", scaleItem_r3.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](scaleItem_r3.name);
  }
}
function CoreRatingRateComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-select", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function CoreRatingRateComponent_Conditional_0_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r1.rating, $event) || (ctx_r1.rating = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function CoreRatingRateComponent_Conditional_0_Template_ion_select_ngModelChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r1.userRatingChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](5, CoreRatingRateComponent_Conditional_0_ion_select_option_5_Template, 2, 2, "ion-select-option", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.rating);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](2, 6, "core.cancel"))("disabled", !ctx_r1.item.canrate)("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpureFunction1"](12, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 8, "core.rating.rating")))("label", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](4, 10, "core.rating.rating"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r1.scale.items);
  }
}
/**
 * Component that displays the user rating select.
 */
class CoreRatingRateComponent {
  constructor() {
    this.disabled = false;
    this.onLoading = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.onUpdate = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.disabled = _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_2__.CoreRating.isRatingDisabledInSite();
    // Update visibility if current site info is updated.
    this.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_7__.CoreEvents.SITE_UPDATED, () => {
      this.disabled = _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_2__.CoreRating.isRatingDisabledInSite();
    }, _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getCurrentSiteId());
  }
  /**
   * @inheritdoc
   */
  ngOnChanges() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.item = (_this.ratingInfo.ratings || []).find(rating => rating.itemid == _this.itemId);
      _this.scale = (_this.ratingInfo.scales || []).find(scale => scale.id == _this.scaleId);
      if (!_this.item || !_this.scale) {
        _this.item = undefined;
        return;
      }
      // Set numeric scale items.
      if (!_this.scale.items) {
        _this.scale.items = [];
        if (_this.scale.isnumeric) {
          for (let n = 0; n <= _this.scale.max; n++) {
            _this.scale.items.push({
              name: String(n),
              value: n
            });
          }
        }
      }
      // Add "No rating" item to the scale.
      if (!_this.scale.items[0] || _this.scale.items[0].value != _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_2__.CoreRatingProvider.UNSET_RATING) {
        _this.scale.items.unshift({
          name: _singletons__WEBPACK_IMPORTED_MODULE_6__.Translate.instant('core.none'),
          value: _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_2__.CoreRatingProvider.UNSET_RATING
        });
      }
      _this.onLoading.emit(true);
      try {
        const rating = yield _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_3__.CoreRatingOffline.getRating(_this.contextLevel, _this.instanceId, _this.ratingInfo.component, _this.ratingInfo.ratingarea, _this.itemId);
        _this.rating = rating.rating;
      } catch {
        if (_this.item && _this.item.rating != null) {
          _this.rating = _this.item.rating;
        } else {
          _this.rating = _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_2__.CoreRatingProvider.UNSET_RATING;
        }
      } finally {
        _this.onLoading.emit(false);
      }
    })();
  }
  /**
   * Send or save the user rating when changed.
   */
  userRatingChanged() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.rating === undefined) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_8__.CoreLoadings.show('core.sending', true);
      try {
        const response = yield _features_rating_services_rating__WEBPACK_IMPORTED_MODULE_2__.CoreRating.addRating(_this2.ratingInfo.component, _this2.ratingInfo.ratingarea, _this2.contextLevel, _this2.instanceId, _this2.itemId, _this2.itemSetId, _this2.courseId, _this2.scaleId, _this2.rating, _this2.userId, _this2.aggregateMethod);
        if (response === undefined) {
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_5__.CoreToasts.show({
            message: 'core.datastoredoffline',
            translateMessage: true,
            duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_5__.ToastDuration.LONG
          });
        } else {
          _this2.onUpdate.emit();
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error);
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.updateSiteObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreRatingRateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreRatingRateComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: CoreRatingRateComponent,
    selectors: [["core-rating-rate"]],
    inputs: {
      ratingInfo: "ratingInfo",
      contextLevel: "contextLevel",
      instanceId: "instanceId",
      itemId: "itemId",
      itemSetId: "itemSetId",
      courseId: "courseId",
      aggregateMethod: "aggregateMethod",
      scaleId: "scaleId",
      userId: "userId"
    },
    outputs: {
      onLoading: "onLoading",
      onUpdate: "onUpdate"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵNgOnChangesFeature"]],
    decls: 1,
    vars: 1,
    consts: [[1, "ion-text-wrap"], ["interface", "action-sheet", 1, "ion-text-start", 3, "ngModelChange", "ngModel", "cancelText", "disabled", "interfaceOptions", "label"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"]],
    template: function CoreRatingRateComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](0, CoreRatingRateComponent_Conditional_0_Template, 6, 14, "ion-item", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.item && (ctx.item.canrate || ctx.item.rating !== null) && !ctx.disabled ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.SelectValueAccessor, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_rating_components_aggregate_aggregate_ts-src_core_features_rating_c-dfbc93.js.map