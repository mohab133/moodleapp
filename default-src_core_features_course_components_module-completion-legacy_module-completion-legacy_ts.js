"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_course_components_module-completion-legacy_module-completion-legacy_ts"],{

/***/ 87552
/*!**************************************************************************************************!*\
  !*** ./src/core/features/course/components/module-completion-legacy/module-completion-legacy.ts ***!
  \**************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleCompletionLegacyComponent: () => (/* binding */ CoreCourseModuleCompletionLegacyComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _features_filter_services_filter_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/filter/services/filter-helper */ 40867);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_course_classes_module_completion__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/classes/module-completion */ 67840);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 75797);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 93683);

var _staticBlock;












function CoreCourseModuleCompletionLegacyComponent_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreCourseModuleCompletionLegacyComponent_Conditional_0_Conditional_0_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.completionClicked($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "img", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 2, ctx_r1.completionDescription$));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("src", ctx_r1.completionImage, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵsanitizeUrl"]);
  }
}
function CoreCourseModuleCompletionLegacyComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "img", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "async");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("src", ctx_r1.completionImage, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵsanitizeUrl"])("alt", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 2, ctx_r1.completionDescription$));
  }
}
function CoreCourseModuleCompletionLegacyComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreCourseModuleCompletionLegacyComponent_Conditional_0_Conditional_0_Template, 3, 4, "ion-button", 0)(1, CoreCourseModuleCompletionLegacyComponent_Conditional_0_Conditional_1_Template, 2, 4, "img", 1);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.completion.tracking === 1 ? 0 : 1);
  }
}
/**
 * Component to handle activity completion in sites previous to 3.11.
 * It shows a checkbox with the current status, and allows manually changing the completion if it's allowed.
 *
 * Example usage:
 *
 * <core-course-module-completion-legacy [completion]="module.completiondata" [moduleName]="module.name"
 *     (completionChanged)="completionChanged()"></core-course-module-completion-legacy>
 */
class CoreCourseModuleCompletionLegacyComponent extends _features_course_classes_module_completion__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModuleCompletionBaseComponent {
  constructor() {
    super(...arguments);
    this.completionDescription$ = new rxjs__WEBPACK_IMPORTED_MODULE_7__.BehaviorSubject('');
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.completionObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.MANUAL_COMPLETION_CHANGED, data => {
      if (!this.completion || this.completion.cmid != data.completion.cmid) {
        return;
      }
      this.completion = data.completion;
      this.calculateData();
      this.completionChanged.emit(this.completion);
    });
  }
  /**
   * @inheritdoc
   */
  calculateData() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.completion) {
        return;
      }
      const moduleName = _this.moduleName || '';
      let langKey;
      let image;
      if (_this.completion.tracking === 1 /* CoreCourseModuleCompletionTracking.MANUAL */) {
        if (_this.completion.state === 0 /* CoreCourseModuleCompletionStatus.COMPLETION_INCOMPLETE */) {
          image = 'completion-manual-n';
          langKey = 'core.completion-alt-manual-n';
        } else if (_this.completion.state === 1 /* CoreCourseModuleCompletionStatus.COMPLETION_COMPLETE */) {
          image = 'completion-manual-y';
          langKey = 'core.completion-alt-manual-y';
        }
      } else if (_this.completion.tracking === 2 /* CoreCourseModuleCompletionTracking.AUTOMATIC */) {
        if (_this.completion.state === 0 /* CoreCourseModuleCompletionStatus.COMPLETION_INCOMPLETE */) {
          image = 'completion-auto-n';
          langKey = 'core.completion-alt-auto-n';
        } else if (_this.completion.state === 1 /* CoreCourseModuleCompletionStatus.COMPLETION_COMPLETE */) {
          image = 'completion-auto-y';
          langKey = 'core.completion-alt-auto-y';
        } else if (_this.completion.state === 2 /* CoreCourseModuleCompletionStatus.COMPLETION_COMPLETE_PASS */) {
          image = 'completion-auto-pass';
          langKey = 'core.completion-alt-auto-pass';
        } else if (_this.completion.state === 3 /* CoreCourseModuleCompletionStatus.COMPLETION_COMPLETE_FAIL */) {
          image = 'completion-auto-fail';
          langKey = 'core.completion-alt-auto-fail';
        }
      }
      if (image) {
        if (_this.completion.overrideby && _this.completion.overrideby > 0) {
          image += '-override';
        }
        _this.completionImage = `assets/img/completion/${image}.svg`;
      }
      if (!moduleName || !_this.moduleId || !langKey) {
        return;
      }
      const result = yield _features_filter_services_filter_helper__WEBPACK_IMPORTED_MODULE_2__.CoreFilterHelper.getFiltersAndFormatText(moduleName, "module" /* ContextLevel.MODULE */, _this.moduleId, {
        clean: true,
        singleLine: true,
        shortenLength: 50,
        courseId: _this.completion.courseId
      });
      let translateParams = {
        $a: result.text
      };
      if (_this.completion.overrideby && _this.completion.overrideby > 0) {
        langKey += '-override';
        const profile = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_1__.CoreUser.getProfile(_this.completion.overrideby, _this.completion.courseId, true);
        translateParams = {
          $a: {
            overrideuser: profile.fullname,
            modname: result.text
          }
        };
      }
      _this.completionDescription$.next(_singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant(langKey, translateParams));
    })();
  }
  /**
   * Completion clicked.
   *
   * @param event The click event.
   */
  completionClicked(event) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.completion) {
        return;
      }
      event.stopPropagation();
      event.preventDefault();
      yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_5__.CoreCourseHelper.changeManualCompletion(_this2.completion);
      _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.MANUAL_COMPLETION_CHANGED, {
        completion: _this2.completion
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.completionObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreCourseModuleCompletionLegacyComponent_BaseFactory;
    return function CoreCourseModuleCompletionLegacyComponent_Factory(__ngFactoryType__) {
      return (ɵCoreCourseModuleCompletionLegacyComponent_BaseFactory || (ɵCoreCourseModuleCompletionLegacyComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetInheritedFactory"](CoreCourseModuleCompletionLegacyComponent)))(__ngFactoryType__ || CoreCourseModuleCompletionLegacyComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: CoreCourseModuleCompletionLegacyComponent,
    selectors: [["core-course-module-completion-legacy"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [["fill", "clear", 1, "core-completion-manual", 3, "title"], [1, "core-completion-auto", 3, "src", "alt"], ["fill", "clear", 1, "core-completion-manual", 3, "click", "title"], ["role", "presentation", "alt", "", 3, "src"]],
    template: function CoreCourseModuleCompletionLegacyComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreCourseModuleCompletionLegacyComponent_Conditional_0_Template, 2, 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.completion ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButton, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__.CoreUpdateNonReactiveAttributesDirective, _angular_common__WEBPACK_IMPORTED_MODULE_13__.AsyncPipe],
    styles: ["[_nghost-%COMP%] {\n  display: contents;\n  --size: 20px;\n}\n[_nghost-%COMP%]   img.core-completion-auto[_ngcontent-%COMP%] {\n  margin: 6px;\n}\n[_nghost-%COMP%]   img[_ngcontent-%COMP%] {\n  width: var(--size);\n  max-width: none;\n  vertical-align: middle;\n}\n[_nghost-%COMP%]   ion-button.core-completion-manual[_ngcontent-%COMP%] {\n  --padding-top: 0px;\n  --padding-start: 0px;\n  --padding-end: 0px;\n  --padding-bottom: 0px;\n  --a11y-target-min-size: 32px;\n  width: var(--a11y-target-min-size);\n  height: var(--a11y-target-min-size);\n  min-width: var(--a11y-target-min-size);\n  min-height: var(--a11y-target-min-size);\n  margin: 0px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZS9jb21wb25lbnRzL21vZHVsZS1jb21wbGV0aW9uLWxlZ2FjeS9tb2R1bGUtY29tcGxldGlvbi1sZWdhY3kuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGlCQUFBO0VBQ0EsWUFBQTtBQUNKO0FBQ0k7RUFDSSxXQUFBO0FBQ1I7QUFFSTtFQUNJLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLHNCQUFBO0FBQVI7QUFHSTtFQUNJLGtCQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0EsNEJBQUE7RUFDQSxrQ0FBQTtFQUNBLG1DQUFBO0VBQ0Esc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLFdBQUE7QUFEUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICBkaXNwbGF5OiBjb250ZW50cztcbiAgICAtLXNpemU6IDIwcHg7XG5cbiAgICBpbWcuY29yZS1jb21wbGV0aW9uLWF1dG8ge1xuICAgICAgICBtYXJnaW46IDZweDtcbiAgICB9XG5cbiAgICBpbWcge1xuICAgICAgICB3aWR0aDogdmFyKC0tc2l6ZSk7XG4gICAgICAgIG1heC13aWR0aDogbm9uZTtcbiAgICAgICAgdmVydGljYWwtYWxpZ246IG1pZGRsZTtcbiAgICB9XG5cbiAgICBpb24tYnV0dG9uLmNvcmUtY29tcGxldGlvbi1tYW51YWwge1xuICAgICAgICAtLXBhZGRpbmctdG9wOiAwcHg7XG4gICAgICAgIC0tcGFkZGluZy1zdGFydDogMHB4O1xuICAgICAgICAtLXBhZGRpbmctZW5kOiAwcHg7XG4gICAgICAgIC0tcGFkZGluZy1ib3R0b206IDBweDtcbiAgICAgICAgLS1hMTF5LXRhcmdldC1taW4tc2l6ZTogMzJweDtcbiAgICAgICAgd2lkdGg6IHZhcigtLWExMXktdGFyZ2V0LW1pbi1zaXplKTtcbiAgICAgICAgaGVpZ2h0OiB2YXIoLS1hMTF5LXRhcmdldC1taW4tc2l6ZSk7XG4gICAgICAgIG1pbi13aWR0aDogdmFyKC0tYTExeS10YXJnZXQtbWluLXNpemUpO1xuICAgICAgICBtaW4taGVpZ2h0OiB2YXIoLS1hMTF5LXRhcmdldC1taW4tc2l6ZSk7XG4gICAgICAgIG1hcmdpbjogMHB4O1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_course_components_module-completion-legacy_module-completion-legacy_ts.js.map