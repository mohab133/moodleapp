"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_services_siteplugins-init_ts"],{

/***/ 4007
/*!***********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/assign-feedback-handler.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsAssignFeedbackHandler: () => (/* binding */ CoreSitePluginsAssignFeedbackHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_assign_services_handlers_default_feedback__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/assign/services/handlers/default-feedback */ 3379);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);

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


/**
 * Handler to display an assign feedback site plugin.
 */
class CoreSitePluginsAssignFeedbackHandler extends _addons_mod_assign_services_handlers_default_feedback__WEBPACK_IMPORTED_MODULE_1__.AddonModAssignDefaultFeedbackHandler {
  constructor(name, type, prefix) {
    super();
    this.name = name;
    this.type = type;
    this.prefix = prefix;
  }
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreSitePluginsAssignFeedbackComponent
      } = yield __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/assign-feedback/assign-feedback */ 88646));
      return CoreSitePluginsAssignFeedbackComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getPluginName(plugin) {
    // Check if there's a translated string for the plugin.
    const translationId = `${this.prefix}pluginname`;
    const translation = _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant(translationId);
    if (translationId != translation) {
      // Translation found, use it.
      return translation;
    }
    // Fallback to WS string.
    return plugin.name;
  }
}

/***/ },

/***/ 4900
/*!*************************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/assign-submission-handler.ts ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsAssignSubmissionHandler: () => (/* binding */ CoreSitePluginsAssignSubmissionHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_mod_assign_services_handlers_default_submission__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/mod/assign/services/handlers/default-submission */ 81672);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);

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


/**
 * Handler to display an assign submission site plugin.
 */
class CoreSitePluginsAssignSubmissionHandler extends _addons_mod_assign_services_handlers_default_submission__WEBPACK_IMPORTED_MODULE_1__.AddonModAssignDefaultSubmissionHandler {
  constructor(name, type, prefix) {
    super();
    this.name = name;
    this.type = type;
    this.prefix = prefix;
  }
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreSitePluginsAssignSubmissionComponent
      } = yield __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/assign-submission/assign-submission */ 72918));
      return CoreSitePluginsAssignSubmissionComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getPluginName(plugin) {
    // Check if there's a translated string for the plugin.
    const translationId = `${this.prefix}pluginname`;
    const translation = _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant(translationId);
    if (translationId != translation) {
      // Translation found, use it.
      return translation;
    }
    // Fallback to WS string.
    return plugin.name;
  }
}

/***/ },

/***/ 64161
/*!************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/base-handler.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsBaseHandler: () => (/* binding */ CoreSitePluginsBaseHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);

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
/**
 * Super class for handlers for site plugins.
 */
class CoreSitePluginsBaseHandler {
  constructor(name) {
    this.name = name;
  }
  /**
   * @inheritdoc
   */
  isEnabled() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return true;
    })();
  }
}

/***/ },

/***/ 84309
/*!*************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/block-handler.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsBlockHandler: () => (/* binding */ CoreSitePluginsBlockHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/block/services/block-delegate */ 87126);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./base-handler */ 64161);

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




/**
 * Handler to support a block using a site plugin.
 */
class CoreSitePluginsBlockHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsBaseHandler {
  constructor(name, title, blockName, handlerSchema, initResult) {
    super(name);
    this.title = title;
    this.blockName = blockName;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_3__.CoreLogger.getInstance('CoreSitePluginsBlockHandler');
  }
  /**
   * @inheritdoc
   */
  getDisplayData(block, contextLevel, instanceId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const className = _this.handlerSchema.displaydata?.class || `block_${block.name}`;
      let component;
      if (_this.handlerSchema.displaydata?.type === 'title') {
        const {
          CoreSitePluginsOnlyTitleBlockComponent
        } = yield Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_core_features_siteplugins_components_only-title-block_only-title-block_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/only-title-block/only-title-block */ 74786));
        component = CoreSitePluginsOnlyTitleBlockComponent;
      } else if (_this.handlerSchema.displaydata?.type === 'prerendered') {
        const {
          CoreBlockPreRenderedComponent
        } = yield __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! @features/block/components/pre-rendered-block/pre-rendered-block */ 2638));
        component = CoreBlockPreRenderedComponent;
      } else if (_this.handlerSchema.fallback && !_this.handlerSchema.method) {
        // Try to use the fallback block.
        const originalName = block.name;
        block.name = _this.handlerSchema.fallback;
        try {
          const displayData = yield _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_2__.CoreBlockDelegate.getBlockDisplayData(block, contextLevel, instanceId);
          if (!displayData) {
            throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Cannot get display data for fallback block.');
          }
          _this.logger.debug(`Using fallback "${_this.handlerSchema.fallback}" for block "${originalName}"`);
          component = displayData.component;
        } catch (error) {
          _this.logger.error(`Error using fallback "${_this.handlerSchema.fallback}" for block "${originalName}", ` + 'maybe it doesn\'t exist or isn\'t enabled.', error);
          throw error;
        }
      } else {
        const {
          CoreSitePluginsBlockComponent
        } = yield __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/block/block */ 26766));
        component = CoreSitePluginsBlockComponent;
      }
      return {
        title: _this.title,
        class: className,
        component
      };
    })();
  }
}

/***/ },

/***/ 86575
/*!*********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/course-format-handler.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCourseFormatHandler: () => (/* binding */ CoreSitePluginsCourseFormatHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./base-handler */ 64161);
/* harmony import */ var _components_course_format_course_format__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/course-format/course-format */ 46254);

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


/**
 * Handler to support a course format using a site plugin.
 */
class CoreSitePluginsCourseFormatHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_1__.CoreSitePluginsBaseHandler {
  constructor(name, format, handlerSchema) {
    super(name);
    this.format = format;
    this.handlerSchema = handlerSchema;
  }
  /**
   * @inheritdoc
   */
  canViewAllSections() {
    return this.handlerSchema.canviewallsections ?? true;
  }
  /**
   * @inheritdoc
   */
  displayCourseIndex() {
    // Use displaysectionselector while is not completely deprecated.
    return this.handlerSchema.displaycourseindex ?? true;
  }
  /**
   * @inheritdoc
   */
  getCourseFormatComponent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.handlerSchema.method) {
        return _components_course_format_course_format__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsCourseFormatComponent;
      }
    })();
  }
}

/***/ },

/***/ 72277
/*!*********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/course-option-handler.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsCourseOptionHandler: () => (/* binding */ CoreSitePluginsCourseOptionHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./base-handler */ 64161);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/promised-value */ 25124);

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




/**
 * Handler to display a site plugin in course options.
 */
class CoreSitePluginsCourseOptionHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_3__.CoreSitePluginsBaseHandler {
  constructor(name, title, plugin, handlerSchema, initResult) {
    super(name);
    this.title = title;
    this.plugin = plugin;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.priority = handlerSchema.priority || 0;
    this.isMenuHandler = !!handlerSchema.ismenuhandler;
  }
  /**
   * @inheritdoc
   */
  isEnabledForCourse(courseId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Wait for "init" result to be updated.
      if (_this.updatingDefer) {
        yield _this.updatingDefer;
      }
      return _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_2__.CoreSitePlugins.isHandlerEnabledForCourse(courseId, _this.handlerSchema.restricttoenrolledcourses, _this.initResult?.restrict);
    })();
  }
  /**
   * @inheritdoc
   */
  getDisplayData() {
    return {
      title: this.title,
      class: this.handlerSchema.displaydata?.class,
      page: `siteplugins/${this.name}`,
      pageParams: {}
    };
  }
  /**
   * @inheritdoc
   */
  getMenuDisplayData(course) {
    const args = {
      courseid: course.id
    };
    const hash = ts_md5__WEBPACK_IMPORTED_MODULE_1__.Md5.hashAsciiStr(JSON.stringify(args));
    return {
      title: this.title,
      class: this.handlerSchema.displaydata?.class,
      icon: this.handlerSchema.displaydata?.icon || '',
      page: `siteplugins/content/${this.plugin.component}/${this.handlerSchema.method}/${hash}`,
      pageParams: {
        title: this.title,
        args,
        initResult: this.initResult,
        ptrEnabled: this.handlerSchema.ptrenabled,
        contextLevel: 'course',
        contextInstanceId: course.id
      }
    };
  }
  /**
   * @inheritdoc
   */
  prefetch(course) {
    const args = {
      courseid: course.id
    };
    const component = this.plugin.component;
    return _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_2__.CoreSitePlugins.prefetchFunctions(component, args, this.handlerSchema, course.id, undefined, true);
  }
  /**
   * Set init result.
   *
   * @param result Result to set.
   */
  setInitResult(result) {
    this.initResult = result;
    this.updatingDefer?.resolve();
    delete this.updatingDefer;
  }
  /**
   * Mark init being updated.
   */
  updatingInit() {
    this.updatingDefer = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_4__.CorePromisedValue();
  }
}

/***/ },

/***/ 40892
/*!*************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/enrol-handler.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsEnrolHandler: () => (/* binding */ CoreSitePluginsEnrolHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./base-handler */ 64161);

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


/**
 * Handler to support a enrol using a site plugin.
 */
class CoreSitePluginsEnrolHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsBaseHandler {
  constructor(name, type, enrolmentAction, handlerSchema, initResult) {
    super(name);
    this.type = type;
    this.enrolmentAction = enrolmentAction;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_1__.CoreLogger.getInstance('CoreSitePluginsEnrolHandler');
  }
  /**
   * @inheritdoc
   */
  getInfoIcons() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _this.handlerSchema.infoIcons ?? [];
    })();
  }
  /**
   * @inheritdoc
   */
  invalidate() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {})();
  } // To be overridden.
  /**
   * @inheritdoc
   */
  enrol() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // To be overridden.
      return false;
    })();
  }
  /**
   * @inheritdoc
   */
  canAccess() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // To be overridden.
      return {
        canAccess: false
      };
    })();
  }
  /**
   * @inheritdoc
   */
  validateAccess() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // To be overridden.
      return false;
    })();
  }
}

/***/ },

/***/ 50443
/*!*****************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/main-menu-handler.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsMainMenuHandler: () => (/* binding */ CoreSitePluginsMainMenuHandler)
/* harmony export */ });
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./base-handler */ 64161);
/* harmony import */ var _features_siteplugins_components_more_item_more_item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/siteplugins/components/more-item/more-item */ 16214);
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


/**
 * Handler to display a site plugin in the main menu.
 */
class CoreSitePluginsMainMenuHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_0__.CoreSitePluginsBaseHandler {
  constructor(name, title, plugin, handlerSchema, initResult) {
    super(name);
    this.title = title;
    this.plugin = plugin;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.priority = handlerSchema.priority || 0;
  }
  /**
   * @inheritdoc
   */
  getDisplayData() {
    if (this.handlerSchema.displayinline) {
      return {
        component: _features_siteplugins_components_more_item_more_item__WEBPACK_IMPORTED_MODULE_1__.CoreSitePluginsMoreItemComponent,
        componentData: {
          component: this.plugin.component,
          method: this.handlerSchema.method,
          initResult: this.initResult
        }
      };
    }
    return {
      title: this.title,
      icon: this.handlerSchema.displaydata?.icon || 'fas-question',
      class: this.handlerSchema.displaydata?.class,
      page: `siteplugins/content/${this.plugin.component}/${this.handlerSchema.method}/0`,
      pageParams: {
        title: this.title,
        initResult: this.initResult,
        ptrEnabled: this.handlerSchema.ptrenabled
      },
      onlyInMore: true
    };
  }
}

/***/ },

/***/ 93525
/*!**********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/main-menu-home-handler.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsMainMenuHomeHandler: () => (/* binding */ CoreSitePluginsMainMenuHomeHandler)
/* harmony export */ });
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./base-handler */ 64161);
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

/**
 * Handler to display a site plugin in the main menu.
 */
class CoreSitePluginsMainMenuHomeHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_0__.CoreSitePluginsBaseHandler {
  constructor(name, title, plugin, handlerSchema, initResult) {
    super(name);
    this.title = title;
    this.plugin = plugin;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.priority = handlerSchema.priority || 0;
  }
  /**
   * @inheritdoc
   */
  getDisplayData() {
    return {
      title: this.title,
      class: this.handlerSchema.displaydata?.class,
      page: `siteplugins/homecontent/${this.plugin.component}/${this.handlerSchema.method}`,
      pageParams: {
        title: this.title,
        initResult: this.initResult,
        ptrEnabled: this.handlerSchema.ptrenabled
      }
    };
  }
}

/***/ },

/***/ 76139
/*!**********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/message-output-handler.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsMessageOutputHandler: () => (/* binding */ CoreSitePluginsMessageOutputHandler)
/* harmony export */ });
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./base-handler */ 64161);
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

/**
 * Handler to display a message output settings option.
 */
class CoreSitePluginsMessageOutputHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_0__.CoreSitePluginsBaseHandler {
  constructor(name, processorName, title, plugin, handlerSchema, initResult) {
    super(name);
    this.processorName = processorName;
    this.title = title;
    this.plugin = plugin;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
  }
  /**
   * @inheritdoc
   */
  getDisplayData() {
    return {
      priority: this.handlerSchema.priority || 0,
      label: this.title,
      icon: this.handlerSchema.displaydata?.icon || 'fas-question',
      page: `siteplugins/content/${this.plugin.component}/${this.handlerSchema.method}/0`,
      pageParams: {
        title: this.title,
        initResult: this.initResult,
        ptrEnabled: this.handlerSchema.ptrenabled
      }
    };
  }
}

/***/ },

/***/ 25636
/*!**************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/module-handler.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsModuleHandler: () => (/* binding */ CoreSitePluginsModuleHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course-module-helper */ 95384);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_siteplugins_constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/siteplugins/constants */ 57085);
/* harmony import */ var _features_course_classes_module_base_handler__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/classes/module-base-handler */ 43130);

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









/**
 * Handler to support a module using a site plugin.
 */
class CoreSitePluginsModuleHandler extends _features_course_classes_module_base_handler__WEBPACK_IMPORTED_MODULE_9__.CoreModuleHandlerBase {
  constructor(name, modName, plugin, handlerSchema, initResult) {
    super();
    this.name = name;
    this.modName = modName;
    this.plugin = plugin;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_5__.CoreLogger.getInstance('CoreSitePluginsModuleHandler');
    this.supportedFeatures = handlerSchema.supportedfeatures;
    if (initResult?.jsResult && initResult.jsResult.supportsFeature) {
      // The init result defines a function to check if a feature is supported, use it.
      this.supportsFeature = feature => initResult.jsResult.supportsFeature(feature);
    }
  }
  /**
   * @inheritdoc
   */
  getData(module, courseId, sectionId, forCoursePage) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const icon = module.modicon || _this.handlerSchema.displaydata?.icon; // Prioritize theme icon over handler icon.
      if (_this.shouldOnlyDisplayDescription(module, forCoursePage)) {
        const title = module.description;
        module.description = '';
        return {
          icon: _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleHelper.getModuleIconSrc(module.modname, icon),
          title: title || '',
          a11yTitle: '',
          class: _this.handlerSchema.displaydata?.class
        };
      }
      const hasOffline = !!(_this.handlerSchema.offlinefunctions && Object.keys(_this.handlerSchema.offlinefunctions).length);
      const showDowloadButton = _this.handlerSchema.downloadbutton;
      const handlerData = {
        title: module.name,
        icon: _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleHelper.getModuleIconSrc(module.modname, icon),
        class: _this.handlerSchema.displaydata?.class,
        showDownloadButton: showDowloadButton !== undefined ? showDowloadButton : hasOffline,
        hasCustomCmListItem: _this.handlerSchema.hascustomcmlistitem ?? false
      };
      if (_this.handlerSchema.method) {
        // There is a method, add an action.
        handlerData.action = /*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (event, module, courseId, options) {
            event.preventDefault();
            event.stopPropagation();
            yield _this.openActivityPage(module, courseId, options);
          });
          return function (_x, _x2, _x3, _x4) {
            return _ref.apply(this, arguments);
          };
        }();
      }
      if (forCoursePage && _this.handlerSchema.coursepagemethod && !_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_2__.CoreCourseHelper.isModuleStealth(module)) {
        // Call the method to get the course page template.
        const method = _this.handlerSchema.coursepagemethod;
        _this.loadCoursePageTemplate(module, courseId, handlerData, method);
        // Allow updating the data via event.
        _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_features_siteplugins_constants__WEBPACK_IMPORTED_MODULE_8__.CORE_SITE_PLUGINS_UPDATE_COURSE_CONTENT, data => {
          if (data.cmId === module.id) {
            _this.loadCoursePageTemplate(module, courseId, handlerData, method, !data.alreadyFetched);
          }
        });
      }
      return handlerData;
    })();
  }
  /**
   * Check whether the plugin should only display the description, similar to mod_label.
   *
   * @param module Module.
   * @param forCoursePage Whether the data will be used to render the course page.
   * @returns Bool.
   */
  shouldOnlyDisplayDescription(module, forCoursePage) {
    if (forCoursePage && this.handlerSchema.coursepagemethod) {
      // The plugin defines a method for course page, don't display just the description.
      return false;
    }
    // Check if the plugin specifies if FEATURE_NO_VIEW_LINK is supported.
    const noViewLink = this.supportsNoViewLink();
    if (noViewLink !== undefined) {
      return noViewLink;
    }
    // The plugin doesn't specify it. Use the value returned by the site.
    return 'noviewlink' in module && !!module.noviewlink;
  }
  /**
   * Check whether the module supports NO_VIEW_LINK.
   *
   * @returns Bool if defined, undefined if not specified.
   */
  supportsNoViewLink() {
    return this.supportsFeature ? this.supportsFeature("viewlink" /* ModFeature.NO_VIEW_LINK */) : this.supportedFeatures?.["viewlink" /* ModFeature.NO_VIEW_LINK */];
  }
  /**
   * Load and use template for course page.
   *
   * @param module Module.
   * @param courseId Course ID.
   * @param handlerData Handler data.
   * @param method Method to call.
   * @param refresh Whether to refresh the data.
   * @returns Promise resolved when done.
   */
  loadCoursePageTemplate(module, courseId, handlerData, method, refresh) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Call the method to get the course page template.
      handlerData.loading = true;
      const args = {
        courseid: courseId,
        cmid: module.id
      };
      if (refresh) {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.invalidateContent(_this2.plugin.component, method, args));
      }
      try {
        const result = yield _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.getContent(_this2.plugin.component, method, args);
        // Use the html returned.
        handlerData.title = result.templates[0]?.html ?? '';
        module.description = '';
      } catch (error) {
        _this2.logger.error('Error calling course page method:', error);
      } finally {
        handlerData.loading = false;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  getMainComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreSitePluginsModuleIndexComponent
      } = yield Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_reminders_components_date_date_ts"), __webpack_require__.e("default-src_core_features_course_components_module-completion_module-completion_ts"), __webpack_require__.e("default-src_core_features_course_components_module-completion-legacy_module-completion-legacy_ts"), __webpack_require__.e("default-src_core_features_course_components_module_module_ts"), __webpack_require__.e("default-src_core_features_block_components_side-blocks-button_side-blocks-button_ts"), __webpack_require__.e("default-src_core_features_course_components_course-section_course-section_ts"), __webpack_require__.e("default-src_core_features_course_components_course-format_course-format_ts"), __webpack_require__.e("default-src_core_features_course_pages_contents_contents_ts"), __webpack_require__.e("default-src_core_features_course_components_module-navigation_module-navigation_ts"), __webpack_require__.e("default-src_core_features_course_components_module-info_module-info_ts"), __webpack_require__.e("default-src_core_features_siteplugins_components_module-index_module-index_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/module-index/module-index */ 71930));
      return CoreSitePluginsModuleIndexComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  manualCompletionAlwaysShown(module) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this3.handlerSchema.manualcompletionalwaysshown !== undefined) {
        return _this3.handlerSchema.manualcompletionalwaysshown;
      }
      if (_this3.initResult?.jsResult && _this3.initResult.jsResult.manualCompletionAlwaysShown) {
        // The init result defines a function to check if a feature is supported, use it.
        return _this3.initResult.jsResult.manualCompletionAlwaysShown(module);
      }
      return false;
    })();
  }
  /**
   * @inheritdoc
   */
  openActivityPage(module, courseId, options) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleHelper.moduleHasView(module)) {
        return;
      }
      options = options || {};
      options.params = options.params || {};
      Object.assign(options.params, {
        title: module.name,
        module
      });
      _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.navigateToSitePath(`siteplugins/module/${courseId}/${module.id}`, options);
    })();
  }
  /**
   * @inheritdoc
   */
  getOverviewItemContent(item, activity, courseId) {
    var _superprop_getGetOverviewItemContent = () => super.getOverviewItemContent,
      _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const content = yield _this4.getOverviewItemContentFromInitTemplates(item, activity, courseId);
      return content ?? _superprop_getGetOverviewItemContent().call(_this4, item, activity, courseId);
    })();
  }
  /**
   * If there is a template in the init result to render the item, use it to render the content.
   *
   * @param item Item to render.
   * @param activity Activity data the item belongs to.
   * @param courseId Course ID the item belongs to.
   * @returns Content to render, undefined if no template found.
   */
  getOverviewItemContentFromInitTemplates(item, activity, courseId) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const template = _this5.initResult?.templates?.find(template => template.id === item.key);
      if (!template) {
        return;
      }
      const {
        CoreSitePluginsOverviewItemComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_siteplugins_components_overview-item_overview-item_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/overview-item/overview-item */ 27538));
      return {
        component: CoreSitePluginsOverviewItemComponent,
        componentData: {
          item,
          activity,
          courseId,
          html: template.html,
          otherData: _this5.initResult?.otherdata
        }
      };
    })();
  }
}

/***/ },

/***/ 72460
/*!***********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/module-prefetch-handler.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsModulePrefetchHandler: () => (/* binding */ CoreSitePluginsModulePrefetchHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_classes_activity_prefetch_handler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/classes/activity-prefetch-handler */ 38911);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);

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






/**
 * Handler to prefetch a module site plugin.
 */
class CoreSitePluginsModulePrefetchHandler extends _features_course_classes_activity_prefetch_handler__WEBPACK_IMPORTED_MODULE_1__.CoreCourseActivityPrefetchHandlerBase {
  constructor(component, name, modName, handlerSchema) {
    super();
    this.handlerSchema = handlerSchema;
    this.component = component;
    this.name = name;
    this.modName = modName;
    this.isResource = !!handlerSchema.isresource;
    if (handlerSchema.updatesnames) {
      try {
        this.updatesNames = new RegExp(handlerSchema.updatesnames);
      } catch {
        // Ignore errors.
      }
    }
  }
  /**
   * @inheritdoc
   */
  download(module, courseId, dirPath) {
    const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
    return this.prefetchPackage(module, courseId, siteId => this.downloadPrefetchPlugin(module, courseId, false, dirPath, siteId), siteId);
  }
  /**
   * Download or prefetch the plugin, downloading the files and calling the needed WS.
   *
   * @param module The module object returned by WS.
   * @param courseId Course ID.
   * @param prefetch True to prefetch, false to download right away.
   * @param dirPath Path of the directory where to store all the content files.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when done.
   */
  downloadPrefetchPlugin(module, courseId, prefetch, dirPath, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(siteId);
      const args = {
        courseid: courseId,
        cmid: module.id,
        userid: site.getUserId()
      };
      yield Promise.all([
      // Download the files (if any).
      _this.downloadOrPrefetchFiles(site.getId(), module, courseId, prefetch, dirPath),
      // Call all the offline functions.
      _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.prefetchFunctions(_this.component, args, _this.handlerSchema, courseId, module, prefetch, dirPath, site)]);
    })();
  }
  /**
   * Download or prefetch the plugin files.
   *
   * @param siteId Site ID.
   * @param module The module object returned by WS.
   * @param courseId Course ID.
   * @param prefetch True to prefetch, false to download right away.
   * @param dirPath Path of the directory where to store all the content files.
   * @returns Promise resolved when done.
   */
  downloadOrPrefetchFiles(siteId, module, courseId, prefetch, dirPath) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Load module contents (ignore cache so we always have the latest data).
      yield _this2.loadContents(module, courseId, true);
      // Get the intro files.
      const introFiles = yield _this2.getIntroFiles(module, courseId);
      const contentFiles = _this2.getContentDownloadableFiles(module);
      if (dirPath) {
        yield Promise.all([
        // Download intro files in filepool root folder.
        _services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.downloadOrPrefetchFiles(siteId, introFiles, prefetch, false, _this2.component, module.id),
        // Download content files inside dirPath.
        _services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.downloadOrPrefetchFiles(siteId, contentFiles, prefetch, false, _this2.component, module.id, dirPath)]);
      } else {
        // No dirPath, download everything in filepool root folder.
        yield _services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.downloadOrPrefetchFiles(siteId, introFiles.concat(contentFiles), prefetch, false, _this2.component, module.id);
      }
    })();
  }
  /**
   * @inheritdoc
   */
  getDownloadSize() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // In most cases, to calculate the size we'll have to do all the WS calls. Just return unknown size.
      return {
        size: -1,
        total: false
      };
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent(moduleId, courseId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSite();
      if (!currentSite) {
        return;
      }
      const promises = [];
      const siteId = currentSite.getId();
      const args = {
        courseid: courseId,
        cmid: moduleId,
        userid: currentSite.getUserId()
      };
      // Invalidate files and the module.
      promises.push(_services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.invalidateFilesByComponent(siteId, _this3.component, moduleId));
      promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_2__.CoreCourse.invalidateModule(moduleId, siteId));
      // Also invalidate all the WS calls.
      for (const method in _this3.handlerSchema.offlinefunctions) {
        if (currentSite.wsAvailable(method)) {
          // The method is a WS.
          promises.push(currentSite.invalidateWsCacheForKey(_features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.getCallWSCacheKey(method, args)));
        } else {
          // It's a method to get content.
          promises.push(_features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.invalidateContent(_this3.component, method, args, siteId));
        }
      }
      return _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.allPromises(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  isEnabled() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  loadContents(module, courseId, ignoreCache) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.isResource) {
        return _features_course_services_course__WEBPACK_IMPORTED_MODULE_2__.CoreCourse.loadModuleContents(module, courseId, undefined, false, ignoreCache);
      }
    })();
  }
  /**
   * @inheritdoc
   */
  prefetch(module, courseId, single, dirPath) {
    return this.prefetchPackage(module, courseId, siteId => this.downloadPrefetchPlugin(module, courseId, true, dirPath, siteId));
  }
}

/***/ },

/***/ 73122
/*!**************************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/question-behaviour-handler.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsQuestionBehaviourHandler: () => (/* binding */ CoreSitePluginsQuestionBehaviourHandler)
/* harmony export */ });
/* harmony import */ var _features_question_classes_base_behaviour_handler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/question/classes/base-behaviour-handler */ 32016);
/* harmony import */ var _features_siteplugins_components_question_behaviour_question_behaviour__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/siteplugins/components/question-behaviour/question-behaviour */ 11684);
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


/**
 * Handler to display a question behaviour site plugin.
 */
class CoreSitePluginsQuestionBehaviourHandler extends _features_question_classes_base_behaviour_handler__WEBPACK_IMPORTED_MODULE_0__.CoreQuestionBehaviourBaseHandler {
  constructor(name, type, hasTemplate) {
    super();
    this.name = name;
    this.type = type;
    this.hasTemplate = hasTemplate;
  }
  /**
   * @inheritdoc
   */
  handleQuestion() {
    if (this.hasTemplate) {
      return [_features_siteplugins_components_question_behaviour_question_behaviour__WEBPACK_IMPORTED_MODULE_1__.CoreSitePluginsQuestionBehaviourComponent];
    }
  }
}

/***/ },

/***/ 840
/*!****************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/question-handler.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsQuestionHandler: () => (/* binding */ CoreSitePluginsQuestionHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_question_classes_base_question_handler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/question/classes/base-question-handler */ 21457);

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

/**
 * Handler to display a question site plugin.
 */
class CoreSitePluginsQuestionHandler extends _features_question_classes_base_question_handler__WEBPACK_IMPORTED_MODULE_1__.CoreQuestionBaseHandler {
  constructor(name, type) {
    super();
    this.name = name;
    this.type = type;
  }
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreSitePluginsQuestionComponent
      } = yield __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/question/question */ 55792));
      return CoreSitePluginsQuestionComponent;
    })();
  }
}

/***/ },

/***/ 90299
/*!************************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/quiz-access-rule-handler.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsQuizAccessRuleHandler: () => (/* binding */ CoreSitePluginsQuizAccessRuleHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);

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
/**
 * Handler to display a quiz access rule site plugin.
 */
class CoreSitePluginsQuizAccessRuleHandler {
  constructor(name, ruleName, hasTemplate) {
    this.name = name;
    this.ruleName = ruleName;
    this.hasTemplate = hasTemplate;
  }
  /**
   * @inheritdoc
   */
  isEnabled() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  isPreflightCheckRequired() {
    return this.hasTemplate;
  }
  /**
   * @inheritdoc
   */
  getFixedPreflightData() {
    // Nothing to do.
  }
  /**
   * @inheritdoc
   */
  getPreflightComponent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.hasTemplate) {
        return;
      }
      const {
        CoreSitePluginsQuizAccessRuleComponent
      } = yield __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/quiz-access-rule/quiz-access-rule */ 96350));
      return CoreSitePluginsQuizAccessRuleComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  notifyPreflightCheckPassed() {
    // Nothing to do.
  }
  /**
   * @inheritdoc
   */
  notifyPreflightCheckFailed() {
    // Nothing to do.
  }
  /**
   * @inheritdoc
   */
  shouldShowTimeLeft() {
    return false;
  }
}

/***/ },

/***/ 37865
/*!****************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/settings-handler.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsSettingsHandler: () => (/* binding */ CoreSitePluginsSettingsHandler)
/* harmony export */ });
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./base-handler */ 64161);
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

/**
 * Handler to display a site plugin in the settings.
 */
class CoreSitePluginsSettingsHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_0__.CoreSitePluginsBaseHandler {
  constructor(name, title, plugin, handlerSchema, initResult) {
    super(name);
    this.title = title;
    this.plugin = plugin;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.priority = handlerSchema.priority || 0;
  }
  /**
   * Returns the data needed to render the handler.
   *
   * @returns Data.
   */
  getDisplayData() {
    return {
      title: this.title,
      icon: this.handlerSchema.displaydata?.icon,
      class: this.handlerSchema.displaydata?.class,
      page: `siteplugins/content/${this.plugin.component}/${this.handlerSchema.method}/0`,
      params: {
        title: this.title,
        initResult: this.initResult,
        ptrEnabled: this.handlerSchema.ptrenabled
      }
    };
  }
}

/***/ },

/***/ 45406
/*!**************************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/user-profile-field-handler.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsUserProfileFieldHandler: () => (/* binding */ CoreSitePluginsUserProfileFieldHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./base-handler */ 64161);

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

/**
 * Handler to display a site plugin in the user profile.
 */
class CoreSitePluginsUserProfileFieldHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_1__.CoreSitePluginsBaseHandler {
  constructor(name, type) {
    super(name);
    this.type = type;
  }
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreSitePluginsUserProfileFieldComponent
      } = yield __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/user-profile-field/user-profile-field */ 44940));
      return CoreSitePluginsUserProfileFieldComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getData(field, signup, registerAuth, formValues) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // No getData function implemented, use a default behaviour.
      const name = `profile_field_${field.shortname}`;
      return {
        type: ('type' in field ? field.type : field.datatype) || '',
        name: name,
        value: formValues[name]
      };
    })();
  }
}

/***/ },

/***/ 16419
/*!**********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/user/base-user-handler.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsBaseUserProfileHandler: () => (/* binding */ CoreSitePluginsBaseUserProfileHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/user/services/user-delegate */ 5784);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../base-handler */ 64161);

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






/**
 * Handler to display a site plugin in the user profile.
 */
class CoreSitePluginsBaseUserProfileHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_6__.CoreSitePluginsBaseHandler {
  constructor(name, title, plugin, handlerSchema, initResult) {
    super(name);
    this.title = title;
    this.plugin = plugin;
    this.handlerSchema = handlerSchema;
    this.initResult = initResult;
    this.priority = handlerSchema.priority || 0;
  }
  /**
   * @inheritdoc
   */
  isEnabledForContext(context, courseId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.handlerSchema.displayinusermenu === "only" /* CoreSitePluginsDisplayInUserMenu.ONLY */) {
        return context === _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_3__.CoreUserDelegateContext.USER_MENU;
      }
      if (context === _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_3__.CoreUserDelegateContext.USER_MENU && _this.handlerSchema.displayinusermenu !== undefined) {
        return _this.handlerSchema.displayinusermenu === "yes" /* CoreSitePluginsDisplayInUserMenu.YES */;
      }
      // Check if it's enabled for the course.
      return _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_2__.CoreSitePlugins.isHandlerEnabledForCourse(courseId, _this.handlerSchema.restricttoenrolledcourses, _this.initResult?.restrict);
    })();
  }
  /**
   * @inheritdoc
   */
  isEnabledForUser(user) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_2__.CoreSitePlugins.isHandlerEnabledForUser(user.id, _this2.handlerSchema.restricttocurrentuser, _this2.initResult?.restrict);
    })();
  }
  /**
   * Get the display data for action handlers.
   *
   * @returns Display data.
   */
  getActionDisplayData() {
    return {
      title: this.title,
      icon: this.handlerSchema.displaydata?.icon,
      class: this.handlerSchema.displaydata?.class,
      action: (event, user, context, contextId) => {
        event.preventDefault();
        event.stopPropagation();
        const args = {
          courseid: contextId,
          userid: user.id
        };
        const hash = ts_md5__WEBPACK_IMPORTED_MODULE_5__.Md5.hashAsciiStr(JSON.stringify(args));
        _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.navigateToSitePath(`siteplugins/content/${this.plugin.component}/${this.handlerSchema.method}/${hash}`, {
          params: {
            title: this.title,
            args,
            initResult: this.initResult,
            ptrEnabled: this.handlerSchema.ptrenabled,
            contextLevel: 'user',
            contextInstanceId: user.id
          }
        });
      }
    };
  }
  /**
   * Set init result.
   *
   * @param result Result to set.
   */
  setInitResult(result) {
    this.initResult = result;
    this.updatingDefer?.resolve();
    delete this.updatingDefer;
  }
  /**
   * Mark init being updated.
   */
  updatingInit() {
    this.updatingDefer = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_1__.CorePromisedValue();
  }
}

/***/ },

/***/ 50720
/*!************************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/user/button-user-handler.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsUserProfileButtonHandler: () => (/* binding */ CoreSitePluginsUserProfileButtonHandler)
/* harmony export */ });
/* harmony import */ var _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/user/services/user-delegate */ 5784);
/* harmony import */ var _base_user_handler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./base-user-handler */ 16419);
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


/**
 * Handler to display a button site plugin in the user profile.
 */
class CoreSitePluginsUserProfileButtonHandler extends _base_user_handler__WEBPACK_IMPORTED_MODULE_1__.CoreSitePluginsBaseUserProfileHandler {
  constructor() {
    super(...arguments);
    this.type = _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_0__.CoreUserProfileHandlerType.BUTTON;
  }
  /**
   * @inheritdoc
   */
  getDisplayData() {
    return this.getActionDisplayData();
  }
}

/***/ },

/***/ 44540
/*!**********************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/user/list-user-handler.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsUserProfileListHandler: () => (/* binding */ CoreSitePluginsUserProfileListHandler)
/* harmony export */ });
/* harmony import */ var _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/user/services/user-delegate */ 5784);
/* harmony import */ var _base_user_handler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./base-user-handler */ 16419);
/* harmony import */ var _features_siteplugins_components_user_profile_item_user_profile_item__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/siteplugins/components/user-profile-item/user-profile-item */ 46914);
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



/**
 * Handler to display a list site plugin in the user profile.
 */
class CoreSitePluginsUserProfileListHandler extends _base_user_handler__WEBPACK_IMPORTED_MODULE_1__.CoreSitePluginsBaseUserProfileHandler {
  constructor() {
    super(...arguments);
    this.type = _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_0__.CoreUserProfileHandlerType.LIST_ITEM;
  }
  /**
   * @inheritdoc
   */
  getDisplayData() {
    if (!this.handlerSchema.displayinline) {
      return this.getActionDisplayData();
    }
    return {
      component: _features_siteplugins_components_user_profile_item_user_profile_item__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsUserProfileItemComponent,
      componentData: {
        component: this.plugin.component,
        method: this.handlerSchema.method,
        initResult: this.initResult
      }
    };
  }
}

/***/ },

/***/ 2855
/*!************************************************************************************************!*\
  !*** ./src/core/features/siteplugins/classes/handlers/workshop-assessment-strategy-handler.ts ***!
  \************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsWorkshopAssessmentStrategyHandler: () => (/* binding */ CoreSitePluginsWorkshopAssessmentStrategyHandler)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _base_handler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./base-handler */ 64161);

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

/**
 * Handler to display a workshop assessment strategy site plugin.
 */
class CoreSitePluginsWorkshopAssessmentStrategyHandler extends _base_handler__WEBPACK_IMPORTED_MODULE_1__.CoreSitePluginsBaseHandler {
  constructor(name, strategyName) {
    super(name);
    this.name = name;
    this.strategyName = strategyName;
  }
  /**
   * @inheritdoc
   */
  getComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        CoreSitePluginsWorkshopAssessmentStrategyComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_siteplugins_components_workshop-assessment-strategy_workshop-assessment-str-da5102").then(__webpack_require__.bind(__webpack_require__, /*! @features/siteplugins/components/workshop-assessment-strategy/workshop-assessment-strategy */ 56232));
      return CoreSitePluginsWorkshopAssessmentStrategyComponent;
    })();
  }
  /**
   * @inheritdoc
   */
  getOriginalValues() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return [];
    })();
  }
  /**
   * @inheritdoc
   */
  hasDataChanged() {
    return false;
  }
  /**
   * @inheritdoc
   */
  isEnabled() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  prepareAssessmentData() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return {};
    })();
  }
}

/***/ },

/***/ 16214
/*!*************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/more-item/more-item.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsMoreItemComponent: () => (/* binding */ CoreSitePluginsMoreItemComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../plugin-content/plugin-content */ 46526);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);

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




/**
 * Component to render a site plugin content in more menu.
 */
class CoreSitePluginsMoreItemComponent {
  constructor() {
    this.pluginContent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)(_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_3__.CoreSitePluginsPluginContentComponent, ...(ngDevMode ? [{
      debugName: "pluginContent"
    }] : []));
    this.component = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "component"
    }] : []));
    this.method = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "method"
    }] : []));
    this.initResult = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "initResult"
    }] : []));
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {})();
  } // The reloadContent also invalidates the info, no need to invalidate it here too.
  /**
   * @inheritdoc
   */
  reloadContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.pluginContent()?.refreshContent(true);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsMoreItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsMoreItemComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: CoreSitePluginsMoreItemComponent,
    selectors: [["core-site-plugins-more-item"]],
    viewQuery: function CoreSitePluginsMoreItemComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuerySignal"](ctx.pluginContent, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_3__.CoreSitePluginsPluginContentComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      component: [1, "component"],
      method: [1, "method"],
      initResult: [1, "initResult"]
    },
    decls: 1,
    vars: 3,
    consts: [[3, "component", "method", "initResult"]],
    template: function CoreSitePluginsMoreItemComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "core-site-plugins-plugin-content", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("component", ctx.component())("method", ctx.method())("initResult", ctx.initResult());
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_3__.CoreSitePluginsPluginContentComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 46914
/*!*****************************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/user-profile-item/user-profile-item.ts ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsUserProfileItemComponent: () => (/* binding */ CoreSitePluginsUserProfileItemComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../plugin-content/plugin-content */ 46526);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);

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




/**
 * Component to render a site plugin user profile item.
 */
class CoreSitePluginsUserProfileItemComponent {
  constructor() {
    this.pluginContent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)(_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, ...(ngDevMode ? [{
      debugName: "pluginContent"
    }] : []));
    this.user = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "user"
    }] : []));
    this.context = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "context"
    }] : []));
    this.courseId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "courseId"
    }] : []));
    this.component = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "component"
    }] : []));
    this.method = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "method"
    }] : []));
    this.initResult = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "initResult"
    }] : []));
    this.args = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => ({
      userid: this.user().id,
      context: this.context(),
      courseid: this.courseId()
    }), ...(ngDevMode ? [{
      debugName: "args"
    }] : []));
    this.jsData = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => ({
      user: this.user(),
      context: this.context(),
      courseId: this.courseId()
    }), ...(ngDevMode ? [{
      debugName: "jsData"
    }] : []));
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {})();
  } // The reloadContent also invalidates the info, no need to invalidate it here too.
  /**
   * @inheritdoc
   */
  reloadContent() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.pluginContent()?.refreshContent(true);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsUserProfileItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsUserProfileItemComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: CoreSitePluginsUserProfileItemComponent,
    selectors: [["core-site-plugins-user-profile-item"]],
    viewQuery: function CoreSitePluginsUserProfileItemComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuerySignal"](ctx.pluginContent, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      user: [1, "user"],
      context: [1, "context"],
      courseId: [1, "courseId"],
      component: [1, "component"],
      method: [1, "method"],
      initResult: [1, "initResult"]
    },
    decls: 1,
    vars: 7,
    consts: [["contextLevel", "user", 3, "component", "method", "args", "initResult", "data", "contextInstanceId", "courseId"]],
    template: function CoreSitePluginsUserProfileItemComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "core-site-plugins-plugin-content", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("component", ctx.component())("method", ctx.method())("args", ctx.args())("initResult", ctx.initResult())("data", ctx.jsData())("contextInstanceId", ctx.user().id)("courseId", ctx.courseId());
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 69447
/*!********************************************************************!*\
  !*** ./src/core/features/siteplugins/services/siteplugins-init.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsInit: () => (/* binding */ CoreSitePluginsInit),
/* harmony export */   CoreSitePluginsInitService: () => (/* binding */ CoreSitePluginsInitService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_messageoutput_services_messageoutput_delegate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/messageoutput/services/messageoutput-delegate */ 2806);
/* harmony import */ var _addons_mod_assign_services_feedback_delegate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/assign/services/feedback-delegate */ 62007);
/* harmony import */ var _addons_mod_assign_services_submission_delegate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @addons/mod/assign/services/submission-delegate */ 95790);
/* harmony import */ var _addons_mod_quiz_services_access_rules_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/mod/quiz/services/access-rules-delegate */ 15646);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/block/services/block-delegate */ 87126);
/* harmony import */ var _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/compile/services/compile */ 48236);
/* harmony import */ var _features_course_services_course_options_delegate__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/course/services/course-options-delegate */ 78765);
/* harmony import */ var _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/services/format-delegate */ 15806);
/* harmony import */ var _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/course/services/module-delegate */ 37315);
/* harmony import */ var _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/course/services/module-prefetch-delegate */ 8979);
/* harmony import */ var _features_mainmenu_services_mainmenu_delegate__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/mainmenu/services/mainmenu-delegate */ 95376);
/* harmony import */ var _features_question_services_behaviour_delegate__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/question/services/behaviour-delegate */ 97323);
/* harmony import */ var _features_question_services_question_delegate__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/question/services/question-delegate */ 94900);
/* harmony import */ var _features_settings_services_settings_delegate__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/settings/services/settings-delegate */ 63196);
/* harmony import */ var _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/user/services/user-delegate */ 5784);
/* harmony import */ var _features_user_services_user_profile_field_delegate__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/user/services/user-profile-field-delegate */ 999);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_lang__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/lang */ 72881);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_ws__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/ws */ 98271);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _classes_handlers_assign_feedback_handler__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../classes/handlers/assign-feedback-handler */ 4007);
/* harmony import */ var _classes_handlers_assign_submission_handler__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../classes/handlers/assign-submission-handler */ 4900);
/* harmony import */ var _classes_handlers_block_handler__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../classes/handlers/block-handler */ 84309);
/* harmony import */ var _classes_handlers_course_format_handler__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../classes/handlers/course-format-handler */ 86575);
/* harmony import */ var _classes_handlers_course_option_handler__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../classes/handlers/course-option-handler */ 72277);
/* harmony import */ var _classes_handlers_main_menu_handler__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../classes/handlers/main-menu-handler */ 50443);
/* harmony import */ var _classes_handlers_message_output_handler__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../classes/handlers/message-output-handler */ 76139);
/* harmony import */ var _classes_handlers_module_handler__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../classes/handlers/module-handler */ 25636);
/* harmony import */ var _classes_handlers_module_prefetch_handler__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../classes/handlers/module-prefetch-handler */ 72460);
/* harmony import */ var _classes_handlers_question_behaviour_handler__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../classes/handlers/question-behaviour-handler */ 73122);
/* harmony import */ var _classes_handlers_question_handler__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../classes/handlers/question-handler */ 840);
/* harmony import */ var _classes_handlers_quiz_access_rule_handler__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../classes/handlers/quiz-access-rule-handler */ 90299);
/* harmony import */ var _classes_handlers_settings_handler__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../classes/handlers/settings-handler */ 37865);
/* harmony import */ var _classes_handlers_user_button_user_handler__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../classes/handlers/user/button-user-handler */ 50720);
/* harmony import */ var _classes_handlers_user_list_user_handler__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../classes/handlers/user/list-user-handler */ 44540);
/* harmony import */ var _classes_handlers_user_profile_field_handler__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../classes/handlers/user-profile-field-handler */ 45406);
/* harmony import */ var _siteplugins__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ./siteplugins */ 32832);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_mainmenu_services_home_delegate__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! @features/mainmenu/services/home-delegate */ 17847);
/* harmony import */ var _classes_handlers_main_menu_home_handler__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../classes/handlers/main-menu-home-handler */ 93525);
/* harmony import */ var _addons_mod_workshop_services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! @addons/mod/workshop/services/assessment-strategy-delegate */ 65964);
/* harmony import */ var _classes_handlers_workshop_assessment_strategy_handler__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ../classes/handlers/workshop-assessment-strategy-handler */ 2855);
/* harmony import */ var _features_contentlinks_classes_module_index_handler__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! @features/contentlinks/classes/module-index-handler */ 30260);
/* harmony import */ var _features_contentlinks_services_contentlinks_delegate__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! @features/contentlinks/services/contentlinks-delegate */ 33504);
/* harmony import */ var _features_contentlinks_classes_module_list_handler__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(/*! @features/contentlinks/classes/module-list-handler */ 85720);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_path__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(/*! @static/path */ 340);
/* harmony import */ var _features_enrol_services_enrol_delegate__WEBPACK_IMPORTED_MODULE_54__ = __webpack_require__(/*! @features/enrol/services/enrol-delegate */ 59656);
/* harmony import */ var _classes_handlers_enrol_handler__WEBPACK_IMPORTED_MODULE_55__ = __webpack_require__(/*! ../classes/handlers/enrol-handler */ 40892);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_56__ = __webpack_require__(/*! ../constants */ 57085);
/* harmony import */ var _features_courses_constants__WEBPACK_IMPORTED_MODULE_57__ = __webpack_require__(/*! @features/courses/constants */ 9538);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_58__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;


























































/**
 * Helper service to provide functionalities regarding site plugins. It basically has the features to load and register site
 * plugin.
 *
 * This code is split from CoreSitePluginsProvider to prevent circular dependencies.
 *
 * @todo Support ViewChild and similar in site plugins. Possible solution: make components and directives inject the instance
 * inside the host DOM element?
 */
class CoreSitePluginsInitService {
  constructor() {
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_25__.CoreLogger.getInstance('CoreSitePluginsInit');
    this.courseRestrictHandlers = {};
  }
  /**
   * Initialize.
   */
  init() {
    var _this = this;
    // Fetch the plugins on login.
    _static_events__WEBPACK_IMPORTED_MODULE_24__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_24__.CoreEvents.LOGIN, /*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
        try {
          const plugins = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.ignoreErrors(_siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getPlugins(data.siteId));
          // Plugins fetched, check that site hasn't changed.
          if (data.siteId !== _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.getCurrentSiteId() || !plugins?.length) {
            return;
          }
          // Site is still the same. Load the plugins and trigger the event.
          try {
            yield _this.loadSitePlugins(plugins);
          } finally {
            _static_events__WEBPACK_IMPORTED_MODULE_24__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_24__.CoreEvents.SITE_PLUGINS_LOADED, {}, data.siteId);
          }
        } catch (error) {
          _this.logger.error(error);
        } finally {
          _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.setPluginsFetched();
        }
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
    // Re-load plugins restricted for courses when the list of user courses changes.
    _static_events__WEBPACK_IMPORTED_MODULE_24__.CoreEvents.on(_features_courses_constants__WEBPACK_IMPORTED_MODULE_57__.CORE_COURSES_MY_COURSES_CHANGED_EVENT, data => {
      if (data.siteId && data.siteId === _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.getCurrentSiteId() && data.added.length) {
        this.reloadCourseRestrictHandlers();
      }
    });
  }
  /**
   * Download the styles for a handler (if any).
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param siteId Site ID. If not provided, current site.
   * @returns Promise resolved with the CSS code.
   */
  downloadStyles(plugin, handlerName, handlerSchema, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.getSite(siteId);
      // Make sure it's an absolute URL. Do not use toAbsoluteURL because it can change the behaviour and break plugin styles.
      let url = handlerSchema.styles?.url;
      if (url && !_static_url__WEBPACK_IMPORTED_MODULE_52__.CoreUrl.isAbsoluteURL(url)) {
        url = _static_path__WEBPACK_IMPORTED_MODULE_53__.CorePath.concatenatePaths(site.getURL(), url);
      }
      if (url && handlerSchema.styles?.version) {
        // Add the version to the URL to prevent getting a cached file.
        url += `${url.includes('?') ? '&' : '?'}version=${handlerSchema.styles.version}`;
      }
      const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
      const componentId = `${uniqueName}#main`;
      // Remove the CSS files for this handler that aren't used anymore. Don't block the call for this.
      const files = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.ignoreErrors(_services_filepool__WEBPACK_IMPORTED_MODULE_18__.CoreFilepool.getFilesByComponent(site.getId(), _constants__WEBPACK_IMPORTED_MODULE_56__.CORE_SITE_PLUGINS_COMPONENT, componentId));
      files?.forEach(file => {
        if (file.url !== url) {
          // It's not the current file, delete it.
          _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.ignoreErrors(_services_filepool__WEBPACK_IMPORTED_MODULE_18__.CoreFilepool.removeFileByUrl(site.getId(), file.url));
        }
      });
      if (!url) {
        // No styles.
        return '';
      }
      // Update the schema with the final CSS URL.
      if (handlerSchema.styles) {
        handlerSchema.styles.url = url;
      }
      // Download the file if not downloaded or the version changed.
      const path = yield _services_filepool__WEBPACK_IMPORTED_MODULE_18__.CoreFilepool.downloadUrl(site.getId(), url, false, _constants__WEBPACK_IMPORTED_MODULE_56__.CORE_SITE_PLUGINS_COMPONENT, componentId, 0, undefined, undefined, undefined, handlerSchema.styles?.version);
      // File is downloaded, get the contents.
      return _services_ws__WEBPACK_IMPORTED_MODULE_23__.CoreWS.getText(path);
    })();
  }
  /**
   * Execute a handler's init method if it has any.
   *
   * @param plugin Data of the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved when done. It returns the results of the getContent call and the data returned by
   *         the init JS (if any).
   */
  executeHandlerInit(plugin, handlerSchema) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!handlerSchema.init) {
        return null;
      }
      return _this2.executeMethodAndJS(plugin, handlerSchema.init, true);
    })();
  }
  /**
   * Execute a get_content method and run its javascript (if any).
   *
   * @param plugin Data of the plugin.
   * @param method The method to call.
   * @param isInit Whether it's the init method.
   * @returns Promise resolved with the results of the getContent call and the data returned by the JS (if any).
   */
  executeMethodAndJS(plugin, method, isInit) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.getCurrentSiteId();
      const preSets = {
        getFromCache: false,
        // Try to ignore cache.
        deleteCacheIfWSError: isInit // If the init WS call returns an exception we won't use cached data.
      };
      const result = yield _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getContent(plugin.component, method, {}, preSets);
      if (!result.javascript || _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.getCurrentSiteId() !== siteId) {
        // No javascript or site has changed, stop.
        return result;
      }
      // Create a "fake" instance to hold all the libraries.
      const instance = {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        HANDLER_DISABLED: CoreSitePluginsInitService.HANDLER_DISABLED
      };
      yield _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__.CoreCompile.loadLibraries();
      _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__.CoreCompile.injectLibraries(instance);
      // Add some data of the WS call result.
      const jsData = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.createDataForJS(result);
      for (const name in jsData) {
        instance[name] = jsData[name];
      }
      // Now execute the javascript using this instance.
      result.jsResult = _features_compile_services_compile__WEBPACK_IMPORTED_MODULE_7__.CoreCompile.executeJavascript(instance, result.javascript);
      if (result.jsResult === CoreSitePluginsInitService.HANDLER_DISABLED) {
        // The "disabled" field was added in 3.8, this is a workaround for previous versions.
        result.disabled = true;
      }
      return result;
    })();
  }
  /**
   * Given an addon name, return the prefix to add to its string keys.
   *
   * @param addon Name of the addon (plugin.addon).
   * @returns Prefix.
   */
  getPrefixForStrings(addon) {
    if (addon) {
      return `plugin.${addon}.`;
    }
    return '';
  }
  /**
   * Given an addon name and the key of a string, return the full string key (prefixed).
   *
   * @param addon Name of the addon (plugin.addon).
   * @param key The key of the string. Defaults to pluginname.
   * @returns Full string key.
   */
  getPrefixedString(addon, key = 'pluginname') {
    return this.getPrefixForStrings(addon) + key;
  }
  /**
   * Load the lang strings for a plugin.
   *
   * @param plugin Data of the plugin.
   */
  loadLangStrings(plugin) {
    if (!plugin.parsedLang) {
      return;
    }
    const prefix = this.getPrefixForStrings(plugin.addon);
    _services_lang__WEBPACK_IMPORTED_MODULE_19__.CoreLang.addSitePluginsStrings(plugin.parsedLang, prefix);
  }
  /**
   * Load a site plugin.
   *
   * @param plugin Data of the plugin.
   */
  loadSitePlugin(plugin) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.logger.debug('Load site plugin:', plugin);
      if (!plugin.parsedHandlers && plugin.handlers) {
        plugin.parsedHandlers = _static_text__WEBPACK_IMPORTED_MODULE_21__.CoreText.parseJSON(plugin.handlers, null, error => _this3.logger.error('Error parsing site plugin handlers', error));
      }
      if (!plugin.parsedLang && plugin.lang) {
        plugin.parsedLang = _static_text__WEBPACK_IMPORTED_MODULE_21__.CoreText.parseJSON(plugin.lang, null, error => _this3.logger.error('Error parsing site plugin lang', error));
      }
      _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.setPluginsLoaded(true);
      // Register lang strings.
      _this3.loadLangStrings(plugin);
      if (plugin.parsedHandlers) {
        // Register all the handlers.
        const parsedHandlers = plugin.parsedHandlers;
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.allPromises(Object.keys(parsedHandlers).map(/*#__PURE__*/function () {
          var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (name) {
            yield _this3.registerHandler(plugin, name, parsedHandlers[name]);
          });
          return function (_x2) {
            return _ref2.apply(this, arguments);
          };
        }()));
      }
    })();
  }
  /**
   * Load site plugins.
   *
   * @param plugins The plugins to load.
   */
  loadSitePlugins(plugins) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.deleteTokensFromOtherSites();
      _this4.courseRestrictHandlers = {};
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.allPromises(plugins.map(/*#__PURE__*/function () {
        var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (plugin) {
          const pluginPromise = _this4.loadSitePlugin(plugin);
          _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.registerSitePluginPromise(plugin.component, pluginPromise);
          yield pluginPromise;
        });
        return function (_x3) {
          return _ref3.apply(this, arguments);
        };
      }()));
    })();
  }
  /**
   * Load the styles for a handler.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param fileUrl CSS file URL.
   * @param cssCode CSS code.
   * @param version Styles version.
   * @param siteId Site ID. If not provided, current site.
   */
  loadStyles(plugin, handlerName, fileUrl, cssCode, version, siteId) {
    siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.getCurrentSiteId();
    // Create the style and add it to the header.
    const styleEl = document.createElement('style');
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    styleEl.setAttribute('id', `siteplugin-${uniqueName}`);
    styleEl.innerHTML = cssCode;
    // To ensure consistency, insert in alphabetical order among other site plugin styles.
    let lowestGreater = null;
    Array.from(document.head.querySelectorAll('style')).forEach(other => {
      if (/^siteplugin-/.test(other.id) && other.id > styleEl.id) {
        if (lowestGreater === null || other.id < lowestGreater.id) {
          lowestGreater = other;
        }
      }
    });
    if (lowestGreater) {
      document.head.insertBefore(styleEl, lowestGreater);
    } else {
      document.head.appendChild(styleEl);
    }
    // Styles have been loaded, now treat the CSS.
    _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.ignoreErrors(_services_filepool__WEBPACK_IMPORTED_MODULE_18__.CoreFilepool.treatCSSCode(siteId, fileUrl, cssCode, _constants__WEBPACK_IMPORTED_MODULE_56__.CORE_SITE_PLUGINS_COMPONENT, uniqueName, version));
  }
  /**
   * Register a site plugin handler in the right delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   */
  registerHandler(plugin, handlerName, handlerSchema) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Wait for the init JS to be executed and for the styles to be downloaded.
      const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_20__.CoreSites.getCurrentSiteId();
      try {
        const [initResult, cssCode] = yield Promise.all([_this5.executeHandlerInit(plugin, handlerSchema), _this5.downloadStyles(plugin, handlerName, handlerSchema, siteId).catch(error => {
          _this5.logger.error('Error getting styles for plugin', handlerName, handlerSchema, error);
        })]);
        if (initResult?.disabled) {
          // This handler is disabled for the current user, stop.
          _this5.logger.warn('Handler disabled by init function', plugin, handlerSchema);
          return;
        }
        if (cssCode && handlerSchema.styles?.url) {
          // Load the styles.
          _this5.loadStyles(plugin, handlerName, handlerSchema.styles.url, cssCode, handlerSchema.styles.version, siteId);
        }
        let uniqueName;
        switch (handlerSchema.delegate) {
          case 'CoreMainMenuDelegate':
            uniqueName = _this5.registerMainMenuHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'CoreCourseModuleDelegate':
            uniqueName = _this5.registerModuleHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'CoreUserDelegate':
            uniqueName = _this5.registerUserProfileHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'CoreCourseOptionsDelegate':
            uniqueName = _this5.registerCourseOptionHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'CoreCourseFormatDelegate':
            uniqueName = _this5.registerCourseFormatHandler(plugin, handlerName, handlerSchema);
            break;
          case 'CoreUserProfileFieldDelegate':
            uniqueName = yield _this5.registerUserProfileFieldHandler(plugin, handlerName, handlerSchema);
            break;
          case 'CoreSettingsDelegate':
            uniqueName = _this5.registerSettingsHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'CoreQuestionDelegate':
            uniqueName = yield _this5.registerQuestionHandler(plugin, handlerName, handlerSchema);
            break;
          case 'CoreQuestionBehaviourDelegate':
            uniqueName = yield _this5.registerQuestionBehaviourHandler(plugin, handlerName, handlerSchema);
            break;
          case 'CoreBlockDelegate':
            uniqueName = _this5.registerBlockHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'AddonMessageOutputDelegate':
            uniqueName = _this5.registerMessageOutputHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'AddonModQuizAccessRuleDelegate':
            uniqueName = yield _this5.registerQuizAccessRuleHandler(plugin, handlerName, handlerSchema);
            break;
          case 'AddonModAssignFeedbackDelegate':
            uniqueName = yield _this5.registerAssignFeedbackHandler(plugin, handlerName, handlerSchema);
            break;
          case 'AddonModAssignSubmissionDelegate':
            uniqueName = yield _this5.registerAssignSubmissionHandler(plugin, handlerName, handlerSchema);
            break;
          case 'AddonWorkshopAssessmentStrategyDelegate':
            uniqueName = yield _this5.registerWorkshopAssessmentStrategyHandler(plugin, handlerName, handlerSchema);
            break;
          case 'CoreMainMenuHomeDelegate':
            uniqueName = _this5.registerMainMenuHomeHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          case 'CoreEnrolDelegate':
            uniqueName = yield _this5.registerEnrolHandler(plugin, handlerName, handlerSchema, initResult);
            break;
          default:
          // Nothing to do.
        }
        if (uniqueName) {
          // Store the handler data.
          _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.setSitePluginHandler(uniqueName, {
            plugin: plugin,
            handlerName: handlerName,
            handlerSchema: handlerSchema,
            initResult
          });
        }
      } catch (error) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__.CoreError(`Error executing init method ${handlerSchema.init}: ${error.message}`);
      }
    })();
  }
  /**
   * Register a handler that relies in a "componentInit" function in a certain delegate.
   * These type of handlers will return a generic template and its JS in the main method, so it will be called
   * before registering the handler.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param delegate Delegate where the handler should be registered.
   * @param createHandlerFn Function to create the handler instance.
   * @returns A promise resolved with a string to identify the handler.
   */
  registerComponentInitHandler(plugin, handlerName, handlerSchema, delegate, createHandlerFn) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!handlerSchema.method) {
        // Required data not provided, stop.
        _this6.logger.warn('Ignore site plugin because it doesn\'t provide method', plugin, handlerSchema);
        return;
      }
      _this6.logger.debug('Register site plugin', plugin, handlerSchema);
      try {
        // Execute the main method and its JS. The template returned will be used in the right component.
        const result = yield _this6.executeMethodAndJS(plugin, handlerSchema.method);
        // Create and register the handler.
        const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
        const handler = createHandlerFn(uniqueName, result);
        // Store in handlerSchema some data required by the component.
        handlerSchema.methodTemplates = result.templates;
        handlerSchema.methodJSResult = result.jsResult;
        handlerSchema.methodOtherdata = result.otherdata;
        _this6.overrideHandlerFunctions(handler, result);
        delegate.registerHandler(handler);
        return uniqueName;
      } catch (error) {
        _this6.logger.error('Error executing main method', plugin.component, handlerSchema.method, error);
      }
    })();
  }
  /**
   * Given a handler in a plugin, register it in the assign feedback delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved with a string to identify the handler.
   */
  registerAssignFeedbackHandler(plugin, handlerName, handlerSchema) {
    return this.registerComponentInitHandler(plugin, handlerName, handlerSchema, _addons_mod_assign_services_feedback_delegate__WEBPACK_IMPORTED_MODULE_2__.AddonModAssignFeedbackDelegate.instance, uniqueName => {
      const type = (handlerSchema.moodlecomponent || plugin.component).replace('assignfeedback_', '');
      const prefix = this.getPrefixForStrings(plugin.addon);
      return new _classes_handlers_assign_feedback_handler__WEBPACK_IMPORTED_MODULE_26__.CoreSitePluginsAssignFeedbackHandler(uniqueName, type, prefix);
    });
  }
  /**
   * Given a handler in a plugin, register it in the assign submission delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved with a string to identify the handler.
   */
  registerAssignSubmissionHandler(plugin, handlerName, handlerSchema) {
    return this.registerComponentInitHandler(plugin, handlerName, handlerSchema, _addons_mod_assign_services_submission_delegate__WEBPACK_IMPORTED_MODULE_3__.AddonModAssignSubmissionDelegate.instance, uniqueName => {
      const type = (handlerSchema.moodlecomponent || plugin.component).replace('assignsubmission_', '');
      const prefix = this.getPrefixForStrings(plugin.addon);
      return new _classes_handlers_assign_submission_handler__WEBPACK_IMPORTED_MODULE_27__.CoreSitePluginsAssignSubmissionHandler(uniqueName, type, prefix);
    });
  }
  /**
   * Given a handler in a plugin, register it in the block delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of init function.
   * @returns A string to identify the handler.
   */
  registerBlockHandler(plugin, handlerName, handlerSchema, initResult) {
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const blockName = (handlerSchema.moodlecomponent || plugin.component).replace('block_', '');
    const titleString = handlerSchema.displaydata?.title;
    const prefixedTitle = this.getPrefixedString(plugin.addon, titleString);
    _features_block_services_block_delegate__WEBPACK_IMPORTED_MODULE_6__.CoreBlockDelegate.registerHandler(new _classes_handlers_block_handler__WEBPACK_IMPORTED_MODULE_28__.CoreSitePluginsBlockHandler(uniqueName, prefixedTitle, blockName, handlerSchema, initResult));
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the course format delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns A string to identify the handler.
   */
  registerCourseFormatHandler(plugin, handlerName, handlerSchema) {
    this.logger.debug('Register site plugin in course format delegate:', plugin, handlerSchema);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const formatName = (handlerSchema.moodlecomponent || plugin.component).replace('format_', '');
    _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreCourseFormatDelegate.registerHandler(new _classes_handlers_course_format_handler__WEBPACK_IMPORTED_MODULE_29__.CoreSitePluginsCourseFormatHandler(uniqueName, formatName, handlerSchema));
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the course options delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of the init WS call.
   * @returns A string to identify the handler.
   */
  registerCourseOptionHandler(plugin, handlerName, handlerSchema, initResult) {
    if (!handlerSchema.displaydata) {
      // Required data not provided, stop.
      this.logger.warn('Ignore site plugin because it doesn\'t provide displaydata', plugin, handlerSchema);
      return;
    }
    this.logger.debug('Register site plugin in course option delegate:', plugin, handlerSchema, initResult);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const prefixedTitle = this.getPrefixedString(plugin.addon, handlerSchema.displaydata.title);
    const handler = new _classes_handlers_course_option_handler__WEBPACK_IMPORTED_MODULE_30__.CoreSitePluginsCourseOptionHandler(uniqueName, prefixedTitle, plugin, handlerSchema, initResult);
    _features_course_services_course_options_delegate__WEBPACK_IMPORTED_MODULE_8__.CoreCourseOptionsDelegate.registerHandler(handler);
    if (initResult?.restrict?.courses) {
      // This handler is restricted to certan courses, store it in the list.
      this.courseRestrictHandlers[uniqueName] = {
        plugin,
        handlerName,
        handlerSchema,
        handler
      };
    }
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the enrol delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of init function.
   * @returns A string to identify the handler.
   */
  registerEnrolHandler(plugin, handlerName, handlerSchema, initResult) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
      const type = (handlerSchema.moodlecomponent || plugin.component).replace('enrol_', '');
      const action = handlerSchema.enrolmentAction ?? _features_enrol_services_enrol_delegate__WEBPACK_IMPORTED_MODULE_54__.CoreEnrolAction.BROWSER;
      const handler = new _classes_handlers_enrol_handler__WEBPACK_IMPORTED_MODULE_55__.CoreSitePluginsEnrolHandler(uniqueName, type, action, handlerSchema, initResult);
      if (!handlerSchema.method && (action === _features_enrol_services_enrol_delegate__WEBPACK_IMPORTED_MODULE_54__.CoreEnrolAction.SELF || action === _features_enrol_services_enrol_delegate__WEBPACK_IMPORTED_MODULE_54__.CoreEnrolAction.GUEST)) {
        _this7.logger.error('"self" or "guest" enrol plugins must implement a method to override the required JS functions.');
        return;
      }
      if (handlerSchema.method) {
        // Execute the main method and its JS to allow implementing the handler functions.
        const result = yield _this7.executeMethodAndJS(plugin, handlerSchema.method);
        if (action === _features_enrol_services_enrol_delegate__WEBPACK_IMPORTED_MODULE_54__.CoreEnrolAction.SELF && !result.jsResult?.enrol) {
          _this7.logger.error('"self" enrol plugins must implement an "enrol" function in the JS returned by the method.');
          return;
        }
        if (action === _features_enrol_services_enrol_delegate__WEBPACK_IMPORTED_MODULE_54__.CoreEnrolAction.GUEST && (!result.jsResult?.canAccess || !result.jsResult?.validateAccess)) {
          _this7.logger.error('"guest" enrol plugins must implement "canAccess" and "validateAccess" functions in the JS ' + 'returned by the method.');
          return;
        }
        _this7.overrideHandlerFunctions(handler, result);
      }
      _features_enrol_services_enrol_delegate__WEBPACK_IMPORTED_MODULE_54__.CoreEnrolDelegate.registerHandler(handler);
      return uniqueName;
    })();
  }
  /**
   * Given a handler in a plugin, register it in the main menu delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of the init WS call.
   * @returns A string to identify the handler.
   */
  registerMainMenuHandler(plugin, handlerName, handlerSchema, initResult) {
    if (!handlerSchema.displaydata && !handlerSchema.displayinline) {
      // Required data not provided, stop.
      this.logger.warn('Ignore site plugin because it doesn\'t provide displaydata', plugin, handlerSchema);
      return;
    }
    this.logger.debug('Register site plugin in main menu delegate:', plugin, handlerSchema, initResult);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const prefixedTitle = this.getPrefixedString(plugin.addon, handlerSchema.displaydata?.title);
    _features_mainmenu_services_mainmenu_delegate__WEBPACK_IMPORTED_MODULE_12__.CoreMainMenuDelegate.registerHandler(new _classes_handlers_main_menu_handler__WEBPACK_IMPORTED_MODULE_31__.CoreSitePluginsMainMenuHandler(uniqueName, prefixedTitle, plugin, handlerSchema, initResult));
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the message output delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of the init WS call.
   * @returns A string to identify the handler.
   */
  registerMessageOutputHandler(plugin, handlerName, handlerSchema, initResult) {
    if (!handlerSchema.displaydata) {
      // Required data not provided, stop.
      this.logger.warn('Ignore site plugin because it doesn\'t provide displaydata', plugin, handlerSchema);
      return;
    }
    this.logger.debug('Register site plugin in message output delegate:', plugin, handlerSchema, initResult);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const prefixedTitle = this.getPrefixedString(plugin.addon, handlerSchema.displaydata.title);
    const processorName = (handlerSchema.moodlecomponent || plugin.component).replace('message_', '');
    _addons_messageoutput_services_messageoutput_delegate__WEBPACK_IMPORTED_MODULE_1__.AddonMessageOutputDelegate.registerHandler(new _classes_handlers_message_output_handler__WEBPACK_IMPORTED_MODULE_32__.CoreSitePluginsMessageOutputHandler(uniqueName, processorName, prefixedTitle, plugin, handlerSchema, initResult));
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the module delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of the init WS call.
   * @returns A string to identify the handler.
   */
  registerModuleHandler(plugin, handlerName, handlerSchema, initResult) {
    if (!handlerSchema.displaydata) {
      // Required data not provided, stop.
      this.logger.warn('Ignore site plugin because it doesn\'t provide displaydata', plugin, handlerSchema);
      return;
    }
    this.logger.debug('Register site plugin in module delegate:', plugin, handlerSchema, initResult);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const modName = (handlerSchema.moodlecomponent || plugin.component).replace('mod_', '');
    const moduleHandler = new _classes_handlers_module_handler__WEBPACK_IMPORTED_MODULE_33__.CoreSitePluginsModuleHandler(uniqueName, modName, plugin, handlerSchema, initResult);
    _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleDelegate.registerHandler(moduleHandler);
    _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.setModuleHandlerInstance(modName, moduleHandler);
    if (handlerSchema.offlinefunctions && Object.keys(handlerSchema.offlinefunctions).length) {
      // Register the prefetch handler.
      _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_11__.CoreCourseModulePrefetchDelegate.registerHandler(new _classes_handlers_module_prefetch_handler__WEBPACK_IMPORTED_MODULE_34__.CoreSitePluginsModulePrefetchHandler(plugin.component, uniqueName, modName, handlerSchema));
    }
    // Create default link handlers if needed.
    if (!moduleHandler.supportsNoViewLink() && handlerSchema.method && !handlerSchema.nolinkhandlers) {
      const indexLinkHandler = new _features_contentlinks_classes_module_index_handler__WEBPACK_IMPORTED_MODULE_48__.CoreContentLinksModuleIndexHandler(uniqueName, modName);
      indexLinkHandler.name = `${uniqueName}_indexlink`;
      indexLinkHandler.priority = -1; // Use -1 to give more priority to the plugins link handlers if any.
      _features_contentlinks_services_contentlinks_delegate__WEBPACK_IMPORTED_MODULE_49__.CoreContentLinksDelegate.registerHandler(indexLinkHandler);
      const listLinkHandler = new _features_contentlinks_classes_module_list_handler__WEBPACK_IMPORTED_MODULE_50__.CoreContentLinksModuleListHandler(uniqueName, modName);
      listLinkHandler.name = `${uniqueName}_listlink`;
      listLinkHandler.priority = -1; // Use -1 to give more priority to the plugins link handlers if any.
      _features_contentlinks_services_contentlinks_delegate__WEBPACK_IMPORTED_MODULE_49__.CoreContentLinksDelegate.registerHandler(listLinkHandler);
    }
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the question delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved with a string to identify the handler.
   */
  registerQuestionHandler(plugin, handlerName, handlerSchema) {
    const component = handlerSchema.moodlecomponent || plugin.component;
    return this.registerComponentInitHandler(plugin, handlerName, handlerSchema, _features_question_services_question_delegate__WEBPACK_IMPORTED_MODULE_14__.CoreQuestionDelegate.instance, uniqueName => new _classes_handlers_question_handler__WEBPACK_IMPORTED_MODULE_36__.CoreSitePluginsQuestionHandler(uniqueName, component));
  }
  /**
   * Given a handler in a plugin, register it in the question behaviour delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved with a string to identify the handler.
   */
  registerQuestionBehaviourHandler(plugin, handlerName, handlerSchema) {
    return this.registerComponentInitHandler(plugin, handlerName, handlerSchema, _features_question_services_behaviour_delegate__WEBPACK_IMPORTED_MODULE_13__.CoreQuestionBehaviourDelegate.instance, (uniqueName, result) => {
      const type = (handlerSchema.moodlecomponent || plugin.component).replace('qbehaviour_', '');
      return new _classes_handlers_question_behaviour_handler__WEBPACK_IMPORTED_MODULE_35__.CoreSitePluginsQuestionBehaviourHandler(uniqueName, type, !!result.templates.length);
    });
  }
  /**
   * Given a handler in a plugin, register it in the quiz access rule delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved with a string to identify the handler.
   */
  registerQuizAccessRuleHandler(plugin, handlerName, handlerSchema) {
    const component = handlerSchema.moodlecomponent || plugin.component;
    return this.registerComponentInitHandler(plugin, handlerName, handlerSchema, _addons_mod_quiz_services_access_rules_delegate__WEBPACK_IMPORTED_MODULE_4__.AddonModQuizAccessRuleDelegate.instance, (uniqueName, result) => new _classes_handlers_quiz_access_rule_handler__WEBPACK_IMPORTED_MODULE_37__.CoreSitePluginsQuizAccessRuleHandler(uniqueName, component, !!result.templates.length));
  }
  /**
   * Given a handler in a plugin, register it in the settings delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of the init WS call.
   * @returns A string to identify the handler.
   */
  registerSettingsHandler(plugin, handlerName, handlerSchema, initResult) {
    if (!handlerSchema.displaydata) {
      // Required data not provided, stop.
      this.logger.warn('Ignore site plugin because it doesn\'t provide displaydata', plugin, handlerSchema);
      return;
    }
    this.logger.debug('Register site plugin in settings delegate:', plugin, handlerSchema, initResult);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const prefixedTitle = this.getPrefixedString(plugin.addon, handlerSchema.displaydata.title);
    _features_settings_services_settings_delegate__WEBPACK_IMPORTED_MODULE_15__.CoreSettingsDelegate.registerHandler(new _classes_handlers_settings_handler__WEBPACK_IMPORTED_MODULE_38__.CoreSitePluginsSettingsHandler(uniqueName, prefixedTitle, plugin, handlerSchema, initResult));
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the user profile delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of the init WS call.
   * @returns A string to identify the handler.
   */
  registerUserProfileHandler(plugin, handlerName, handlerSchema, initResult) {
    if (!handlerSchema.displaydata && !handlerSchema.displayinline) {
      // Required data not provided, stop.
      this.logger.warn('Ignore site plugin because it doesn\'t provide displaydata', plugin, handlerSchema);
      return;
    }
    this.logger.debug('Register site plugin in user profile delegate:', plugin, handlerSchema, initResult);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const prefixedTitle = this.getPrefixedString(plugin.addon, handlerSchema.displaydata?.title);
    // Only support LIST_ITEM and BUTTON.
    const handler = handlerSchema.type === _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_16__.CoreUserProfileHandlerType.BUTTON ? new _classes_handlers_user_button_user_handler__WEBPACK_IMPORTED_MODULE_39__.CoreSitePluginsUserProfileButtonHandler(uniqueName, prefixedTitle, plugin, handlerSchema, initResult) : new _classes_handlers_user_list_user_handler__WEBPACK_IMPORTED_MODULE_40__.CoreSitePluginsUserProfileListHandler(uniqueName, prefixedTitle, plugin, handlerSchema, initResult);
    _features_user_services_user_delegate__WEBPACK_IMPORTED_MODULE_16__.CoreUserDelegate.registerHandler(handler);
    if (initResult && initResult.restrict && initResult.restrict.courses) {
      // This handler is restricted to certan courses, store it in the list.
      this.courseRestrictHandlers[uniqueName] = {
        plugin,
        handlerName,
        handlerSchema,
        handler
      };
    }
    return uniqueName;
  }
  /**
   * Given a handler in a plugin, register it in the user profile field delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved with a string to identify the handler.
   */
  registerUserProfileFieldHandler(plugin, handlerName, handlerSchema) {
    return this.registerComponentInitHandler(plugin, handlerName, handlerSchema, _features_user_services_user_profile_field_delegate__WEBPACK_IMPORTED_MODULE_17__.CoreUserProfileFieldDelegate.instance, uniqueName => {
      const fieldType = (handlerSchema.moodlecomponent || plugin.component).replace('profilefield_', '');
      return new _classes_handlers_user_profile_field_handler__WEBPACK_IMPORTED_MODULE_41__.CoreSitePluginsUserProfileFieldHandler(uniqueName, fieldType);
    });
  }
  /**
   * Given a handler in a plugin, register it in the workshop assessment strategy delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @returns Promise resolved with a string to identify the handler.
   */
  registerWorkshopAssessmentStrategyHandler(plugin, handlerName, handlerSchema) {
    return this.registerComponentInitHandler(plugin, handlerName, handlerSchema, _addons_mod_workshop_services_assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_46__.AddonWorkshopAssessmentStrategyDelegate.instance, uniqueName => {
      const strategyName = (handlerSchema.moodlecomponent || plugin.component).replace('workshopform_', '');
      return new _classes_handlers_workshop_assessment_strategy_handler__WEBPACK_IMPORTED_MODULE_47__.CoreSitePluginsWorkshopAssessmentStrategyHandler(uniqueName, strategyName);
    });
  }
  /**
   * Reload the handlers that are restricted to certain courses.
   */
  reloadCourseRestrictHandlers() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!Object.keys(_this8.courseRestrictHandlers).length) {
        // No course restrict handlers, nothing to do.
        return;
      }
      yield Promise.all(Object.keys(_this8.courseRestrictHandlers).map(/*#__PURE__*/function () {
        var _ref4 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (name) {
          const data = _this8.courseRestrictHandlers[name];
          if (!data.handler || !data.handler.setInitResult) {
            // No handler or it doesn't implement a required function, ignore it.
            return;
          }
          // Mark the handler as being updated.
          data.handler.updatingInit && data.handler.updatingInit();
          try {
            const initResult = yield _this8.executeHandlerInit(data.plugin, data.handlerSchema);
            data.handler.setInitResult(initResult);
          } catch (error) {
            _this8.logger.error('Error reloading course restrict handler', error, data.plugin);
          }
        });
        return function (_x4) {
          return _ref4.apply(this, arguments);
        };
      }()));
      _static_events__WEBPACK_IMPORTED_MODULE_24__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_24__.CoreEvents.SITE_PLUGINS_COURSE_RESTRICT_UPDATED, {});
    })();
  }
  /**
   * Given a handler in a plugin, register it in the main menu home delegate.
   *
   * @param plugin Data of the plugin.
   * @param handlerName Name of the handler in the plugin.
   * @param handlerSchema Data about the handler.
   * @param initResult Result of the init WS call.
   * @returns A string to identify the handler.
   */
  registerMainMenuHomeHandler(plugin, handlerName, handlerSchema, initResult) {
    if (!handlerSchema.displaydata) {
      // Required data not provided, stop.
      this.logger.warn('Ignore site plugin because it doesn\'t provide displaydata', plugin, handlerSchema);
      return;
    }
    this.logger.debug('Register site plugin in main menu home delegate:', plugin, handlerSchema, initResult);
    // Create and register the handler.
    const uniqueName = _siteplugins__WEBPACK_IMPORTED_MODULE_42__.CoreSitePlugins.getHandlerUniqueName(plugin, handlerName);
    const prefixedTitle = this.getPrefixedString(plugin.addon, handlerSchema.displaydata.title);
    _features_mainmenu_services_home_delegate__WEBPACK_IMPORTED_MODULE_44__.CoreMainMenuHomeDelegate.registerHandler(new _classes_handlers_main_menu_home_handler__WEBPACK_IMPORTED_MODULE_45__.CoreSitePluginsMainMenuHomeHandler(uniqueName, prefixedTitle, plugin, handlerSchema, initResult));
    return uniqueName;
  }
  /**
   * Override some functions in a handler with the result of the JS returned by a get_content call.
   *
   * @param handler Handler to override.
   * @param result Result of the get_content call.
   */
  overrideHandlerFunctions(handler, result) {
    if (!result || !result.jsResult) {
      // No JS result, nothing to do.
      return;
    }
    // Override default handler functions with the result of the method JS.
    const jsResult = result.jsResult;
    const handlerProperties = _static_object__WEBPACK_IMPORTED_MODULE_51__.CoreObject.getAllPropertyNames(handler);
    for (const property of handlerProperties) {
      if (property !== 'constructor' && typeof handler[property] === 'function' && typeof jsResult[property] === 'function') {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
        handler[property] = jsResult[property].bind(handler);
      }
    }
  }
  static #_ = (() => _staticBlock = () => (this.HANDLER_DISABLED = 'core_site_plugins_helper_handler_disabled', this.ɵfac = function CoreSitePluginsInitService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsInitService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_58__["ɵɵdefineInjectable"]({
    token: CoreSitePluginsInitService,
    factory: CoreSitePluginsInitService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreSitePluginsInit = (0,_singletons__WEBPACK_IMPORTED_MODULE_43__.makeSingleton)(CoreSitePluginsInitService);

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_services_siteplugins-init_ts.js.map