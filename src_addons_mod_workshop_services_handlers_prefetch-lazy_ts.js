"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_services_handlers_prefetch-lazy_ts"],{

/***/ 3770
/*!********************************************************************!*\
  !*** ./src/addons/mod/workshop/services/handlers/prefetch-lazy.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopPrefetchHandler: () => (/* binding */ AddonModWorkshopPrefetchHandler),
/* harmony export */   AddonModWorkshopPrefetchHandlerLazyService: () => (/* binding */ AddonModWorkshopPrefetchHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _workshop__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../workshop */ 67193);
/* harmony import */ var _workshop_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../workshop-helper */ 80178);
/* harmony import */ var _workshop_sync__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../workshop-sync */ 36553);
/* harmony import */ var _addons_mod_workshop_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @addons/mod/workshop/services/handlers/prefetch */ 34751);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../constants */ 81552);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;















/**
 * Handler to prefetch workshops.
 */
class AddonModWorkshopPrefetchHandlerLazyService extends _addons_mod_workshop_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopPrefetchHandlerService {
  /**
   * @inheritdoc
   */
  getFiles(module, courseId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const info = yield _this.getWorkshopInfoHelper(module, courseId, {
        omitFail: true
      });
      return info.files;
    })();
  }
  /**
   * Helper function to get all workshop info just once.
   *
   * @param module Module to get the files.
   * @param courseId Course ID the module belongs to.
   * @param options Other options.
   * @returns Promise resolved with the info fetched.
   */
  getWorkshopInfoHelper(_x, _x2) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (module, courseId, options = {}) {
      let groups = [];
      let files = [];
      let workshop;
      let access;
      const modOptions = {
        cmId: module.id,
        ...options // Include all options.
      };
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getSite(options.siteId);
      options.siteId = options.siteId ?? site.getId();
      const userId = site.getUserId();
      try {
        workshop = yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getWorkshop(courseId, module.id, options);
      } catch (error) {
        if (options.omitFail) {
          // Any error, return the info we have.
          return {
            groups: [],
            files: []
          };
        }
        throw error;
      }
      try {
        files = _this2.getIntroFilesFromInstance(module, workshop);
        files = files.concat(workshop.instructauthorsfiles || []).concat(workshop.instructreviewersfiles || []);
        access = yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getWorkshopAccessInformation(workshop.id, modOptions);
        if (access.canviewallsubmissions) {
          const groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.getActivityGroupInfo(module.id, false, undefined, options.siteId);
          if (!groupInfo.groups || groupInfo.groups.length === 0) {
            groupInfo.groups = [{
              id: 0,
              name: ''
            }];
          }
          groups = groupInfo.groups;
        }
        const phases = yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getUserPlanPhases(workshop.id, modOptions);
        // Get submission phase info.
        const submissionPhase = phases[20 /* AddonModWorkshopPhase.PHASE_SUBMISSION */];
        const canSubmit = _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canSubmit(workshop, access, submissionPhase.tasks);
        const canAssess = _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canAssess(workshop, access);
        const promises = [];
        if (canSubmit) {
          promises.push(_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.getUserSubmission(workshop.id, {
            userId,
            cmId: module.id,
            canEdit: access.modifyingsubmissionallowed
          }).then(submission => {
            if (submission) {
              files = files.concat(submission.contentfiles || []).concat(submission.attachmentfiles || []);
            }
            return;
          }));
        }
        if (access.canviewallsubmissions && workshop.phase >= 20 /* AddonModWorkshopPhase.PHASE_SUBMISSION */) {
          promises.push(_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getSubmissions(workshop.id, modOptions).then(/*#__PURE__*/function () {
            var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (submissions) {
              yield Promise.all(submissions.map(/*#__PURE__*/function () {
                var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (submission) {
                  files = files.concat(submission.contentfiles || []).concat(submission.attachmentfiles || []);
                  const assessments = yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getSubmissionAssessments(workshop.id, submission.id, {
                    cmId: module.id
                  });
                  assessments.forEach(assessment => {
                    files = files.concat(assessment.feedbackattachmentfiles).concat(assessment.feedbackcontentfiles);
                  });
                  if (workshop.phase >= 30 /* AddonModWorkshopPhase.PHASE_ASSESSMENT */ && canAssess) {
                    yield Promise.all(assessments.map(assessment => _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.getReviewerAssessmentById(workshop.id, assessment.id, {
                      ...modOptions,
                      canAssess: access && _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canEditAssessments(workshop, access)
                    })));
                  }
                });
                return function (_x4) {
                  return _ref2.apply(this, arguments);
                };
              }()));
              return;
            });
            return function (_x3) {
              return _ref.apply(this, arguments);
            };
          }()));
        }
        // Get assessment files.
        if (workshop.phase >= 30 /* AddonModWorkshopPhase.PHASE_ASSESSMENT */ && canAssess) {
          promises.push(_workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.getReviewerAssessments(workshop.id, {
            ...modOptions,
            canAssess: _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canEditAssessments(workshop, access)
          }).then(assessments => {
            assessments.forEach(assessment => {
              files = files.concat(assessment.feedbackattachmentfiles).concat(assessment.feedbackcontentfiles);
            });
            return;
          }));
        }
        yield Promise.all(promises);
        return {
          workshop,
          groups,
          files: files.filter(file => file !== undefined)
        };
      } catch (error) {
        if (options.omitFail) {
          // Any error, return the info we have.
          return {
            workshop,
            groups,
            files: files.filter(file => file !== undefined)
          };
        }
        throw error;
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  invalidateContent(moduleId, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.invalidateContent(moduleId, courseId);
    })();
  }
  /**
   * Check if a module can be downloaded. If the function is not defined, we assume that all modules are downloadable.
   *
   * @param module Module.
   * @param courseId Course ID the module belongs to.
   * @returns Whether the module can be downloaded. The promise should never be rejected.
   */
  isDownloadable(module, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const workshop = yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getWorkshop(courseId, module.id, {
        readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
      });
      const accessData = yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getWorkshopAccessInformation(workshop.id, {
        cmId: module.id
      });
      // Check if workshop is setup by phase.
      return accessData.canswitchphase || workshop.phase > 10 /* AddonModWorkshopPhase.PHASE_SETUP */;
    })();
  }
  /**
   * @inheritdoc
   */
  prefetch(module, courseId) {
    return this.prefetchPackage(module, courseId, siteId => this.prefetchWorkshop(module, courseId, siteId));
  }
  /**
   * Retrieves all the grades reports for all the groups and then returns only unique grades.
   *
   * @param workshopId Workshop ID.
   * @param groups Array of groups in the activity.
   * @param cmId Module ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns All unique entries.
   */
  getAllGradesReport(workshopId, groups, cmId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      groups.forEach(group => {
        promises.push(_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.fetchAllGradeReports(workshopId, {
          groupId: group.id,
          cmId,
          siteId
        }));
      });
      const grades = yield Promise.all(promises);
      const uniqueGrades = {};
      grades.forEach(groupGrades => {
        groupGrades.forEach(grade => {
          if (grade.submissionid) {
            uniqueGrades[grade.submissionid] = grade;
          }
        });
      });
      return _static_object__WEBPACK_IMPORTED_MODULE_7__.CoreObject.toArray(uniqueGrades);
    })();
  }
  /**
   * Prefetch a workshop.
   *
   * @param module The module object returned by WS.
   * @param courseId Course ID the module belongs to.
   * @param siteId Site ID.
   * @returns Promise resolved when done.
   */
  prefetchWorkshop(module, courseId, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const userIds = [];
      const commonOptions = {
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId
      };
      const modOptions = {
        cmId: module.id,
        ...commonOptions // Include all common options.
      };
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getSite(siteId);
      const currentUserId = site.getUserId();
      // Prefetch the workshop data.
      const info = yield _this3.getWorkshopInfoHelper(module, courseId, commonOptions);
      if (!info.workshop) {
        // It would throw an exception so it would not happen.
        return;
      }
      const workshop = info.workshop;
      const promises = [];
      const assessmentIds = [];
      promises.push(_services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.addFilesToQueue(siteId, info.files, _this3.component, module.id));
      promises.push(_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getWorkshopAccessInformation(workshop.id, modOptions).then(/*#__PURE__*/function () {
        var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (access) {
          const phases = yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getUserPlanPhases(workshop.id, modOptions);
          // Get submission phase info.
          const submissionPhase = phases[20 /* AddonModWorkshopPhase.PHASE_SUBMISSION */];
          const canSubmit = _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canSubmit(workshop, access, submissionPhase.tasks);
          const canAssess = _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canAssess(workshop, access);
          const promises2 = [];
          let submissionsPromise;
          if (canSubmit) {
            submissionsPromise = _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getSubmissions(workshop.id, {
              ...modOptions,
              canEdit: access.modifyingsubmissionallowed
            });
            promises2.push(submissionsPromise);
            // Add userId to the profiles to prefetch.
            userIds.push(currentUserId);
          }
          let reportPromise = Promise.resolve();
          if (access.canviewallsubmissions && workshop.phase >= 20 /* AddonModWorkshopPhase.PHASE_SUBMISSION */) {
            // eslint-disable-next-line promise/no-nesting
            reportPromise = _this3.getAllGradesReport(workshop.id, info.groups, module.id, siteId).then(grades => {
              grades.forEach(grade => {
                userIds.push(grade.userid);
                grade.submissiongradeoverby && userIds.push(grade.submissiongradeoverby);
                grade.reviewedby && grade.reviewedby.forEach(assessment => {
                  userIds.push(assessment.userid);
                  assessmentIds[assessment.assessmentid] = assessment.assessmentid;
                });
                grade.reviewerof && grade.reviewerof.forEach(assessment => {
                  userIds.push(assessment.userid);
                  assessmentIds[assessment.assessmentid] = assessment.assessmentid;
                });
              });
              return;
            });
          }
          if (workshop.phase >= 30 /* AddonModWorkshopPhase.PHASE_ASSESSMENT */ && canAssess) {
            // Wait the report promise to finish to override assessments array if needed.
            reportPromise = reportPromise.finally(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
              const revAssessments = yield _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.getReviewerAssessments(workshop.id, {
                userId: currentUserId,
                canAssess: _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canEditAssessments(workshop, access),
                cmId: module.id,
                siteId
              });
              let files = []; // Files in each submission.
              revAssessments.forEach(assessment => {
                if (assessment.submission?.authorid == currentUserId) {
                  promises.push(_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getAssessment(workshop.id, assessment.id, {
                    ...modOptions,
                    canAssess: _workshop_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshopHelper.canEditAssessments(workshop, access)
                  }));
                }
                userIds.push(assessment.reviewerid);
                userIds.push(assessment.gradinggradeoverby);
                assessmentIds[assessment.id] = assessment.id;
                files = files.concat(assessment.submission?.attachmentfiles || []).concat(assessment.submission?.contentfiles || []);
              });
              yield _services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.addFilesToQueue(siteId, files, _this3.component, module.id);
            }));
          }
          reportPromise = reportPromise.finally(() => {
            if (assessmentIds.length > 0) {
              return Promise.all(assessmentIds.map(assessmentId => _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getAssessmentForm(workshop.id, assessmentId, modOptions)));
            }
          });
          promises2.push(reportPromise);
          if (workshop.phase === 50 /* AddonModWorkshopPhase.PHASE_CLOSED */) {
            promises2.push(_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getGrades(workshop.id, modOptions));
            if (access.canviewpublishedsubmissions && !submissionsPromise) {
              promises2.push(_workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getSubmissions(workshop.id, modOptions));
            }
            if (canSubmit && submissionsPromise) {
              // Prefetch the assessments of the current user's submission.
              promises2.push(_this3.prefetchAssessmentsForCurrentUserSubmission(submissionsPromise, currentUserId, workshop.id, modOptions));
            }
          }
          yield Promise.all(promises2);
          return;
        });
        return function (_x5) {
          return _ref3.apply(this, arguments);
        };
      }()));
      // Add Basic Info to manage links.
      promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicInfoByInstance(workshop.id, _constants__WEBPACK_IMPORTED_MODULE_13__.ADDON_MOD_WORKSHOP_MODNAME, {
        siteId
      }));
      promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_1__.CoreCourse.getModuleBasicGradeInfo(module.id, siteId));
      // Get course data, needed to determine upload max size if it's configured to be course limit.
      promises.push(_static_promise_utils__WEBPACK_IMPORTED_MODULE_14__.CorePromiseUtils.ignoreErrors(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_2__.CoreCourses.getCourseByField('id', courseId, {
        siteId
      })));
      yield Promise.all(promises);
      // Prefetch user profiles.
      yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_3__.CoreUser.prefetchProfiles(userIds, courseId, siteId);
    })();
  }
  /**
   * Convenience function to prefetch the assessments of the current user's submission.
   *
   * @param submissionsPromise Promise resolved with the list of submissions.
   * @param currentUserId Current user ID.
   * @param workshopId Workshop ID.
   * @param modOptions Options to pass to WS calls.
   */
  prefetchAssessmentsForCurrentUserSubmission(submissionsPromise, currentUserId, workshopId, modOptions) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const submissions = yield submissionsPromise;
      const currentUserSubmission = submissions.find(submission => submission.authorid === currentUserId);
      if (!currentUserSubmission) {
        return;
      }
      yield _workshop__WEBPACK_IMPORTED_MODULE_9__.AddonModWorkshop.getSubmissionAssessments(workshopId, currentUserSubmission.id, modOptions);
    })();
  }
  /**
   * Sync a module.
   *
   * @param module Module.
   * @param courseId Course ID the module belongs to
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when done.
   */
  sync(module, courseId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _workshop_sync__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopSync.syncWorkshop(module.instance, siteId);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWorkshopPrefetchHandlerLazyService_BaseFactory;
    return function AddonModWorkshopPrefetchHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopPrefetchHandlerLazyService_BaseFactory || (ɵAddonModWorkshopPrefetchHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetInheritedFactory"](AddonModWorkshopPrefetchHandlerLazyService)))(__ngFactoryType__ || AddonModWorkshopPrefetchHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopPrefetchHandlerLazyService,
    factory: AddonModWorkshopPrefetchHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopPrefetchHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_8__.makeSingleton)(AddonModWorkshopPrefetchHandlerLazyService);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_services_handlers_prefetch-lazy_ts.js.map