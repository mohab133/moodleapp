"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_blog_pages_edit-entry_edit-entry_ts"],{

/***/ 70885
/*!********************************************************!*\
  !*** ./src/addons/blog/pages/edit-entry/edit-entry.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonBlogEditEntryPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_blog_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/blog/constants */ 37184);
/* harmony import */ var _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/blog/services/blog */ 23732);
/* harmony import */ var _addons_blog_services_blog_offline__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/blog/services/blog-offline */ 30270);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _addons_blog_services_blog_sync__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @addons/blog/services/blog-sync */ 85618);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../core/components/combobox/combobox */ 7570);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;




































const _c0 = ["editEntryForm"];
const _c1 = (a0, a1) => ({
  modtype: a0,
  modname: a1
});
const _c2 = a0 => ({
  $a: a0
});
const _c3 = a0 => ({
  coursename: a0
});
function AddonBlogEditEntryPage_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-select-option", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("value", ctx_r1.publishState.site);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 2, "addon.blog.publishtosite"), " ");
  }
}
function AddonBlogEditEntryPage_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-select-option", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("value", ctx_r1.publishState.public);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 2, "addon.blog.publishtoworld"), " ");
  }
}
function AddonBlogEditEntryPage_Conditional_34_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-toggle", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](1, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind2"](2, 4, "addon.blog.associatewithmodule", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](10, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction2"](7, _c1, ctx_r1.associatedModule.modname, ctx_r1.associatedModule.name))))("contextLevel", ctx_r1.moduleContext)("contextInstanceId", ctx_r1.associatedModule.id)("courseId", ctx_r1.associatedModule.course);
  }
}
function AddonBlogEditEntryPage_Conditional_34_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-toggle", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](1, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind2"](2, 4, "addon.blog.associatewithcourse", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](9, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](7, _c3, ctx_r1.associatedCourse.fullname))))("contextLevel", ctx_r1.courseContext)("contextInstanceId", ctx_r1.associatedCourse.id)("courseId", ctx_r1.associatedCourse.id);
  }
}
function AddonBlogEditEntryPage_Conditional_34_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](1, AddonBlogEditEntryPage_Conditional_34_Conditional_8_Conditional_1_Template, 3, 12, "ion-toggle", 17)(2, AddonBlogEditEntryPage_Conditional_34_Conditional_8_Conditional_2_Template, 3, 11, "ion-toggle", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.associatedModule ? 1 : ctx_r1.associatedCourse ? 2 : -1);
  }
}
function AddonBlogEditEntryPage_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("click", function AddonBlogEditEntryPage_Conditional_34_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.toggleAssociations());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](3, "ion-label")(4, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](7, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](8, AddonBlogEditEntryPage_Conditional_34_Conditional_8_Template, 3, 1, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵclassProp"]("expandable-status-icon-expanded", ctx_r1.associationsExpanded);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](1, 8, ctx_r1.associationsExpanded ? "core.collapse" : "core.expand"))("aria-expanded", ctx_r1.associationsExpanded);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("name", ctx_r1.associationsExpanded ? "fas-chevron-down" : "fas-chevron-right");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](6, 10, "addon.blog.associations"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.associationsExpanded ? 8 : -1);
  }
}
class AddonBlogEditEntryPage {
  constructor() {
    this.formElement = _angular_core__WEBPACK_IMPORTED_MODULE_5__.viewChild.required('editEntryForm');
    this.publishState = _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogPublishState;
    this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroup({
      subject: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl('', {
        nonNullable: true,
        validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required]
      }),
      summary: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl('', {
        nonNullable: true,
        validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required]
      }),
      publishState: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(_addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogPublishState.site, {
        nonNullable: true,
        validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required]
      }),
      associateWithCourse: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(false, {
        nonNullable: true,
        validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required]
      }),
      associateWithModule: new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(false, {
        nonNullable: true,
        validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required]
      })
    });
    this.loaded = false;
    this.maxFiles = 99;
    this.initialFiles = [];
    this.files = [];
    this.associationsExpanded = false;
    this.moduleContext = "module" /* ContextLevel.MODULE */;
    this.courseContext = "course" /* ContextLevel.COURSE */;
    this.contextLevel = "system" /* ContextLevel.SYSTEM */;
    this.contextInstanceId = 0;
    this.component = _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogProvider.COMPONENT;
    this.forceLeave = false;
    this.isOfflineEntry = false;
    this.blogLevel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.signal)(4 /* CoreSiteBlogLevel.BLOG_SITE_LEVEL */, ...(ngDevMode ? [{
      debugName: "blogLevel"
    }] : []));
    this.isUserLevel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.computed)(() => this.blogLevel() === 1 /* CoreSiteBlogLevel.BLOG_USER_LEVEL */, ...(ngDevMode ? [{
      debugName: "isUserLevel"
    }] : []));
    this.isGlobalLevel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.computed)(() => this.blogLevel() === 5 /* CoreSiteBlogLevel.BLOG_GLOBAL_LEVEL */, ...(ngDevMode ? [{
      debugName: "isGlobalLevel"
    }] : []));
  }
  /**
   * Gives if the form is not pristine. (only for existing entries)
   *
   * @returns Data has changed or not.
   */
  get hasDataChangedForEdit() {
    const form = this.form.controls;
    return form.summary.value !== this.entry?.summary || form.subject.value !== this.entry?.subject || form.publishState.value !== this.entry?.publishstate || _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.areFileListDifferent(this.files, this.initialFiles) || form.associateWithModule.value !== (this.entry?.moduleid !== 0) || form.associateWithCourse.value !== (this.entry?.courseid !== 0);
  }
  /**
   * Gives if the form is not pristine. (only for new entries)
   *
   * @returns Data has changed or not.
   */
  get hasDataChangedForNewEntry() {
    const form = this.form.controls;
    return form.subject.value !== '' || form.summary.value !== '' || form.publishState.value !== _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogPublishState.site || _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.areFileListDifferent(this.files, this.initialFiles);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_18__.CoreSites.getSite();
      const isEditingEnabled = yield _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlog.isEditingEnabled();
      if (!site || !isEditingEnabled) {
        return _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.back();
      }
      const blogLevel = Number(yield site.getConfig('bloglevel'));
      _this.blogLevel.set(isNaN(blogLevel) ? 4 /* CoreSiteBlogLevel.BLOG_SITE_LEVEL */ : blogLevel);
      if (_this.isUserLevel()) {
        _this.form.controls.publishState.setValue(_addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogPublishState.draft);
      }
      const entryId = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteParam('id');
      const lastModified = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteNumberParam('lastModified');
      const filters = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteParam('filters');
      const courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteNumberParam('courseId');
      const cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteNumberParam('cmId');
      _this.userId = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteNumberParam('userId');
      _this.siteHomeId = _services_sites__WEBPACK_IMPORTED_MODULE_18__.CoreSites.getCurrentSiteHomeId();
      _this.isOfflineEntry = entryId?.startsWith('new-') ?? false;
      const entryIdParsed = Number(entryId);
      if (entryIdParsed === 0) {
        _this.loaded = true;
        try {
          if (cmId) {
            _this.modId = cmId;
            _this.form.controls.associateWithModule.setValue(true);
            _this.associatedModule = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.getModule(_this.modId);
          }
          if (courseId) {
            _this.courseId = courseId;
            _this.form.controls.associateWithCourse.setValue(true);
            const {
              course
            } = yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_12__.CoreCourseHelper.getCourse(_this.courseId);
            _this.associatedCourse = course;
          }
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
            default: 'Error getting associations, they may not be displayed correctly.'
          });
        }
        return;
      }
      try {
        yield _addons_blog_services_blog_sync__WEBPACK_IMPORTED_MODULE_8__.AddonBlogSync.waitForSync(_addons_blog_constants__WEBPACK_IMPORTED_MODULE_2__.ADDON_BLOG_SYNC_ID);
        if (!_this.isOfflineEntry) {
          const onlineEntryParams = {
            filters,
            lastModified,
            entryId: entryIdParsed
          };
          const offlineContent = yield _this.getFormattedBlogOfflineEntry({
            id: entryIdParsed
          }, onlineEntryParams);
          _this.entry = offlineContent ?? (yield _this.getEntry(onlineEntryParams, false));
        } else {
          _this.entry = yield _this.getFormattedBlogOfflineEntry({
            created: Number(entryId?.slice(4))
          });
          if (!_this.entry) {
            throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_10__.CoreError('This offline entry no longer exists.');
          }
        }
        _this.files = [...(_this.entry.attachmentfiles ?? [])];
        _this.initialFiles = [..._this.files];
        _services_sync__WEBPACK_IMPORTED_MODULE_19__.CoreSync.blockOperation(_addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogProvider.COMPONENT, _this.entry.id ?? _this.entry.created);
        _this.courseId = _this.courseId || _this.entry.courseid;
        _this.modId = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteNumberParam('cmId') || _this.entry.coursemoduleid;
        if (_this.courseId) {
          _this.form.controls.associateWithCourse.setValue(true);
          const {
            course
          } = yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_12__.CoreCourseHelper.getCourse(_this.courseId);
          _this.associatedCourse = course;
        }
        if (_this.modId) {
          _this.form.controls.associateWithModule.setValue(true);
          _this.associatedModule = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.getModule(_this.modId);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
          default: 'Error retrieving data.'
        });
        _this.forceLeave = true;
        _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.back();
        return;
      }
      _this.form.setValue({
        subject: _this.entry.subject,
        summary: _services_file_helper__WEBPACK_IMPORTED_MODULE_23__.CoreFileHelper.replacePluginfileUrls(_this.entry.summary, _this.entry.summaryfiles),
        publishState: _this.entry?.publishstate ?? _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogPublishState.draft,
        associateWithCourse: _this.form.controls.associateWithCourse.value,
        associateWithModule: _this.form.controls.associateWithModule.value
      });
      _this.calculateContext();
      _this.loaded = true;
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    if (!this.entry) {
      return;
    }
    _services_sync__WEBPACK_IMPORTED_MODULE_19__.CoreSync.unblockOperation(_addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlogProvider.COMPONENT, this.entry.id ?? this.entry.created);
  }
  /**
   * Retrieves blog entry.
   *
   * @param params Params to get the entry.
   * @param filter Whether to obtain the data filtered or not. If filter=true it will always return cached data.
   * @returns Blog entry.
   */
  getEntry(_x) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (params, filter = false) {
      try {
        const {
          entries
        } = yield _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlog.getEntries({
          entryid: params.entryId
        }, {
          readingStrategy: filter ? 0 /* CoreSitesReadingStrategy.ONLY_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
          filter
        });
        const selectedEntry = entries.find(entry => entry.id === params.entryId);
        if (!selectedEntry) {
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_10__.CoreError('Entry not found');
        }
        if (params.filters && params.lastModified && selectedEntry.lastmodified < params.lastModified) {
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_10__.CoreError('Entry is outdated');
        }
        return selectedEntry;
      } catch (error) {
        if (!params.filters || _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_20__.CoreWSError.isWebServiceError(error)) {
          // Cannot get the entry, reject.
          throw error;
        }
        const updatedEntries = yield _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlog.getEntries(params.filters, {
          readingStrategy: filter ? 0 /* CoreSitesReadingStrategy.ONLY_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
          filter
        });
        const entry = updatedEntries.entries.find(entry => entry.id === params.entryId);
        if (!entry) {
          throw error;
        }
        return entry;
      }
    }).apply(this, arguments);
  }
  /**
   * Calculate context level and context instance.
   */
  calculateContext() {
    // Calculate the context level.
    if (this.userId && !this.courseId && !this.modId) {
      this.contextLevel = "user" /* ContextLevel.USER */;
      this.contextInstanceId = this.userId;
    } else if (this.courseId && this.courseId != this.siteHomeId) {
      this.contextLevel = "course" /* ContextLevel.COURSE */;
      this.contextInstanceId = this.courseId;
    } else {
      this.contextLevel = "system" /* ContextLevel.SYSTEM */;
      this.contextInstanceId = 0;
    }
  }
  /**
   * Update or create entry.
   *
   * @returns Promise resolved when done.
   */
  save() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        summary,
        subject,
        publishState
      } = _this2.form.value;
      if (!subject || !summary || !publishState) {
        return;
      }
      const loading = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_15__.CoreLoadings.show('core.sending', true);
      if (_this2.entry?.id) {
        try {
          if (!_services_network__WEBPACK_IMPORTED_MODULE_17__.CoreNetwork.isOnline()) {
            const attachmentsId = yield _this2.uploadOrStoreFiles({
              entryId: _this2.entry.id
            });
            return yield _this2.saveEntry({
              attachmentsId
            });
          }
          if (!_features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.areFileListDifferent(_this2.files, _this2.initialFiles)) {
            return yield _this2.saveEntry({});
          }
          const {
            attachmentsid
          } = yield _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlog.prepareEntryForEdition({
            entryid: _this2.entry.id
          });
          const lastModified = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteNumberParam('lastModified');
          const filters = _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.getRouteParam('filters');
          const entry = _this2.entry && 'attachment' in _this2.entry ? _this2.entry : yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__.CorePromiseUtils.ignoreErrors(_this2.getEntry({
            filters,
            lastModified,
            entryId: _this2.entry.id
          }, true));
          const removedFiles = _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.getFilesToDelete(entry?.attachmentfiles ?? [], _this2.files);
          if (removedFiles.length) {
            yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.deleteDraftFiles(attachmentsid, removedFiles);
          }
          yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.uploadFiles(attachmentsid, _this2.files);
          return yield _this2.saveEntry({
            attachmentsId: attachmentsid
          });
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_20__.CoreWSError.isWebServiceError(error)) {
            // It's a WebService error, the user cannot send the message so don't store it.
            _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
              default: 'Error updating entry.'
            });
            return;
          }
          const attachmentsId = yield _this2.uploadOrStoreFiles({
            entryId: _this2.entry.id,
            forceStorage: true
          });
          return yield _this2.saveEntry({
            attachmentsId,
            forceOffline: true
          });
        } finally {
          yield loading.dismiss();
        }
      }
      const created = _this2.entry?.created ?? _static_time__WEBPACK_IMPORTED_MODULE_24__.CoreTime.timestamp();
      try {
        if (!_this2.files.length) {
          return yield _this2.saveEntry({
            created
          });
        }
        const attachmentsId = yield _this2.uploadOrStoreFiles({
          created
        });
        yield _this2.saveEntry({
          created,
          attachmentsId
        });
      } catch (error) {
        if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_20__.CoreWSError.isWebServiceError(error)) {
          // It's a WebService error, the user cannot send the message so don't store it.
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.showError(error, {
            default: 'Error creating entry.'
          });
          return;
        }
        const attachmentsId = yield _this2.uploadOrStoreFiles({
          created,
          forceStorage: true
        });
        return yield _this2.saveEntry({
          attachmentsId,
          forceOffline: true
        });
      } finally {
        yield loading.dismiss();
      }
    })();
  }
  /**
   * Upload or store locally files.
   *
   * @param param Folder where files will be located.
   * @returns folder where files will be located.
   */
  uploadOrStoreFiles(param) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_services_network__WEBPACK_IMPORTED_MODULE_17__.CoreNetwork.isOnline() && !param.forceStorage) {
        return yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.uploadOrReuploadFiles(_this3.files, _this3.component);
      }
      const folder = 'entryId' in param ? {
        id: param.entryId
      } : {
        created: param.created
      };
      const folderPath = yield _addons_blog_services_blog_offline__WEBPACK_IMPORTED_MODULE_4__.AddonBlogOffline.getOfflineEntryFilesFolderPath(folder);
      return yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_14__.CoreFileUploader.storeFilesToUpload(folderPath, _this3.files);
    })();
  }
  /**
   * Expand or collapse associations.
   */
  toggleAssociations() {
    this.associationsExpanded = !this.associationsExpanded;
  }
  /**
   * Check if the user can leave the view. If there are changes to be saved, it will ask for confirm.
   *
   * @returns Promise resolved with true if can leave the view, rejected otherwise.
   */
  canLeave() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.forceLeave) {
        return true;
      }
      if (!_this4.entry && _this4.hasDataChangedForNewEntry || _this4.entry && _this4.hasDataChangedForEdit) {
        // Modified, confirm user wants to go back.
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_26__.CoreAlerts.confirmLeaveWithChanges();
      }
      _static_form__WEBPACK_IMPORTED_MODULE_22__.CoreForms.triggerFormCancelledEvent(_this4.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_18__.CoreSites.getCurrentSiteId());
      return true;
    })();
  }
  /**
   * Create or update entry.
   *
   * @param params Creation date and attachments ID.
   * @returns Promise resolved when done.
   */
  saveEntry(params) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        summary,
        subject,
        publishState
      } = _this5.form.value;
      if (!summary || !subject || !publishState) {
        return;
      }
      const options = [{
        name: 'publishstate',
        value: publishState
      }, {
        name: 'courseassoc',
        value: _this5.form.controls.associateWithCourse.value && _this5.courseId ? _this5.courseId : 0
      }, {
        name: 'modassoc',
        value: _this5.form.controls.associateWithModule.value && _this5.modId ? _this5.modId : 0
      }];
      if (params.attachmentsId) {
        options.push({
          name: 'attachmentsid',
          value: params.attachmentsId
        });
      }
      if (!_this5.entry?.id) {
        yield _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlog.addEntry({
          subject,
          summary: _services_file_helper__WEBPACK_IMPORTED_MODULE_23__.CoreFileHelper.restorePluginfileUrls(summary, _this5.entry?.summaryfiles ?? []),
          summaryformat: _static_text__WEBPACK_IMPORTED_MODULE_27__.DEFAULT_TEXT_FORMAT,
          options,
          created: params.created ?? _static_time__WEBPACK_IMPORTED_MODULE_24__.CoreTime.timestamp(),
          forceOffline: params.forceOffline
        });
      } else {
        yield _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlog.updateEntry({
          subject,
          summary: _services_file_helper__WEBPACK_IMPORTED_MODULE_23__.CoreFileHelper.restorePluginfileUrls(summary, _this5.entry?.summaryfiles ?? []),
          summaryformat: _static_text__WEBPACK_IMPORTED_MODULE_27__.DEFAULT_TEXT_FORMAT,
          options,
          forceOffline: params.forceOffline,
          entryid: _this5.entry.id,
          created: _this5.entry.created
        });
      }
      _static_events__WEBPACK_IMPORTED_MODULE_21__.CoreEvents.trigger(_addons_blog_constants__WEBPACK_IMPORTED_MODULE_2__.ADDON_BLOG_ENTRY_UPDATED);
      _this5.forceLeave = true;
      _static_form__WEBPACK_IMPORTED_MODULE_22__.CoreForms.triggerFormSubmittedEvent(_this5.formElement(), true, _services_sites__WEBPACK_IMPORTED_MODULE_18__.CoreSites.getCurrentSiteId());
      return _services_navigator__WEBPACK_IMPORTED_MODULE_16__.CoreNavigator.back();
    })();
  }
  /**
   * Retrieves a formatted blog offline entry.
   *
   * @param params Entry creation date or entry ID.
   * @param onlineEntryParams When editing an online entry, the params to obtain it.
   * @returns Formatted entry.
   */
  getFormattedBlogOfflineEntry(params, onlineEntryParams) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const entryRecord = yield _addons_blog_services_blog_offline__WEBPACK_IMPORTED_MODULE_4__.AddonBlogOffline.getOfflineEntry(params);
      if (!entryRecord) {
        return;
      }
      const onlineEntry = onlineEntryParams ? yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_25__.CorePromiseUtils.ignoreErrors(_this6.getEntry(onlineEntryParams, true)) : undefined;
      return yield _addons_blog_services_blog__WEBPACK_IMPORTED_MODULE_3__.AddonBlog.formatOfflineEntry(entryRecord, onlineEntry);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonBlogEditEntryPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonBlogEditEntryPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵdefineComponent"]({
    type: AddonBlogEditEntryPage,
    selectors: [["addon-blog-edit-entry"]],
    viewQuery: function AddonBlogEditEntryPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵqueryAdvance"]();
      }
    },
    decls: 39,
    vars: 52,
    consts: [["editEntryForm", ""], ["slot", "start"], [3, "text"], ["slot", "end"], [3, "hideUntil"], [3, "formGroup"], ["labelPlacement", "stacked", "formControlName", "subject", "type", "text", "name", "title", 3, "placeholder", "label"], ["position", "stacked", "for", "addon_blog_entry_body"], ["name", "addon_blog_entry_body", 3, "control", "placeholder", "componentId", "autoSave", "contextInstanceId", "contextLevel", "elementId"], ["lines", "none"], ["name", "addon_blog_publish_to", "formControlName", "publishState", 3, "label"], [1, "core-select-option-title", 3, "value"], [3, "files", "maxSubmissions", "maxSize", "component", "allowOffline", "componentId"], ["expand", "block", 1, "ion-margin", 3, "click", "ariaLabel", "disabled"], ["button", "", "aria-controls", "addon-blog-associations", 1, "divider", "section", 3, "click", "detail"], ["flip-rtl", "", "slot", "start", 1, "expandable-status-icon", 3, "name"], ["id", "addon-blog-associations"], ["formControlName", "associateWithModule"], ["formControlName", "associateWithCourse"], [3, "text", "contextLevel", "contextInstanceId", "courseId"]],
    template: function AddonBlogEditEntryPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](9, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](10, "ion-content")(11, "core-loading", 4)(12, "form", 5, 0)(14, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](15, "ion-input", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](17, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](18, "ion-item")(19, "ion-label", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](20);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](22, "core-rich-text-editor", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](23, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](25, "ion-item", 9)(26, "core-combobox", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](27, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](28, "ion-select-option", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](29);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](30, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](31, AddonBlogEditEntryPage_Conditional_31_Template, 3, 4, "ion-select-option", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](32, AddonBlogEditEntryPage_Conditional_32_Template, 3, 4, "ion-select-option", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](33, "core-attachments", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](34, AddonBlogEditEntryPage_Conditional_34_Template, 9, 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](35, "ion-button", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](36, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("click", function AddonBlogEditEntryPage_Template_ion_button_click_35_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx.save());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](37);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](38, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](4, 30, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx.entry ? ctx.entry.subject : _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](8, 32, "addon.blog.addnewentry"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("formGroup", ctx.form);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](16, 34, "addon.blog.entrytitle"))("label", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](17, 36, "addon.blog.entrytitle"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](21, 38, "addon.blog.entrybody"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("control", ctx.form.controls.summary)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](23, 40, "addon.blog.entrybody"))("componentId", ctx.component)("autoSave", true)("contextInstanceId", ctx.contextInstanceId)("contextLevel", ctx.contextLevel)("elementId", (ctx.entry == null ? null : ctx.entry.id) ?? "new_entry");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](24, 42, "addon.blog.entrybody"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](27, 44, "addon.blog.publishto"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("value", ctx.publishState.draft);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](30, 46, "addon.blog.publishtonoone"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](!ctx.isUserLevel() ? 31 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.isGlobalLevel() ? 32 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("files", ctx.files)("maxSubmissions", ctx.maxFiles)("maxSize", 0)("component", ctx.component)("allowOffline", true)("componentId", (ctx.entry == null ? null : ctx.entry.id) ?? 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.associatedCourse || ctx.associatedModule ? 34 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](36, 48, "core.save"))("disabled", ctx.form.invalid || ctx.entry && !ctx.hasDataChangedForEdit);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](38, 50, "core.save"), " ");
      }
    },
    dependencies: [_features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_13__.CoreEditorRichTextEditorComponent, _core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControlName, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_30__.CoreAttachmentsComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_31__.CoreLoadingComponent, _core_components_combobox_combobox__WEBPACK_IMPORTED_MODULE_32__.CoreComboboxComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_33__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_34__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_35__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_36__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_37__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_blog_pages_edit-entry_edit-entry_ts.js.map