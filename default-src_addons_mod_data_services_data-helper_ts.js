"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_data_services_data-helper_ts"],{

/***/ 57934
/*!*****************************************************!*\
  !*** ./src/addons/mod/data/services/data-helper.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataHelper: () => (/* binding */ AddonModDataHelper),
/* harmony export */   AddonModDataHelperProvider: () => (/* binding */ AddonModDataHelperProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/rating/services/rating-offline */ 32440);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./data */ 23917);
/* harmony import */ var _data_fields_delegate__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./data-fields-delegate */ 92931);
/* harmony import */ var _data_offline__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./data-offline */ 57587);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../constants */ 95209);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;

















/**
 * Service that provides helper functions for datas.
 */
class AddonModDataHelperProvider {
  /**
   * Returns the record with the offline actions applied.
   *
   * @param record Entry to modify.
   * @param offlineActions Offline data with the actions done.
   * @param fields Entry defined fields indexed by fieldid.
   * @returns Promise resolved when done.
   */
  applyOfflineActions(record, offlineActions, fields) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      offlineActions.forEach(action => {
        record.timemodified = Math.max(record.timemodified, action.timemodified);
        record.hasOffline = true;
        const offlineContents = {};
        switch (action.action) {
          case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.APPROVE:
            record.approved = true;
            break;
          case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.DISAPPROVE:
            record.approved = false;
            break;
          case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.DELETE:
            record.deleted = true;
            break;
          case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.ADD:
          case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.EDIT:
            record.groupid = action.groupid;
            action.fields.forEach(offlineContent => {
              if (offlineContents[offlineContent.fieldid] === undefined) {
                offlineContents[offlineContent.fieldid] = {};
              }
              if (offlineContent.subfield) {
                offlineContents[offlineContent.fieldid][offlineContent.subfield] = _static_text__WEBPACK_IMPORTED_MODULE_6__.CoreText.parseJSON(offlineContent.value, '');
              } else {
                offlineContents[offlineContent.fieldid][''] = _static_text__WEBPACK_IMPORTED_MODULE_6__.CoreText.parseJSON(offlineContent.value, '');
              }
            });
            // Override field contents.
            fields.forEach(field => {
              if (_data_fields_delegate__WEBPACK_IMPORTED_MODULE_11__.AddonModDataFieldsDelegate.hasFiles(field)) {
                promises.push(_this.getStoredFiles(record.dataid, record.id, field.id).then(offlineFiles => {
                  record.contents[field.id] = _data_fields_delegate__WEBPACK_IMPORTED_MODULE_11__.AddonModDataFieldsDelegate.overrideData(field, record.contents[field.id], offlineContents[field.id], offlineFiles);
                  record.contents[field.id].fieldid = field.id;
                  return;
                }));
              } else {
                record.contents[field.id] = _data_fields_delegate__WEBPACK_IMPORTED_MODULE_11__.AddonModDataFieldsDelegate.overrideData(field, record.contents[field.id], offlineContents[field.id]);
                record.contents[field.id].fieldid = field.id;
              }
            });
            break;
          default:
            break;
        }
      });
      yield Promise.all(promises);
      return record;
    })();
  }
  /**
   * Approve or disapprove a database entry.
   *
   * @param dataId Database ID.
   * @param entryId Entry ID.
   * @param approve True to approve, false to disapprove.
   * @param courseId Course ID. It not defined, it will be fetched.
   * @param siteId Site ID. If not defined, current site.
   */
  approveOrDisapproveEntry(dataId, entryId, approve, courseId, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getCurrentSiteId();
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_15__.CoreLoadings.show('core.sending', true);
      try {
        courseId = yield _this2.getActivityCourseIdIfNotSet(dataId, courseId, siteId);
        try {
          // Approve/disapprove entry.
          yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.approveEntry(dataId, entryId, approve, courseId, siteId);
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.errorapproving')
          });
          throw error;
        }
        const promises = [];
        promises.push(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.invalidateEntryData(dataId, entryId, siteId));
        promises.push(_data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.invalidateEntriesData(dataId, siteId));
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(Promise.all(promises));
        _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_DATA_ENTRY_CHANGED, {
          dataId: dataId,
          entryId: entryId
        }, siteId);
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_14__.CoreToasts.show({
          message: approve ? 'addon.mod_data.recordapproved' : 'addon.mod_data.recorddisapproved',
          translateMessage: true,
          duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_14__.ToastDuration.LONG
        });
      } catch {
        // Ignore error, it was already displayed.
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Displays fields for being shown.
   *
   * @param template Template HMTL.
   * @param fields Fields that defines every content in the entry.
   * @param entry Entry.
   * @param mode Mode list or show.
   * @param actions Actions that can be performed to the record.
   * @param options Show fields options (sortBy, offset, etc).
   *
   * @returns Generated HTML.
   */
  displayShowFields(template, fields, entry, mode, actions, options = {}) {
    if (!template) {
      return '';
    }
    const replaceAll = (text, pattern, replacement) => {
      const escapedPattern = pattern.replace(/[-[\]/{}()*+?.\\^$|]/g, '\\$&');
      return text.replace(new RegExp(escapedPattern, 'gi'), replacement);
    };
    const replaceFields = (template, useRawContent) => {
      fields.forEach(field => {
        if (useRawContent) {
          // Replace field with unprocessed content.
          template = replaceAll(template, `[[${field.name}]]`, entry.contents[field.id]?.content ?? '');
        } else {
          // Replace field by a generic directive.
          const render = `<addon-mod-data-field-plugin [field]="fields[${field.id}]" mode="${mode}" \
                         [database]="database" [value]="entries[${entry.id}].contents[${field.id}]" \
                         [recordHasOffline]="${entry.hasOffline ? 'true' : 'false'}" \
                         (gotoEntry)="gotoEntry($event)"></addon-mod-data-field-plugin>`;
          template = replaceAll(template, `[[${field.name}]]`, render);
        }
        // Replace the field name tag.
        template = replaceAll(template, `[[${field.name}#name]]`, field.name);
        // Replace the field description tag.
        template = replaceAll(template, `[[${field.name}#description]]`, field.description);
      });
      return template;
    };
    // First, replace fields inside attributes.
    // We can't use convertTextToHTMLElement because it removes elements that
    // are not allowed as a child of <div>, like <li> or <tr>.
    const templateElement = document.createElement('template');
    templateElement.innerHTML = template;
    templateElement.content.querySelectorAll('*').forEach(element => {
      for (const name of element.getAttributeNames()) {
        const value = element.getAttribute(name) ?? '';
        if (value.match(/\[\[.*\]\]/)) {
          element.setAttribute(name, replaceFields(value, true));
        }
      }
    });
    template = templateElement.innerHTML;
    // Replace fields inside elements.
    template = replaceFields(template, false);
    // Replace actions.
    for (const action in actions) {
      const replaceRegex = new RegExp(`##${action}##`, 'gi');
      // Is enabled?
      if (!actions[action]) {
        template = template.replace(replaceRegex, '');
        continue;
      }
      if (action === _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.MOREURL) {
        // Render more url directly because it can be part of an HTML attribute.
        template = template.replace(replaceRegex, _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getRequiredCurrentSite().getURL() + `/mod/data/view.php?d={{database.id}}&rid=${entry.id}`);
        continue;
      } else if (action === _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.APPROVALSTATUS) {
        template = template.replace(replaceRegex, entry.approved ? '' : `<ion-badge color="warning">${_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.notapproved')}</ion-badge>`);
        continue;
      } else if (action === _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.APPROVALSTATUSCLASS) {
        template = template.replace(replaceRegex, entry.approved ? 'approved' : 'notapproved');
        continue;
      } else if (action === _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.ID) {
        template = template.replace(replaceRegex, entry.id.toString());
        continue;
      }
      template = template.replace(replaceRegex, `<addon-mod-data-action action="${action}" [entry]="entries[${entry.id}]" mode="${mode}" ` + '[database]="database" [access]="access" [title]="title" ' + (options.offset !== undefined ? `[offset]="${options.offset}" ` : '') + (options.sortBy !== undefined ? `[sortBy]="${options.sortBy}" ` : '') + (options.sortDirection !== undefined ? `sortDirection="${options.sortDirection}" ` : '') + '[group]="group"></addon-mod-data-action>');
    }
    // Replace otherfields found on template.
    const regex = new RegExp('##otherfields##', 'gi');
    if (!template.match(regex)) {
      return template;
    }
    const unusedFields = fields.filter(field => !template.includes(`[field]="fields[${field.id}]`)).map(field => `<p><strong>${field.name}</strong></p>` + '<p><addon-mod-data-field-plugin [field]="fields[' + field.id + ']" [value]="entries[' + entry.id + '].contents[' + field.id + ']" mode="' + mode + '" [database]="database" (gotoEntry)="gotoEntry($event)">' + '</addon-mod-data-field-plugin></p>');
    return template.replace(regex, unusedFields.join(''));
  }
  /**
   * Get online and offline entries, or search entries.
   *
   * @param database Database object.
   * @param fields The fields that define the contents.
   * @param options Other options.
   * @returns Promise resolved when the database is retrieved.
   */
  fetchEntries(_x, _x2) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (database, fields, options = {}) {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getSite(options.siteId);
      options.groupId = options.groupId || 0;
      options.page = options.page || 0;
      const offlineActions = {};
      const result = {
        entries: [],
        totalcount: 0
      };
      const offlineEntries = [];
      options.siteId = site.id;
      const offlinePromise = _data_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModDataOffline.getDatabaseEntries(database.id, site.id).then(actions => {
        result.hasOfflineActions = !!actions.length;
        actions.forEach(action => {
          if (offlineActions[action.entryid] === undefined) {
            offlineActions[action.entryid] = [];
          }
          offlineActions[action.entryid].push(action);
          // We only display new entries in the first page when not searching.
          if (action.action === _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataAction.ADD && options.page === 0 && !options.search && !options.advSearch && (!action.groupid || !options.groupId || action.groupid === options.groupId)) {
            offlineEntries.push({
              id: action.entryid,
              canmanageentry: true,
              approved: !database.approval || database.manageapproved,
              dataid: database.id,
              groupid: action.groupid,
              timecreated: action.timemodified,
              timemodified: action.timemodified,
              userid: site.getUserId(),
              fullname: site.getInfo()?.fullname,
              contents: {}
            });
          }
        });
        // Sort offline entries by creation time.
        offlineEntries.sort((a, b) => b.timecreated - a.timecreated);
        return;
      });
      const ratingsPromise = _features_rating_services_rating_offline__WEBPACK_IMPORTED_MODULE_3__.CoreRatingOffline.hasRatings('mod_data', 'entry', "module" /* ContextLevel.MODULE */, database.coursemodule).then(hasRatings => {
        result.hasOfflineRatings = hasRatings;
        return;
      });
      let fetchPromise;
      if (options.search || options.advSearch) {
        fetchPromise = _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.searchEntries(database.id, options).then(searchResult => {
          result.entries = searchResult.entries;
          result.totalcount = searchResult.totalcount;
          result.maxcount = searchResult.maxcount;
          return;
        });
      } else {
        fetchPromise = _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getEntries(database.id, options).then(entriesResult => {
          result.entries = entriesResult.entries;
          result.totalcount = entriesResult.totalcount;
          return;
        });
      }
      yield Promise.all([offlinePromise, ratingsPromise, fetchPromise]);
      // Apply offline actions to online and offline entries.
      const promises = [];
      result.entries.forEach(entry => {
        promises.push(_this3.applyOfflineActions(entry, offlineActions[entry.id] || [], fields));
      });
      offlineEntries.forEach(entry => {
        promises.push(_this3.applyOfflineActions(entry, offlineActions[entry.id] || [], fields));
      });
      result.offlineEntries = offlineEntries;
      yield Promise.all(promises);
      return result;
    }).apply(this, arguments);
  }
  /**
   * Fetch an online or offline entry.
   *
   * @param database Database.
   * @param fields List of database fields.
   * @param entryId Entry ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the entry.
   */
  fetchEntry(database, fields, entryId, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getSite(siteId);
      const offlineActions = yield _data_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModDataOffline.getEntryActions(database.id, entryId, site.id);
      let response;
      if (entryId > 0) {
        // Online entry.
        response = yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.getEntry(database.id, entryId, {
          cmId: database.coursemodule,
          siteId: site.id
        });
      } else {
        // Offline entry or new entry.
        response = {
          entry: {
            id: entryId,
            userid: site.getUserId(),
            groupid: 0,
            dataid: database.id,
            timecreated: -entryId,
            timemodified: -entryId,
            approved: !database.approval || database.manageapproved,
            canmanageentry: true,
            fullname: site.getInfo()?.fullname,
            contents: {}
          }
        };
      }
      yield _this4.applyOfflineActions(response.entry, offlineActions, fields);
      return response;
    })();
  }
  /**
   * Returns an object with all the actions that the user can do over the record.
   *
   * @param database Database activity.
   * @param accessInfo Access info to the activity.
   * @param entry Entry or record where the actions will be performed.
   * @param mode Mode of the template where the entry is being shown. It can affect to some actions like "more".
   * @returns Keyed with the action names and boolean to evaluate if it can or cannot be done.
   */
  getActions(database, accessInfo, entry, mode) {
    return {
      add: false,
      // Not directly used on entries.
      more: true,
      moreurl: true,
      user: true,
      userpicture: true,
      timeadded: true,
      timemodified: true,
      tags: true,
      id: true,
      edit: entry.canmanageentry && !entry.deleted,
      // This already checks capabilities and readonly period.
      delete: entry.canmanageentry,
      approve: database.approval && accessInfo.canapprove && !entry.approved && !entry.deleted,
      disapprove: database.approval && accessInfo.canapprove && entry.approved && !entry.deleted,
      approvalstatus: database.approval,
      approvalstatusclass: database.approval,
      comments: database.comments,
      actionsmenu: entry.canmanageentry || database.approval && accessInfo.canapprove && !entry.deleted || mode === _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataTemplateMode.LIST,
      // Unsupported actions.
      delcheck: false,
      export: false
    };
  }
  /**
   * Convenience function to get the course id of the database.
   *
   * @param dataId Database id.
   * @param courseId Course id, if known.
   * @param siteId Site id, if not set, current site will be used.
   * @returns Resolved with course Id when done.
   */
  getActivityCourseIdIfNotSet(dataId, courseId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (courseId) {
        return courseId;
      }
      const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicInfoByInstance(dataId, _constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_DATA_MODNAME, {
        siteId,
        readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
      });
      return module.course;
    })();
  }
  /**
   * Returns the default template of a certain type.
   *
   * @param type Type of template.
   * @param fields List of database fields.
   * @returns Template HTML.
   */
  getDefaultTemplate(type, fields) {
    switch (type) {
      case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataTemplateType.LIST:
        return this.getDefaultListTemplate(fields);
      case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataTemplateType.SINGLE:
        return this.getDefaultSingleTemplate(fields);
      case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataTemplateType.SEARCH:
        return this.getDefaultSearchTemplate(fields);
      case _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataTemplateType.ADD:
        return this.getDefaultAddTemplate(fields);
    }
    return '';
  }
  /**
   * Returns the default template for the list view.
   *
   * @param fields List of database fields.
   * @returns Template HTML.
   */
  getDefaultListTemplate(fields) {
    const html = [];
    html.push(`<ion-card class="defaulttemplate-listentry">
            <ion-item class="ion-text-wrap" lines="full">
                ##userpicture##
                <ion-label>
                    <p class="item-heading">##user##</p>
                    <p class="data-timeinfo">##timeadded##</p>
                    <p class="data-timeinfo">
                        <strong>${_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.datemodified')}</strong>&nbsp;##timemodified##
                    </p>
                </ion-label>
                <div slot="end" class="ion-text-end">
                    ##actionsmenu##
                    <p class="ion-text-end ##approvalstatusclass##">##approvalstatus##</p>
                </div>
            </ion-item>

            <ion-item class="ion-text-wrap defaulttemplate-list-body"><ion-label>`);
    fields.forEach(field => {
      html.push(`
            <ion-row class="ion-margin-vertical ion-align-items-start ion-justify-content-start">
                <ion-col size="4" size-lg="3"><strong>${field.name}</strong></ion-col>
                <ion-col size="8" size-lg="9">[[${field.name}]]</ion-col>
            </ion-row>`);
    });
    html.push('##tags##</ion-label></ion-item></ion-card>');
    return html.join('');
  }
  /**
   * Returns the default template for the add view.
   *
   * @param fields List of database fields.
   * @returns Template HTML.
   */
  getDefaultAddTemplate(fields) {
    const html = [];
    html.push('<div class="defaulttemplate-addentry">');
    fields.forEach(field => {
      html.push(`
            <div class="ion-text-wrap edit-field">
                <p><strong>${field.name}</strong></p>
                [[${field.name}]]
            </div>`);
    });
    html.push('##otherfields## ##tags##</div>');
    return html.join('');
  }
  /**
   * Returns the default template for the single view.
   *
   * @param fields List of database fields.
   * @returns Template HTML.
   */
  getDefaultSingleTemplate(fields) {
    const html = [];
    html.push(`<div class="defaulttemplate-single">
            <div class="defaulttemplate-single-body">
            <ion-item class="ion-text-wrap" lines="full">
                ##userpicture##
                <ion-label>
                    <p class="item-heading">##user##</p>
                    <p class="data-timeinfo">##timeadded##</p>
                    <p class="data-timeinfo">
                        <strong>${_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.datemodified')}</strong>&nbsp;##timemodified##
                    </p>
                </ion-label>
                <div slot="end" class="ion-text-end">
                    ##actionsmenu##
                    <p class="ion-text-end ##approvalstatusclass##">##approvalstatus##</p>
                </div>
            </ion-item>`);
    fields.forEach(field => {
      html.push(`
            <ion-item class="ion-text-wrap" lines="none"><ion-label>
                <p class="item-heading"><strong>${field.name}</strong></p>
                <p>[[${field.name}]]</p>
            </ion-label></ion-item>`);
    });
    html.push('##otherfields## ##tags##</ion-label></ion-item></div></div>');
    return html.join('');
  }
  /**
   * Returns the default template for the search view.
   *
   * @param fields List of database fields.
   * @returns Template HTML.
   */
  getDefaultSearchTemplate(fields) {
    const html = [];
    html.push('<div class="defaulttemplate-asearch">');
    html.push(`
            <div class="ion-text-wrap search-field">
                <p><strong>${_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.authorfirstname')}</strong></p>
                ##firstname##
            </div>`);
    html.push(`
            <div class="ion-text-wrap search-field">
                <p><strong>${_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.authorlastname')}</strong></p>
                ##lastname##
            </div>`);
    fields.forEach(field => {
      html.push(`
            <div class="ion-text-wrap search-field">
                <p><strong>${field.name}</strong></p>
                [[${field.name}]]
            </div>`);
    });
    html.push('##tags##</div>');
    return html.join('');
  }
  /**
   * Retrieve the entered data in the edit form.
   * We don't use ng-model because it doesn't detect changes done by JavaScript.
   *
   * @param inputData Array with the entered form values.
   * @param fields Fields that defines every content in the entry.
   * @param dataId Database Id. If set, files will be uploaded and itemId set.
   * @param entryId Entry Id.
   * @param entryContents Original entry contents.
   * @param offline True to prepare the data for an offline uploading, false otherwise.
   * @param siteId Site ID. If not defined, current site.
   * @returns That contains object with the answers.
   */
  getEditDataFromForm(_x3, _x4, _x5, _x6, _x7) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (inputData, fields, dataId, entryId, entryContents, offline = false, siteId) {
      if (!inputData) {
        return [];
      }
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getCurrentSiteId();
      // Filter and translate fields to each field plugin.
      const entryFieldDataToSend = [];
      const promises = fields.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (field) {
          const fieldData = _data_fields_delegate__WEBPACK_IMPORTED_MODULE_11__.AddonModDataFieldsDelegate.getFieldEditData(field, inputData, entryContents[field.id]);
          if (!fieldData) {
            return;
          }
          const proms = fieldData.map(/*#__PURE__*/function () {
            var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (fieldSubdata) {
              let value = fieldSubdata.value;
              // Upload Files if asked.
              if (dataId && fieldSubdata.files) {
                value = yield _this5.uploadOrStoreFiles(dataId, 0, entryId, fieldSubdata.fieldid, fieldSubdata.files, offline, siteId);
              }
              // WS wants values in JSON format.
              entryFieldDataToSend.push({
                fieldid: fieldSubdata.fieldid,
                subfield: fieldSubdata.subfield ?? '',
                value: value || value === 0 ? JSON.stringify(value) : ''
              });
              return;
            });
            return function (_x9) {
              return _ref2.apply(this, arguments);
            };
          }());
          yield Promise.all(proms);
        });
        return function (_x8) {
          return _ref.apply(this, arguments);
        };
      }());
      yield Promise.all(promises);
      return entryFieldDataToSend;
    }).apply(this, arguments);
  }
  /**
   * Retrieve the temp files to be updated.
   *
   * @param inputData Array with the entered form values.
   * @param fields Fields that defines every content in the entry.
   * @param entryContents Original entry contents indexed by field id.
   * @returns That contains object with the files.
   */
  getEditTmpFiles(inputData, fields, entryContents) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!inputData) {
        return [];
      }
      // Filter and translate fields to each field plugin.
      const promises = fields.map(field => _data_fields_delegate__WEBPACK_IMPORTED_MODULE_11__.AddonModDataFieldsDelegate.getFieldEditFiles(field, inputData, entryContents[field.id]));
      const fieldsFiles = yield Promise.all(promises);
      return fieldsFiles.reduce((files, fieldFiles) => files.concat(fieldFiles), []);
    })();
  }
  /**
   * Get a list of stored attachment files for a new entry. See $mmaModDataHelper#storeFiles.
   *
   * @param dataId Database ID.
   * @param entryId Entry ID or, if creating, timemodified.
   * @param fieldId Field ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the files.
   */
  getStoredFiles(dataId, entryId, fieldId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const folderPath = yield _data_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModDataOffline.getEntryFieldFolder(dataId, entryId, fieldId, siteId);
      try {
        return yield _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.getStoredFiles(folderPath);
      } catch {
        // Ignore not found files.
        return [];
      }
    })();
  }
  /**
   * Returns the template of a certain type.
   *
   * @param data Database object.
   * @param type Type of template.
   * @param fields List of database fields.
   * @returns Template HTML.
   */
  getTemplate(data, type, fields) {
    let template = data[type] || this.getDefaultTemplate(type, fields);
    if (type !== _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataTemplateType.LIST_HEADER && type !== _constants__WEBPACK_IMPORTED_MODULE_13__.AddonModDataTemplateType.LIST_FOOTER) {
      // Try to fix syntax errors so the template can be parsed by Angular.
      template = _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.fixHtml(template);
    }
    // Add core-link directive to links.
    template = template.replace(/<a ([^>]*href="[^>]*)>/ig, (match, attributes) => `<a core-link capture="true" ${attributes}>`);
    // Escape { and } so Angular doesn't treat them as expressions.
    // They're converted to {{ '{' }} or similar, as suggested by the Angular error message.
    template = template.replace(/([{}]+)/g, '{{ \'$1\' }}');
    return template;
  }
  /**
   * Check if data has been changed by the user.
   *
   * @param inputData Object with the entered form values.
   * @param fields Fields that defines every content in the entry.
   * @param entryContents Original entry contents indexed by field id.
   * @returns True if changed, false if not.
   */
  hasEditDataChanged(inputData, fields, entryContents) {
    return fields.some(field => _data_fields_delegate__WEBPACK_IMPORTED_MODULE_11__.AddonModDataFieldsDelegate.hasFieldDataChanged(field, inputData, entryContents[field.id]));
  }
  /**
   * Displays a confirmation modal for deleting an entry.
   *
   * @param dataId Database ID.
   * @param entryId Entry ID.
   * @param courseId Course ID. It not defined, it will be fetched.
   * @param siteId Site ID. If not defined, current site.
   */
  showDeleteEntryModal(dataId, entryId, courseId, siteId) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getCurrentSiteId();
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.confirmdeleterecord'));
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_15__.CoreLoadings.show();
        try {
          if (entryId > 0) {
            courseId = yield _this6.getActivityCourseIdIfNotSet(dataId, courseId, siteId);
          }
          if (courseId) {
            yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.deleteEntry(dataId, entryId, courseId, siteId);
          }
        } catch (message) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__.CoreAlerts.showError(message, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('addon.mod_data.errordeleting')
          });
          modal.dismiss();
          return;
        }
        try {
          yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.invalidateEntryData(dataId, entryId, siteId);
          yield _data__WEBPACK_IMPORTED_MODULE_10__.AddonModData.invalidateEntriesData(dataId, siteId);
        } catch {
          // Ignore errors.
        }
        _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_DATA_ENTRY_CHANGED, {
          dataId,
          entryId,
          deleted: true
        }, siteId);
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_14__.CoreToasts.show({
          message: 'addon.mod_data.recorddeleted',
          translateMessage: true,
          duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_14__.ToastDuration.LONG
        });
        modal.dismiss();
      } catch {
        // Ignore error, it was already displayed.
      }
    })();
  }
  /**
   * Given a list of files (either online files or local files), store the local files in a local folder
   * to be submitted later.
   *
   * @param dataId Database ID.
   * @param entryId Entry ID or, if creating, timemodified.
   * @param fieldId Field ID.
   * @param files List of files.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if success, rejected otherwise.
   */
  storeFiles(dataId, entryId, fieldId, files, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the folder where to store the files.
      const folderPath = yield _data_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModDataOffline.getEntryFieldFolder(dataId, entryId, fieldId, siteId);
      return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.storeFilesToUpload(folderPath, files);
    })();
  }
  uploadOrStoreFiles(_x0) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (dataId, itemId = 0, entryId, fieldId, files, offline, siteId) {
      if (offline) {
        return _this7.storeFiles(dataId, entryId, fieldId, files, siteId);
      }
      if (!files.length) {
        return 0;
      }
      return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.uploadOrReuploadFiles(files, _constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_DATA_COMPONENT_LEGACY, itemId, siteId);
    }).apply(this, arguments);
  }
  /**
   * Get data components to compile.
   *
   * @returns Database components to compile.
   */
  getComponentsToCompile() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModDataFieldPluginComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_data_components_field-plugin_field-plugin_ts").then(__webpack_require__.bind(__webpack_require__, /*! @addons/mod/data/components/field-plugin/field-plugin */ 85788));
      const {
        AddonModDataActionComponent
      } = yield Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_tag_components_list_list_ts"), __webpack_require__.e("src_addons_mod_data_components_action_action_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/mod/data/components/action/action */ 36488));
      return [AddonModDataFieldPluginComponent, AddonModDataActionComponent];
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModDataHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModDataHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵdefineInjectable"]({
    token: AddonModDataHelperProvider,
    factory: AddonModDataHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModDataHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_8__.makeSingleton)(AddonModDataHelperProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_data_services_data-helper_ts.js.map