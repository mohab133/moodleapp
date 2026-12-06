"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_assessment_comments_services_handler-lazy_ts"],{

/***/ 63639
/*!******************************************************************************!*\
  !*** ./src/addons/mod/workshop/assessment/comments/services/handler-lazy.ts ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyCommentsHandler: () => (/* binding */ AddonModWorkshopAssessmentStrategyCommentsHandler),
/* harmony export */   AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService: () => (/* binding */ AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _handler__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./handler */ 20984);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;



/**
 * Handler for comments assessment strategy plugin.
 */
class AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService extends _handler__WEBPACK_IMPORTED_MODULE_2__.AddonModWorkshopAssessmentStrategyCommentsHandlerService {
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModWorkshopAssessmentStrategyCommentsComponent
      } = yield Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_addons_mod_workshop_assessment_comments_component_comments_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../component/comments */ 4617));
      return AddonModWorkshopAssessmentStrategyCommentsComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getOriginalValues(form) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const originalValues = [];
      form.fields.forEach((field, n) => {
        field.dimtitle = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('addon.mod_workshop_assessment_comments.dimensionnumber', {
          $a: field.number
        });
        if (!form.current[n]) {
          form.current[n] = {};
        }
        originalValues[n] = {};
        originalValues[n].peercomment = form.current[n].peercomment || '';
        originalValues[n].number = field.number; // eslint-disable-line id-denylist
      });
      return originalValues;
    })();
  }
  /**
   * @inheritdoc
   */
  hasDataChanged(originalValues, currentValues) {
    for (const x in originalValues) {
      if (originalValues[x].peercomment != currentValues[x].peercomment) {
        return true;
      }
    }
    return false;
  }
  /**
   * @inheritdoc
   */
  prepareAssessmentData(currentValues, form) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = {};
      const errors = {};
      let hasErrors = false;
      form.fields.forEach((field, idx) => {
        if (idx < form.dimenssionscount) {
          if (currentValues[idx].peercomment) {
            data[`peercomment__idx_${idx}`] = currentValues[idx].peercomment;
          } else {
            errors[`peercomment_${idx}`] = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.err_required');
            hasErrors = true;
          }
          data[`gradeid__idx_${idx}`] = parseInt(form.current[idx].gradeid, 10) || 0;
          data[`dimensionid__idx_${idx}`] = parseInt(field.dimensionid, 10);
        }
      });
      if (hasErrors) {
        throw errors;
      }
      return data;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWorkshopAssessmentStrategyCommentsHandlerLazyService_BaseFactory;
    return function AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopAssessmentStrategyCommentsHandlerLazyService_BaseFactory || (ɵAddonModWorkshopAssessmentStrategyCommentsHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService)))(__ngFactoryType__ || AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService,
    factory: AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopAssessmentStrategyCommentsHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(AddonModWorkshopAssessmentStrategyCommentsHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_assessment_comments_services_handler-lazy_ts.js.map