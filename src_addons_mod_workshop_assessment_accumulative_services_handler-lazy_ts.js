"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_assessment_accumulative_services_handler-lazy_ts"],{

/***/ 96190
/*!**********************************************************************************!*\
  !*** ./src/addons/mod/workshop/assessment/accumulative/services/handler-lazy.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyAccumulativeHandler: () => (/* binding */ AddonModWorkshopAssessmentStrategyAccumulativeHandler),
/* harmony export */   AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService: () => (/* binding */ AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/grades/services/grades-helper */ 97383);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _handler__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./handler */ 78939);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;




/**
 * Handler for accumulative assessment strategy plugin.
 */
class AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService extends _handler__WEBPACK_IMPORTED_MODULE_3__.AddonModWorkshopAssessmentStrategyAccumulativeHandlerService {
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModWorkshopAssessmentStrategyAccumulativeComponent
      } = yield Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_addons_mod_workshop_assessment_accumulative_component_accumulative_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../component/accumulative */ 89535));
      return AddonModWorkshopAssessmentStrategyAccumulativeComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getOriginalValues(form) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const defaultGrade = _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.choosedots');
      const originalValues = [];
      const promises = [];
      form.fields.forEach((field, n) => {
        field.dimtitle = _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('addon.mod_workshop_assessment_accumulative.dimensionnumber', {
          $a: field.number
        });
        if (!form.current[n]) {
          form.current[n] = {};
        }
        originalValues[n] = {};
        originalValues[n].peercomment = form.current[n].peercomment || '';
        originalValues[n].number = field.number; // eslint-disable-line id-denylist
        form.current[n].grade = form.current[n].grade ? parseInt(String(form.current[n].grade), 10) : -1;
        const gradingType = parseInt(String(field.grade), 10);
        const dimension = form.dimensionsinfo.find(dimension => dimension.id == parseInt(field.dimensionid, 10));
        const scale = dimension && gradingType < 0 ? dimension.scale : undefined;
        promises.push(_features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_1__.CoreGradesHelper.makeGradesMenu(gradingType, undefined, defaultGrade, -1, scale).then(grades => {
          field.grades = grades;
          originalValues[n].grade = form.current[n].grade;
          return;
        }));
      });
      yield Promise.all(promises);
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
          if (!isNaN(grade) && grade >= 0) {
            data[`grade__idx_${idx}`] = grade;
          } else {
            errors[`grade_${idx}`] = _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('addon.mod_workshop_assessment_accumulative.mustchoosegrade');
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
    let ɵAddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService_BaseFactory;
    return function AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService_BaseFactory || (ɵAddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService)))(__ngFactoryType__ || AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService,
    factory: AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopAssessmentStrategyAccumulativeHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_2__.makeSingleton)(AddonModWorkshopAssessmentStrategyAccumulativeHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_assessment_accumulative_services_handler-lazy_ts.js.map