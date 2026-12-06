"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_assessment_numerrors_services_handler-lazy_ts"],{

/***/ 51948
/*!*******************************************************************************!*\
  !*** ./src/addons/mod/workshop/assessment/numerrors/services/handler-lazy.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyNumErrorsHandler: () => (/* binding */ AddonModWorkshopAssessmentStrategyNumErrorsHandler),
/* harmony export */   AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService: () => (/* binding */ AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _handler__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./handler */ 58753);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;



/**
 * Handler for numerrors assessment strategy plugin.
 */
class AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService extends _handler__WEBPACK_IMPORTED_MODULE_2__.AddonModWorkshopAssessmentStrategyNumErrorsHandlerService {
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModWorkshopAssessmentStrategyNumErrorsComponent
      } = yield Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_addons_mod_workshop_assessment_numerrors_component_numerrors_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../component/numerrors */ 33631));
      return AddonModWorkshopAssessmentStrategyNumErrorsComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getOriginalValues(form) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const originalValues = [];
      form.fields.forEach((field, n) => {
        field.dimtitle = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('addon.mod_workshop_assessment_numerrors.dimensionnumber', {
          $a: field.number
        });
        if (!form.current[n]) {
          form.current[n] = {};
        }
        originalValues[n] = {};
        originalValues[n].peercomment = form.current[n].peercomment || '';
        originalValues[n].number = field.number; // eslint-disable-line id-denylist
        originalValues[n].grade = form.current[n].grade || '';
      });
      return originalValues;
    })();
  }
  /**
   * @inheritdoc
   */
  hasDataChanged(originalValues, currentValues) {
    for (const x in originalValues) {
      if (originalValues[x].grade != currentValues[x].grade) {
        return true;
      }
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
          const grade = parseInt(String(currentValues[idx].grade), 10);
          if (!isNaN(grade) && (grade == 1 || grade == -1)) {
            data[`grade__idx_${idx}`] = grade;
          } else {
            errors[`grade_${idx}`] = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.required');
            hasErrors = true;
          }
          data[`peercomment__idx_${idx}`] = currentValues[idx].peercomment ?? '';
          data[`gradeid__idx_${idx}`] = parseInt(form.current[idx].gradeid, 10) || 0;
          data[`dimensionid__idx_${idx}`] = parseInt(field.dimensionid, 10);
          data[`weight__idx_${idx}`] = parseInt(field.weight, 10) || 0;
        }
      });
      if (hasErrors) {
        throw errors;
      }
      return data;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService_BaseFactory;
    return function AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService_BaseFactory || (ɵAddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService)))(__ngFactoryType__ || AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService,
    factory: AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopAssessmentStrategyNumErrorsHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(AddonModWorkshopAssessmentStrategyNumErrorsHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_assessment_numerrors_services_handler-lazy_ts.js.map