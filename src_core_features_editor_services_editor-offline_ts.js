"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_editor_services_editor-offline_ts"],{

/***/ 73312
/*!*************************************************************!*\
  !*** ./src/core/features/editor/services/editor-offline.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreEditorOffline: () => (/* binding */ CoreEditorOffline),
/* harmony export */   CoreEditorOfflineProvider: () => (/* binding */ CoreEditorOfflineProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _database_editor__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./database/editor */ 63316);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;







/**
 * Service with features regarding rich text editor in offline.
 */
class CoreEditorOfflineProvider {
  constructor() {
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_5__.CoreLogger.getInstance('CoreEditorOfflineProvider');
  }
  /**
   * Delete a draft from DB.
   *
   * @param contextLevel Context level.
   * @param contextInstanceId The instance ID related to the context.
   * @param elementId Element ID.
   * @param extraParams Object with extra params to identify the draft.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when done.
   */
  deleteDraft(contextLevel, contextInstanceId, elementId, extraParams, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const db = yield _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getSiteDb(siteId);
        const params = _this.fixDraftPrimaryData(contextLevel, contextInstanceId, elementId, extraParams);
        yield db.deleteRecords(_database_editor__WEBPACK_IMPORTED_MODULE_6__.DRAFT_TABLE, params);
      } catch {
        // Ignore errors, probably no draft stored.
      }
    })();
  }
  /**
   * Return an object with the draft primary data converted to the right format.
   *
   * @param contextLevel Context level.
   * @param contextInstanceId The instance ID related to the context.
   * @param elementId Element ID.
   * @param extraParams Object with extra params to identify the draft.
   * @returns Object with the fixed primary data.
   */
  fixDraftPrimaryData(contextLevel, contextInstanceId, elementId, extraParams) {
    return {
      contextlevel: contextLevel,
      contextinstanceid: contextInstanceId,
      elementid: elementId,
      extraparams: _static_object__WEBPACK_IMPORTED_MODULE_3__.CoreObject.sortAndStringify(extraParams || {})
    };
  }
  /**
   * Get a draft from DB.
   *
   * @param contextLevel Context level.
   * @param contextInstanceId The instance ID related to the context.
   * @param elementId Element ID.
   * @param extraParams Object with extra params to identify the draft.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the draft data. Undefined if no draft stored.
   */
  getDraft(contextLevel, contextInstanceId, elementId, extraParams, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const db = yield _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getSiteDb(siteId);
      const params = _this2.fixDraftPrimaryData(contextLevel, contextInstanceId, elementId, extraParams);
      return db.getRecord(_database_editor__WEBPACK_IMPORTED_MODULE_6__.DRAFT_TABLE, params);
    })();
  }
  /**
   * Get draft to resume it.
   *
   * @param contextLevel Context level.
   * @param contextInstanceId The instance ID related to the context.
   * @param elementId Element ID.
   * @param extraParams Object with extra params to identify the draft.
   * @param pageInstance Unique identifier to prevent storing data from several sources at the same time.
   * @param originalContent Original content of the editor.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the draft data. Undefined if no draft stored.
   */
  resumeDraft(contextLevel, contextInstanceId, elementId, extraParams, pageInstance, originalContent, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        // Check if there is a draft stored.
        const entry = yield _this3.getDraft(contextLevel, contextInstanceId, elementId, extraParams, siteId);
        // There is a draft stored. Update its page instance.
        try {
          const db = yield _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getSiteDb(siteId);
          entry.pageinstance = pageInstance;
          entry.timemodified = Date.now();
          if (originalContent && entry.originalcontent != originalContent) {
            entry.originalcontent = originalContent;
            entry.drafttext = ''; // "Discard" the draft.
          }
          yield db.insertRecord(_database_editor__WEBPACK_IMPORTED_MODULE_6__.DRAFT_TABLE, entry);
        } catch {
          // Ignore errors saving the draft. It shouldn't happen.
        }
        return entry;
      } catch {
        // No draft stored. Store an empty draft to save the pageinstance.
        yield _this3.saveDraft(contextLevel, contextInstanceId, elementId, extraParams, pageInstance, '', originalContent, siteId);
      }
    })();
  }
  /**
   * Save a draft in DB.
   *
   * @param contextLevel Context level.
   * @param contextInstanceId The instance ID related to the context.
   * @param elementId Element ID.
   * @param extraParams Object with extra params to identify the draft.
   * @param pageInstance Unique identifier to prevent storing data from several sources at the same time.
   * @param draftText The text to store.
   * @param originalContent Original content of the editor.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when done.
   */
  saveDraft(contextLevel, contextInstanceId, elementId, extraParams, pageInstance, draftText, originalContent, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let timecreated = Date.now();
      let entry;
      // Check if there is a draft already stored.
      try {
        entry = yield _this4.getDraft(contextLevel, contextInstanceId, elementId, extraParams, siteId);
        timecreated = entry.timecreated || timecreated;
      } catch {
        // No draft already stored.
      }
      if (entry) {
        if (entry.pageinstance != pageInstance) {
          _this4.logger.warn(`Discarding draft because of pageinstance. Context '${contextLevel}' '${contextInstanceId}', ` + `element '${elementId}'`);
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Draft was discarded because it was modified in another page.');
        }
        if (!originalContent) {
          // Original content not set, use the one in the entry.
          originalContent = entry.originalcontent;
        }
      }
      const db = yield _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getSiteDb(siteId);
      const data = _this4.fixDraftPrimaryData(contextLevel, contextInstanceId, elementId, extraParams);
      data.drafttext = (draftText || '').trim();
      data.pageinstance = pageInstance;
      data.timecreated = timecreated;
      data.timemodified = Date.now();
      if (originalContent) {
        data.originalcontent = originalContent;
      }
      yield db.insertRecord(_database_editor__WEBPACK_IMPORTED_MODULE_6__.DRAFT_TABLE, data);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreEditorOfflineProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreEditorOfflineProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({
    token: CoreEditorOfflineProvider,
    factory: CoreEditorOfflineProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreEditorOffline = (0,_singletons__WEBPACK_IMPORTED_MODULE_4__.makeSingleton)(CoreEditorOfflineProvider);

/***/ }

}]);
//# sourceMappingURL=src_core_features_editor_services_editor-offline_ts.js.map