"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_assessment_rubric_services_handler-lazy_ts"],{

/***/ 39348
/*!****************************************************************************!*\
  !*** ./src/addons/mod/workshop/assessment/rubric/services/handler-lazy.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyRubricHandler: () => (/* binding */ AddonModWorkshopAssessmentStrategyRubricHandler),
/* harmony export */   AddonModWorkshopAssessmentStrategyRubricHandlerLazyService: () => (/* binding */ AddonModWorkshopAssessmentStrategyRubricHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _handler__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./handler */ 98457);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;



/**
 * Handler for rubric assessment strategy plugin.
 */
class AddonModWorkshopAssessmentStrategyRubricHandlerLazyService extends _handler__WEBPACK_IMPORTED_MODULE_2__.AddonModWorkshopAssessmentStrategyRubricHandlerService {
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModWorkshopAssessmentStrategyRubricComponent
      } = yield Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_addons_mod_workshop_assessment_rubric_component_rubric_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../component/rubric */ 6871));
      return AddonModWorkshopAssessmentStrategyRubricComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getOriginalValues(form) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const originalValues = [];
      form.fields.forEach((field, n) => {
        field.dimtitle = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('addon.mod_workshop_assessment_rubric.dimensionnumber', {
          $a: field.number
        });
        if (!form.current[n]) {
          form.current[n] = {};
        }
        originalValues[n] = {};
        originalValues[n].chosenlevelid = form.current[n].chosenlevelid || '';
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
      if (originalValues[x].chosenlevelid != (currentValues[x].chosenlevelid || '')) {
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
          const id = parseInt(currentValues[idx].chosenlevelid, 10);
          if (!isNaN(id) && id >= 0) {
            data[`chosenlevelid__idx_${idx}`] = id;
          } else {
            errors[`chosenlevelid_${idx}`] = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('addon.mod_workshop_assessment_rubric.mustchooseone');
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
    let ɵAddonModWorkshopAssessmentStrategyRubricHandlerLazyService_BaseFactory;
    return function AddonModWorkshopAssessmentStrategyRubricHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopAssessmentStrategyRubricHandlerLazyService_BaseFactory || (ɵAddonModWorkshopAssessmentStrategyRubricHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonModWorkshopAssessmentStrategyRubricHandlerLazyService)))(__ngFactoryType__ || AddonModWorkshopAssessmentStrategyRubricHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopAssessmentStrategyRubricHandlerLazyService,
    factory: AddonModWorkshopAssessmentStrategyRubricHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopAssessmentStrategyRubricHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(AddonModWorkshopAssessmentStrategyRubricHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_assessment_rubric_services_handler-lazy_ts.js.map