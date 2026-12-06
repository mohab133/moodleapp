"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_scorm_pages_player_player_ts"],{

/***/ 8517
/*!*******************************************************!*\
  !*** ./src/addons/mod/scorm/classes/data-model-12.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModScormDataModel12: () => (/* binding */ AddonModScormDataModel12)
/* harmony export */ });
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_scorm__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/scorm */ 1717);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../constants */ 50891);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/constants */ 65809);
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





// Standard Data Type Definition.
let CMI_STRING_256 = '^[\\u0000-\\uFFFF]{0,255}$';
let CMI_STRING_4096 = '^[\\u0000-\\uFFFF]{0,4096}$';
const CMI_TIME = '^([0-2]{1}[0-9]{1}):([0-5]{1}[0-9]{1}):([0-5]{1}[0-9]{1})(.[0-9]{1,2})?$';
const CMI_TIMESPAN = '^([0-9]{2,4}):([0-9]{2}):([0-9]{2})(.[0-9]{1,2})?$';
const CMI_INTEGER = '^\\d+$'; // eslint-disable-line @typescript-eslint/no-unused-vars
const CMI_SINTEGER = '^-?([0-9]+)$';
const CMI_DECIMAL = '^-?([0-9]{0,3})(.[0-9]*)?$';
const CMI_IDENTIFIER = '^[\\u0021-\\u007E]{0,255}$';
const CMI_FEEDBACK = CMI_STRING_256; // This must be redefined.
const CMI_INDEX = '[._](\\d+).';
// Vocabulary Data Type Definition.
const CMI_STATUS = '^passed$|^completed$|^failed$|^incomplete$|^browsed$';
const CMI_STATUS_2 = '^passed$|^completed$|^failed$|^incomplete$|^browsed$|^not attempted$';
const CMI_EXIT = '^time-out$|^suspend$|^logout$|^$';
const CMI_TYPE = '^true-false$|^choice$|^fill-in$|^matching$|^performance$|^sequencing$|^likert$|^numeric$';
const CMI_RESULT = '^correct$|^wrong$|^unanticipated$|^neutral$|^([0-9]{0,3})?(.[0-9]*)?$';
const NAV_EVENT = '^previous$|^continue$';
// Children lists.
const CMI_CHILDREN = 'core,suspend_data,launch_data,comments,objectives,student_data,student_preference,interactions';
const CORE_CHILDREN = 'student_id,student_name,lesson_location,credit,lesson_status,entry,score,total_time,lesson_mode,' + 'exit,session_time';
const SCORE_CHILDREN = 'raw,min,max';
const COMMENTS_CHILDREN = 'content,location,time';
const OBJECTIVES_CHILDREN = 'id,score,status';
const CORRECT_RESPONSES_CHILDREN = 'pattern'; // eslint-disable-line @typescript-eslint/no-unused-vars
const STUDENT_DATA_CHILDREN = 'mastery_score,max_time_allowed,time_limit_action';
const STUDENT_PREFERENCE_CHILDREN = 'audio,language,speed,text';
const INTERACTIONS_CHILDREN = 'id,objectives,time,type,correct_responses,weighting,student_response,result,latency';
// Data ranges.
const SCORE_RANGE = '0#100';
const AUDIO_RANGE = '-1#100';
const SPEED_RANGE = '-100#100';
const WEIGHTING_RANGE = '-100#100';
const TEXT_RANGE = '-1#1';
// Error messages.
const ERROR_STRINGS = {
  0: 'No error',
  101: 'General exception',
  201: 'Invalid argument error',
  202: 'Element cannot have children',
  203: 'Element not an array - cannot have count',
  301: 'Not initialized',
  401: 'Not implemented error',
  402: 'Invalid set value, element is a keyword',
  403: 'Element is read only',
  404: 'Element is write only',
  405: 'Incorrect data type'
};
/**
 * SCORM data model implementation for version 1.2.
 */
class AddonModScormDataModel12 {
  /**
   * Constructor.
   *
   * @param siteId Site ID.
   * @param scorm SCORM.
   * @param scoId Current SCO ID.
   * @param attempt Attempt number.
   * @param userData The user default data.
   * @param mode Mode being played. By default, MODENORMAL.
   * @param offline Whether the attempt is offline.
   * @param canSaveTracks Whether the user can save tracks.
   */
  constructor(siteId, scorm, scoId, attempt, userData, mode = "normal" /* AddonModScormMode.NORMAL */, offline = false, canSaveTracks = true) {
    this.siteId = siteId;
    this.scorm = scorm;
    this.scoId = scoId;
    this.attempt = attempt;
    this.userData = userData;
    this.mode = mode;
    this.offline = offline;
    this.canSaveTracks = canSaveTracks;
    this.currentUserData = {}; // Current user data.
    this.def = {}; // Object containing the default values.
    this.defExtra = {}; // Objectives and interactions (all .n. elems).
    this.dataModel = {}; // The SCORM 1.2 data model.
    this.initialized = false; // Whether LMSInitialize has been called.
    this.errorCode = '0'; // Last error.
    this.init(userData);
  }
  /**
   * Utility function for adding two times in format hh:mm:ss.
   *
   * @param first First time.
   * @param second Second time.
   * @returns Total time.
   */
  addTime(first, second) {
    const sFirst = first.split(':');
    const sSecond = second.split(':');
    const cFirst = sFirst[2].split('.');
    const cSecond = sSecond[2].split('.');
    let change = 0;
    let firstCents = 0; // Cents.
    if (cFirst.length > 1) {
      firstCents = parseInt(cFirst[1], 10);
    }
    let secondCents = 0;
    if (cSecond.length > 1) {
      secondCents = parseInt(cSecond[1], 10);
    }
    let cents = firstCents + secondCents;
    change = Math.floor(cents / 100);
    cents = cents - change * 100;
    if (Math.floor(cents) < 10) {
      cents = '0' + cents.toString();
    }
    let secs = parseInt(cFirst[0], 10) + parseInt(cSecond[0], 10) + change; // Seconds.
    change = Math.floor(secs / 60);
    secs = secs - change * 60;
    if (Math.floor(secs) < 10) {
      secs = '0' + secs.toString();
    }
    let mins = parseInt(sFirst[1], 10) + parseInt(sSecond[1], 10) + change; // Minutes.
    change = Math.floor(mins / 60);
    mins = mins - change * 60;
    if (mins < 10) {
      mins = '0' + mins.toString();
    }
    let hours = parseInt(sFirst[0], 10) + parseInt(sSecond[0], 10) + change; // Hours.
    if (hours < 10) {
      hours = '0' + hours.toString();
    }
    if (cents != '0') {
      return hours + ':' + mins + ':' + secs + '.' + cents;
    } else {
      return hours + ':' + mins + ':' + secs;
    }
  }
  /**
   * Collect all the user tracking data that must be persisted in the system, this is usually called by LMSCommit().
   *
   * @returns Collected data.
   */
  collectData() {
    if (!this.currentUserData[this.scoId]) {
      return [];
    }
    const data = [];
    for (const element in this.currentUserData[this.scoId].userdata) {
      // Ommit for example the nav. elements and the session time element.
      if (element.substring(0, 3) !== 'cmi' || element === 'cmi.core.session_time') {
        continue;
      }
      // Get the generic name for this element (e.g. convert 'cmi.interactions.1.id' to 'cmi.interactions.n.id')
      const expression = new RegExp(CMI_INDEX, 'g');
      const elementModel = element.replace(expression, '.n.');
      // Check if this specific element is not defined in the datamodel, but the generic element name is.
      if (this.dataModel[this.scoId][element] === undefined && this.dataModel[this.scoId][elementModel] !== undefined) {
        // Add this element to the data model (by cloning the generic element) so we can track changes to it.
        this.dataModel[this.scoId][element] = _static_utils__WEBPACK_IMPORTED_MODULE_0__.CoreUtils.clone(this.dataModel[this.scoId][elementModel]);
      }
      // Check if the current element exists in the datamodel and it's not a read only element.
      if (this.dataModel[this.scoId][element] === undefined || this.dataModel[this.scoId][element].mod === 'r') {
        continue;
      }
      const el = {
        // Moodle stores the organizations and interactions using _n. instead .n.
        element: element.replace(expression, '_$1.'),
        value: this.getEl(element)
      };
      // Check if the element has a default value.
      if (this.dataModel[this.scoId][element].defaultvalue !== undefined) {
        // Check if the default value is different from the current value.
        if (this.dataModel[this.scoId][element].defaultvalue !== el.value) {
          data.push(el);
          // Update the element default to reflect the current committed value.
          this.dataModel[this.scoId][element].defaultvalue = el.value;
        }
      } else {
        data.push(el);
        // No default value for the element, so set it now.
        this.dataModel[this.scoId][element].defaultvalue = el.value;
      }
    }
    return data;
  }
  /**
   * Get the value of the given element from the non-persistent (current) user data.
   *
   * @param el The element
   * @returns The element value
   */
  getEl(el) {
    if (this.currentUserData[this.scoId] && this.currentUserData[this.scoId].userdata[el] !== undefined) {
      return this.currentUserData[this.scoId].userdata[el];
    }
    return '';
  }
  /**
   * Initialize the model.
   *
   * @param userData The user default data.
   */
  init(userData) {
    if (!this.scorm.scormStandard) {
      CMI_STRING_256 = '^[\\u0000-\\uFFFF]{0,64000}$';
      CMI_STRING_4096 = CMI_STRING_256;
    }
    // Prepare the definition array containing the default values.
    for (const scoId in userData) {
      const sco = userData[scoId];
      this.def[scoId] = sco.defaultdata;
      this.defExtra[scoId] = sco.userdata;
    }
    // Set up data model for each SCO.
    for (const scoId in this.def) {
      this.dataModel[scoId] = {
        'cmi._children': {
          defaultvalue: CMI_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi._version': {
          defaultvalue: '3.4',
          mod: 'r',
          writeerror: '402'
        },
        'cmi.core._children': {
          defaultvalue: CORE_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.core.student_id': {
          defaultvalue: this.def[scoId]['cmi.core.student_id'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.core.student_name': {
          defaultvalue: this.def[scoId]['cmi.core.student_name'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.core.lesson_location': {
          defaultvalue: this.def[scoId]['cmi.core.lesson_location'],
          format: CMI_STRING_256,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.core.credit': {
          defaultvalue: this.def[scoId]['cmi.core.credit'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.core.lesson_status': {
          defaultvalue: this.def[scoId]['cmi.core.lesson_status'],
          format: CMI_STATUS,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.core.entry': {
          defaultvalue: this.def[scoId]['cmi.core.entry'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.core.score._children': {
          defaultvalue: SCORE_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.core.score.raw': {
          defaultvalue: this.def[scoId]['cmi.core.score.raw'],
          format: CMI_DECIMAL,
          range: SCORE_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.core.score.max': {
          defaultvalue: this.def[scoId]['cmi.core.score.max'],
          format: CMI_DECIMAL,
          range: SCORE_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.core.score.min': {
          defaultvalue: this.def[scoId]['cmi.core.score.min'],
          format: CMI_DECIMAL,
          range: SCORE_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.core.total_time': {
          defaultvalue: this.def[scoId]['cmi.core.total_time'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.core.lesson_mode': {
          defaultvalue: this.def[scoId]['cmi.core.lesson_mode'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.core.exit': {
          defaultvalue: this.def[scoId]['cmi.core.exit'],
          format: CMI_EXIT,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.core.session_time': {
          format: CMI_TIMESPAN,
          mod: 'w',
          defaultvalue: '00:00:00',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.suspend_data': {
          defaultvalue: this.def[scoId]['cmi.suspend_data'],
          format: CMI_STRING_4096,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.launch_data': {
          defaultvalue: this.def[scoId]['cmi.launch_data'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.comments': {
          defaultvalue: this.def[scoId]['cmi.comments'],
          format: CMI_STRING_4096,
          mod: 'rw',
          writeerror: '405'
        },
        // Deprecated evaluation attributes.
        'cmi.evaluation.comments._count': {
          defaultvalue: '0',
          mod: 'r',
          writeerror: '402'
        },
        'cmi.evaluation.comments._children': {
          defaultvalue: COMMENTS_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.evaluation.comments.n.content': {
          defaultvalue: '',
          pattern: CMI_INDEX,
          format: CMI_STRING_256,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.evaluation.comments.n.location': {
          defaultvalue: '',
          pattern: CMI_INDEX,
          format: CMI_STRING_256,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.evaluation.comments.n.time': {
          defaultvalue: '',
          pattern: CMI_INDEX,
          format: CMI_TIME,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.comments_from_lms': {
          mod: 'r',
          writeerror: '403'
        },
        'cmi.objectives._children': {
          defaultvalue: OBJECTIVES_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.objectives._count': {
          mod: 'r',
          defaultvalue: '0',
          writeerror: '402'
        },
        'cmi.objectives.n.id': {
          pattern: CMI_INDEX,
          format: CMI_IDENTIFIER,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.objectives.n.score._children': {
          pattern: CMI_INDEX,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.objectives.n.score.raw': {
          defaultvalue: '',
          pattern: CMI_INDEX,
          format: CMI_DECIMAL,
          range: SCORE_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.objectives.n.score.min': {
          defaultvalue: '',
          pattern: CMI_INDEX,
          format: CMI_DECIMAL,
          range: SCORE_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.objectives.n.score.max': {
          defaultvalue: '',
          pattern: CMI_INDEX,
          format: CMI_DECIMAL,
          range: SCORE_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.objectives.n.status': {
          pattern: CMI_INDEX,
          format: CMI_STATUS_2,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.student_data._children': {
          defaultvalue: STUDENT_DATA_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.student_data.mastery_score': {
          defaultvalue: this.def[scoId]['cmi.student_data.mastery_score'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.student_data.max_time_allowed': {
          defaultvalue: this.def[scoId]['cmi.student_data.max_time_allowed'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.student_data.time_limit_action': {
          defaultvalue: this.def[scoId]['cmi.student_data.time_limit_action'],
          mod: 'r',
          writeerror: '403'
        },
        'cmi.student_preference._children': {
          defaultvalue: STUDENT_PREFERENCE_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.student_preference.audio': {
          defaultvalue: this.def[scoId]['cmi.student_preference.audio'],
          format: CMI_SINTEGER,
          range: AUDIO_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.student_preference.language': {
          defaultvalue: this.def[scoId]['cmi.student_preference.language'],
          format: CMI_STRING_256,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.student_preference.speed': {
          defaultvalue: this.def[scoId]['cmi.student_preference.speed'],
          format: CMI_SINTEGER,
          range: SPEED_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.student_preference.text': {
          defaultvalue: this.def[scoId]['cmi.student_preference.text'],
          format: CMI_SINTEGER,
          range: TEXT_RANGE,
          mod: 'rw',
          writeerror: '405'
        },
        'cmi.interactions._children': {
          defaultvalue: INTERACTIONS_CHILDREN,
          mod: 'r',
          writeerror: '402'
        },
        'cmi.interactions._count': {
          mod: 'r',
          defaultvalue: '0',
          writeerror: '402'
        },
        'cmi.interactions.n.id': {
          pattern: CMI_INDEX,
          format: CMI_IDENTIFIER,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.objectives._count': {
          pattern: CMI_INDEX,
          mod: 'r',
          defaultvalue: '0',
          writeerror: '402'
        },
        'cmi.interactions.n.objectives.n.id': {
          pattern: CMI_INDEX,
          format: CMI_IDENTIFIER,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.time': {
          pattern: CMI_INDEX,
          format: CMI_TIME,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.type': {
          pattern: CMI_INDEX,
          format: CMI_TYPE,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.correct_responses._count': {
          pattern: CMI_INDEX,
          mod: 'r',
          defaultvalue: '0',
          writeerror: '402'
        },
        'cmi.interactions.n.correct_responses.n.pattern': {
          pattern: CMI_INDEX,
          format: CMI_FEEDBACK,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.weighting': {
          pattern: CMI_INDEX,
          format: CMI_DECIMAL,
          range: WEIGHTING_RANGE,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.student_response': {
          pattern: CMI_INDEX,
          format: CMI_FEEDBACK,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.result': {
          pattern: CMI_INDEX,
          format: CMI_RESULT,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'cmi.interactions.n.latency': {
          pattern: CMI_INDEX,
          format: CMI_TIMESPAN,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        },
        'nav.event': {
          defaultvalue: '',
          format: NAV_EVENT,
          mod: 'w',
          readerror: '404',
          writeerror: '405'
        }
      };
      this.currentUserData[scoId] = {
        scoid: Number(scoId),
        userdata: {},
        defaultdata: {}
      };
      // Load default values.
      for (const element in this.dataModel[scoId]) {
        if (element.match(/\.n\./) === null) {
          const defaultValue = this.dataModel[scoId][element].defaultvalue;
          if (defaultValue !== undefined) {
            this.currentUserData[scoId].userdata[element] = defaultValue;
          }
        }
      }
      // Load initial user data for current SCO.
      for (const element in this.def[scoId]) {
        if (element.match(/\.n\./) === null) {
          const defaultValue = this.dataModel[scoId][element].defaultvalue;
          if (defaultValue !== undefined) {
            this.currentUserData[scoId].userdata[element] = defaultValue;
          } else if (this.defExtra[scoId][element] !== undefined) {
            // Check in user data values.
            this.currentUserData[scoId].userdata[element] = this.defExtra[scoId][element];
          } else {
            this.currentUserData[scoId].userdata[element] = '';
          }
        }
      }
      // Load interactions and objectives, and init the counters.
      const expression = new RegExp(CMI_INDEX, 'g');
      for (const element in this.defExtra[scoId]) {
        let counterElement = '';
        let currentCounterIndex = '0';
        // This check for an indexed element. cmi.objectives.1.id or cmi.objectives_1.id.
        if (element.match(expression)) {
          // Normalize to the expected value according the standard.
          // Moodle stores this values using _n. instead .n.
          const elementDotFormat = element.replace(expression, '.$1.');
          this.currentUserData[scoId].userdata[elementDotFormat] = this.defExtra[scoId][element];
          // Get the correct counter and current index.
          if (elementDotFormat.startsWith('cmi.evaluation.comments')) {
            counterElement = 'cmi.evaluation.comments._count';
            currentCounterIndex = elementDotFormat.match(/.(\d+)./)?.[1] || '0';
          } else if (elementDotFormat.startsWith('cmi.objectives')) {
            counterElement = 'cmi.objectives._count';
            currentCounterIndex = elementDotFormat.match(/.(\d+)./)?.[1] || '0';
          } else if (elementDotFormat.startsWith('cmi.interactions')) {
            if (elementDotFormat.indexOf('.objectives.') > 0) {
              const currentN = elementDotFormat.match(/cmi.interactions.(\d+)./)?.[1];
              currentCounterIndex = elementDotFormat.match(/objectives.(\d+)./)?.[1] || '0';
              counterElement = 'cmi.interactions.' + currentN + '.objectives._count';
            } else if (elementDotFormat.indexOf('.correct_responses.') > 0) {
              const currentN = elementDotFormat.match(/cmi.interactions.(\d+)./)?.[1];
              currentCounterIndex = elementDotFormat.match(/correct_responses.(\d+)./)?.[1] || '0';
              counterElement = 'cmi.interactions.' + currentN + '.correct_responses._count';
            } else {
              counterElement = 'cmi.interactions._count';
              currentCounterIndex = elementDotFormat.match(/.(\d+)./)?.[1] || '0';
            }
          }
          if (counterElement) {
            const counterData = this.currentUserData[scoId].userdata[counterElement];
            if (counterData === undefined) {
              this.currentUserData[scoId].userdata[counterElement] = 0;
            }
            // Check if we need to sum.
            if (Number(currentCounterIndex) === Number(counterData)) {
              this.currentUserData[scoId].userdata[counterElement] = Number(counterData) + 1;
            }
            if (Number(currentCounterIndex) > Number(counterData)) {
              this.currentUserData[scoId].userdata[counterElement] = Number(currentCounterIndex) - 1;
            }
          }
        }
      }
      // Set default status.
      if (this.currentUserData[scoId].userdata['cmi.core.lesson_status'] === '') {
        this.currentUserData[scoId].userdata['cmi.core.lesson_status'] = 'not attempted';
      }
      // Define mode and credit.
      this.currentUserData[scoId].userdata['cmi.core.credit'] = this.mode === "normal" /* AddonModScormMode.NORMAL */ ? 'credit' : 'no-credit';
      this.currentUserData[scoId].userdata['cmi.core.lesson_mode'] = this.mode;
    }
  }
  /**
   * Commit the changes.
   *
   * @param param Param.
   * @returns "true" if success, "false" otherwise.
   */
  LMSCommit(param) {
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = undefined;
    }
    this.errorCode = '0';
    if (param == '') {
      if (this.initialized) {
        const result = this.storeData(false);
        // Trigger TOC update.
        this.triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_MOD_SCORM_UPDATE_TOC_EVENT);
        this.errorCode = result ? '0' : '101';
        // Conver to string representing a boolean.
        return result ? 'true' : 'false';
      } else {
        this.errorCode = '301';
      }
    } else {
      this.errorCode = '201';
    }
    return 'false';
  }
  /**
   * Finish the data model.
   *
   * @param param Param.
   * @returns "true" if success, "false" otherwise.
   */
  LMSFinish(param) {
    this.errorCode = '0';
    if (param == '') {
      if (this.initialized) {
        this.initialized = false;
        const result = this.storeData(true);
        if (this.getEl('nav.event') != '') {
          if (this.getEl('nav.event') === 'continue') {
            this.triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_MOD_SCORM_LAUNCH_NEXT_SCO_EVENT);
          } else {
            this.triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_MOD_SCORM_LAUNCH_PREV_SCO_EVENT);
          }
        } else {
          if (this.scorm.auto) {
            this.triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_MOD_SCORM_LAUNCH_NEXT_SCO_EVENT);
          }
        }
        this.errorCode = result ? '0' : '101';
        // Trigger TOC update.
        this.triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_MOD_SCORM_UPDATE_TOC_EVENT);
        // Conver to string representing a boolean.
        return result ? 'true' : 'false';
      } else {
        this.errorCode = '301';
      }
    } else {
      this.errorCode = '201';
    }
    return 'false';
  }
  /**
   * Get diagnostic.
   *
   * @param param Param.
   * @returns Result.
   */
  LMSGetDiagnostic(param) {
    if (param == '') {
      param = this.errorCode;
    }
    return param;
  }
  /**
   * Get the error message for a certain code.
   *
   * @param param Error code.
   * @returns Error message.
   */
  LMSGetErrorString(param) {
    if (param != '') {
      return ERROR_STRINGS[param];
    } else {
      return '';
    }
  }
  /**
   * Get the last error code.
   *
   * @returns Last error code.
   */
  LMSGetLastError() {
    return this.errorCode;
  }
  /**
   * Get the value of a certain element.
   *
   * @param element Name of the element to get.
   * @returns Value.
   */
  LMSGetValue(element) {
    this.errorCode = '0';
    if (this.initialized) {
      if (element != '') {
        const expression = new RegExp(CMI_INDEX, 'g');
        const elementModel = String(element).replace(expression, '.n.');
        if (this.dataModel[this.scoId][elementModel] !== undefined) {
          if (this.dataModel[this.scoId][elementModel].mod !== 'w') {
            this.errorCode = '0';
            return this.getEl(element);
          } else {
            this.errorCode = this.dataModel[this.scoId][elementModel].readerror || '0';
          }
        } else {
          const childrenStr = '._children';
          const countStr = '._count';
          if (elementModel.substring(elementModel.length - childrenStr.length) == childrenStr) {
            const parentModel = elementModel.substring(0, elementModel.length - childrenStr.length);
            if (this.dataModel[this.scoId][parentModel] !== undefined) {
              this.errorCode = '202';
            } else {
              this.errorCode = '201';
            }
          } else if (elementModel.substring(elementModel.length - countStr.length) == countStr) {
            const parentModel = elementModel.substring(0, elementModel.length - countStr.length);
            if (this.dataModel[this.scoId][parentModel] !== undefined) {
              this.errorCode = '203';
            } else {
              this.errorCode = '201';
            }
          } else {
            this.errorCode = '201';
          }
        }
      } else {
        this.errorCode = '201';
      }
    } else {
      this.errorCode = '301';
    }
    return '';
  }
  /**
   * Initialize the data model.
   *
   * @param param Param.
   * @returns "true" if initialized, "false" otherwise.
   */
  LMSInitialize(param) {
    this.errorCode = '0';
    if (param == '') {
      if (!this.initialized) {
        this.initialized = true;
        this.errorCode = '0';
        return 'true';
      } else {
        this.errorCode = '101';
      }
    } else {
      this.errorCode = '201';
    }
    return 'false';
  }
  /**
   * Set the value of a certain element.
   *
   * @param element Name of the element to set.
   * @param value Value to set.
   * @returns "true" if success, "false" otherwise.
   */
  LMSSetValue(element, value) {
    this.errorCode = '0';
    if (this.initialized) {
      if (element != '') {
        let expression = new RegExp(CMI_INDEX, 'g');
        const elementModel = String(element).replace(expression, '.n.');
        if (this.dataModel[this.scoId][elementModel] !== undefined) {
          if (this.dataModel[this.scoId][elementModel].mod !== 'r') {
            expression = new RegExp(this.dataModel[this.scoId][elementModel].format ?? '');
            value = value + '';
            const matches = value.match(expression);
            if (matches != null) {
              // Create dynamic data model element.
              if (element != elementModel) {
                // Init default counters and values.
                if (element.startsWith('cmi.objectives')) {
                  const currentN = element.match(/cmi.objectives.(\d+)./)?.[1];
                  const counterElement = 'cmi.objectives.' + currentN + '.score';
                  if (this.currentUserData[this.scoId].userdata[counterElement + '._children'] === undefined) {
                    this.setEl(this.currentUserData[this.scoId].userdata[counterElement + '._children'], SCORE_CHILDREN);
                    this.setEl(this.currentUserData[this.scoId].userdata[counterElement + '.raw'], '');
                    this.setEl(this.currentUserData[this.scoId].userdata[counterElement + '.min'], '');
                    this.setEl(this.currentUserData[this.scoId].userdata[counterElement + '.max'], '');
                  }
                } else if (element.startsWith('cmi.interactions')) {
                  const currentN = element.match(/cmi.interactions.(\d+)./)?.[1];
                  let counterElement = 'cmi.interactions.' + currentN + '.objectives._count';
                  if (this.currentUserData[this.scoId].userdata[counterElement] === undefined) {
                    this.setEl(counterElement, 0);
                  }
                  counterElement = 'cmi.interactions.' + currentN + '.correct_responses._count';
                  if (this.currentUserData[this.scoId].userdata[counterElement] === undefined) {
                    this.setEl(counterElement, 0);
                  }
                }
                const elementIndexes = element.split('.');
                let subElement = 'cmi';
                for (let i = 1; i < elementIndexes.length - 1; i++) {
                  const elementIndex = elementIndexes[i];
                  if (elementIndexes[i + 1].match(/^\d+$/)) {
                    const counterElement = subElement + '.' + elementIndex + '._count';
                    if (this.currentUserData[this.scoId].userdata[counterElement] === undefined) {
                      this.setEl(counterElement, 0);
                    }
                    if (elementIndexes[i + 1] == this.getEl(counterElement)) {
                      const count = this.getEl(counterElement);
                      this.setEl(counterElement, Number(count) + 1);
                    }
                    if (elementIndexes[i + 1] > this.getEl(counterElement)) {
                      this.errorCode = '201';
                    }
                    subElement = subElement.concat('.' + elementIndex + '.' + elementIndexes[i + 1]);
                    i++;
                  } else {
                    subElement = subElement.concat('.' + elementIndex);
                  }
                }
                element = subElement.concat('.' + elementIndexes[elementIndexes.length - 1]);
              }
              // Store data.
              if (this.errorCode == '0') {
                if (this.scorm.autocommit && !this.timeout) {
                  this.timeout = window.setTimeout(() => this.LMSCommit(''), _core_constants__WEBPACK_IMPORTED_MODULE_4__.CoreTimeConstants.MILLISECONDS_MINUTE);
                }
                const range = this.dataModel[this.scoId][elementModel].range;
                if (range !== undefined) {
                  const ranges = range.split('#');
                  value = Number(value);
                  if (value >= Number(ranges[0]) && value <= Number(ranges[1])) {
                    this.setEl(element, Number(value));
                    this.errorCode = '0';
                    return 'true';
                  } else {
                    this.errorCode = this.dataModel[this.scoId][elementModel].writeerror;
                  }
                } else {
                  if (element === 'cmi.comments') {
                    this.setEl('cmi.comments', this.getEl('cmi.comments') + value);
                  } else {
                    this.setEl(element, value);
                  }
                  this.errorCode = '0';
                  return 'true';
                }
              }
            } else {
              this.errorCode = this.dataModel[this.scoId][elementModel].writeerror;
            }
          } else {
            this.errorCode = this.dataModel[this.scoId][elementModel].writeerror;
          }
        } else {
          this.errorCode = '201';
        }
      } else {
        this.errorCode = '201';
      }
    } else {
      this.errorCode = '301';
    }
    return 'false';
  }
  /**
   * Set a SCO ID.
   * The scoId is like a pointer to be able to retrieve the SCO default values and set the new ones in the overall SCORM
   * data structure.
   *
   * @param scoId The new SCO id.
   */
  loadSco(scoId) {
    this.scoId = scoId;
  }
  /**
   * Set the value of the given element in the non-persistent (current) user data.
   *
   * @param el The element.
   * @param value The value.
   */
  setEl(el, value) {
    this.currentUserData[this.scoId] = this.currentUserData[this.scoId] || {
      scoid: this.scoId,
      userdata: {},
      defaultdata: {}
    };
    this.currentUserData[this.scoId].userdata[el] = value;
  }
  /**
   * Set offline mode to true or false.
   *
   * @param offline True if offline, false otherwise.
   */
  setOffline(offline) {
    this.offline = offline;
  }
  /**
   * Persist the current user data (this is usually called by LMSCommit).
   *
   * @param storeTotalTime If true, we need to calculate the total time too.
   * @returns True if success, false otherwise.
   */
  storeData(storeTotalTime) {
    if (!this.canSaveTracks) {
      return true;
    }
    let tracks;
    if (storeTotalTime) {
      if (this.getEl('cmi.core.lesson_status') === 'not attempted') {
        this.setEl('cmi.core.lesson_status', 'completed');
      }
      if (this.getEl('cmi.core.lesson_mode') === "normal" /* AddonModScormMode.NORMAL */) {
        if (this.getEl('cmi.core.credit') === 'credit') {
          if (this.getEl('cmi.student_data.mastery_score') !== '' && this.getEl('cmi.core.score.raw') !== '') {
            if (parseFloat(this.getEl('cmi.core.score.raw')) >= parseFloat(this.getEl('cmi.student_data.mastery_score'))) {
              this.setEl('cmi.core.lesson_status', 'passed');
            } else {
              this.setEl('cmi.core.lesson_status', 'failed');
            }
          }
        }
      }
      if (this.getEl('cmi.core.lesson_mode') === "browse" /* AddonModScormMode.BROWSE */) {
        if (this.dataModel[this.scoId]['cmi.core.lesson_status'].defaultvalue == '' && this.getEl('cmi.core.lesson_status') === 'not attempted') {
          this.setEl('cmi.core.lesson_status', 'browsed');
        }
      }
      tracks = this.collectData();
      tracks.push(this.totalTime());
    } else {
      tracks = this.collectData();
    }
    const ok = _services_scorm__WEBPACK_IMPORTED_MODULE_2__.AddonModScorm.saveTracksSync(this.scoId, this.attempt, tracks, this.scorm, this.offline, this.currentUserData);
    if (this.offline || ok) {
      return ok;
    }
    // Failure storing data in online. Go offline.
    this.offline = true;
    this.triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_MOD_SCORM_GO_OFFLINE_EVENT);
    return _services_scorm__WEBPACK_IMPORTED_MODULE_2__.AddonModScorm.saveTracksSync(this.scoId, this.attempt, tracks, this.scorm, this.offline, this.currentUserData);
  }
  /**
   * Utility function for calculating the total time spent in the SCO.
   *
   * @returns Total time element.
   */
  totalTime() {
    const totalTime = this.addTime(this.getEl('cmi.core.total_time'), this.getEl('cmi.core.session_time'));
    return {
      element: 'cmi.core.total_time',
      value: totalTime
    };
  }
  /**
   * Convenience function to trigger events.
   *
   * @param name Name of the event to trigger.
   */
  triggerEvent(name) {
    _static_events__WEBPACK_IMPORTED_MODULE_1__.CoreEvents.trigger(name, {
      scormId: this.scorm.id,
      scoId: this.scoId,
      attempt: this.attempt
    }, this.siteId);
  }
}

/***/ },

/***/ 26897
/*!*****************************************************!*\
  !*** ./src/addons/mod/scorm/pages/player/player.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModScormPlayerPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _classes_data_model_12__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../classes/data-model-12 */ 8517);
/* harmony import */ var _services_scorm__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../services/scorm */ 1717);
/* harmony import */ var _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../services/scorm-helper */ 8214);
/* harmony import */ var _services_scorm_sync__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/scorm-sync */ 98045);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../constants */ 50891);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/components/button-with-spinner/button-with-spinner */ 76954);
/* harmony import */ var _core_components_iframe_iframe__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/components/iframe/iframe */ 7476);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navigation_bar_navigation_bar__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/navigation-bar/navigation-bar */ 46036);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;





























function AddonModScormPlayerPage_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("click", function AddonModScormPlayerPage_Conditional_9_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"](ctx_r1.openToc());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](2, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](1, 1, "addon.mod_scorm.toc"));
  }
}
function AddonModScormPlayerPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-button-with-spinner", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](1, AddonModScormPlayerPage_Conditional_9_Conditional_1_Template, 3, 3, "ion-button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("loading", ctx_r1.loadingToc);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx_r1.toc.length ? 1 : -1);
  }
}
function AddonModScormPlayerPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](0, "core-iframe", 6);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("src", ctx_r1.src)("iframeWidth", ctx_r1.scormWidth)("iframeHeight", ctx_r1.scormHeight)("showFullscreenOnToolbar", true)("autoFullscreenOnRotate", true);
  }
}
function AddonModScormPlayerPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 1, ctx_r1.errorMessage));
  }
}
function AddonModScormPlayerPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-navigation-bar", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("action", function AddonModScormPlayerPage_Conditional_14_Template_core_navigation_bar_action_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"](ctx_r1.loadSco($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("items", ctx_r1.navigationItems);
  }
}
/**
 * Page that allows playing a SCORM.
 */
class AddonModScormPlayerPage {
  constructor() {
    this.showToc = false; // Whether to show the table of contents (TOC).
    this.loadingToc = true; // Whether the TOC is being loaded.
    this.toc = []; // List of SCOs.
    this.loaded = false; // Whether the data has been loaded.
    this.incomplete = false; // Whether last attempt is incomplete.
    this.navigationItems = [];
    this.newAttempt = false; // Whether to start a new attempt.
    this.attempt = 0; // The attempt number.
    this.offline = false; // Whether it's offline mode.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this.mode = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteParam('mode') || "normal" /* AddonModScormMode.NORMAL */;
        _this.moduleUrl = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteParam('moduleUrl') || '';
        _this.newAttempt = !!_services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteBooleanParam('newAttempt');
        _this.organizationId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteParam('organizationId');
        _this.initialScoId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteNumberParam('scoId');
        _this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getRequiredCurrentSite().getId();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.back();
        return;
      }
      try {
        // Fetch the SCORM data.
        yield _this.fetchData();
        if (!_this.currentSco) {
          _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.back();
          return;
        }
        // Set start time if it's a new attempt.
        if (_this.newAttempt) {
          try {
            yield _this.setStartTime(_this.currentSco.id);
          } catch (error) {
            _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
              default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.mod_scorm.errorgetscorm')
            });
          }
        }
        // Load SCO.
        _this.loadSco(_this.currentSco);
      } finally {
        _this.loaded = true;
      }
    })();
  }
  get canSaveTracks() {
    return !this.accessInfo || !!this.accessInfo.cansavetrack;
  }
  /**
   * Initialize.
   *
   * @returns Promise resolved when done.
   */
  initialize() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the SCORM instance.
      _this2.scorm = yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getScorm(_this2.courseId, _this2.cmId, {
        moduleUrl: _this2.moduleUrl,
        readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
      });
      // Block the SCORM so it cannot be synchronized.
      _services_sync__WEBPACK_IMPORTED_MODULE_3__.CoreSync.blockOperation(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SCORM_COMPONENT, _this2.scorm.id, 'player');
      // We use SCORM name at start, later we'll use the SCO title.
      _this2.title = _this2.scorm.name;
      _this2.showToc = _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.displayTocInPlayer(_this2.scorm);
      if (_this2.scorm.popup) {
        // If we receive a value > 100 we assume it's a fixed pixel size.
        if (_this2.scorm.width && _this2.scorm.width > 100) {
          _this2.scormWidth = _this2.scorm.width;
          // Only get fixed size on height if width is also fixed.
          if (_this2.scorm.height && _this2.scorm.height > 100) {
            _this2.scormHeight = _this2.scorm.height;
          }
        }
      }
      // Listen for events to update the TOC, navigate through SCOs and go offline.
      _this2.tocObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SCORM_UPDATE_TOC_EVENT, data => {
        if (data.scormId !== _this2.scorm.id) {
          return;
        }
        if (_this2.offline) {
          // Wait a bit to make sure data is stored.
          setTimeout(() => _this2.refreshToc(), 100);
        } else {
          _this2.refreshToc();
        }
      }, _this2.siteId);
      _this2.launchNextObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SCORM_LAUNCH_NEXT_SCO_EVENT, data => {
        if (data.scormId === _this2.scorm.id && _this2.currentSco) {
          const nextSco = _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.getNextScoFromToc(_this2.toc, _this2.currentSco.id);
          if (nextSco) {
            _this2.loadSco(nextSco);
          }
        }
      }, _this2.siteId);
      _this2.launchPrevObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SCORM_LAUNCH_PREV_SCO_EVENT, data => {
        if (data.scormId === _this2.scorm.id && _this2.currentSco) {
          const previousSco = _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.getPreviousScoFromToc(_this2.toc, _this2.currentSco.id);
          if (previousSco) {
            _this2.loadSco(previousSco);
          }
        }
      }, _this2.siteId);
      _this2.goOfflineObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SCORM_GO_OFFLINE_EVENT, data => {
        if (data.scormId !== _this2.scorm.id || _this2.offline) {
          return;
        }
        _this2.offline = true;
        // Wait a bit to prevent collisions between this store and SCORM API's store.
        setTimeout(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          try {
            _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.convertAttemptToOffline(_this2.scorm, _this2.attempt);
          } catch (error) {
            _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
              default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('core.error')
            });
          }
          _this2.refreshToc();
        }), 200);
      }, _this2.siteId);
    })();
  }
  /**
   * Calculate the next and previous SCO.
   *
   * @param scoId Current SCO ID.
   */
  calculateNavigationItems(scoId) {
    this.navigationItems = this.toc.filter(item => item.isvisible).map(item => ({
      item: item,
      title: item.title,
      current: item.id == scoId,
      enabled: !!(item.prereq && item.launch)
    }));
  }
  /**
   * Determine the attempt to use, the mode (normal/preview) and if it's offline or online.
   *
   * @param attemptsData Attempts count.
   * @param accessInfo Access info.
   * @returns Promise resolved when done.
   */
  determineAttemptAndMode(attemptsData, accessInfo) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.determineAttemptToContinue(_this3.scorm, attemptsData);
      let incomplete = false;
      _this3.attempt = data.num;
      _this3.offline = data.offline;
      if (_this3.attempt != attemptsData.lastAttempt.num) {
        _this3.attemptToContinue = _this3.attempt;
      }
      // Check if current attempt is incomplete.
      if (_this3.attempt > 0) {
        incomplete = yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.isAttemptIncomplete(_this3.scorm.id, _this3.attempt, {
          offline: _this3.offline,
          cmId: _this3.cmId
        });
      }
      // Determine mode and attempt to use.
      const result = _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.determineAttemptAndMode(_this3.scorm, _this3.mode, _this3.attempt, _this3.newAttempt, incomplete, accessInfo.cansavetrack);
      if (result.attempt > _this3.attempt) {
        // We're creating a new attempt.
        if (_this3.offline) {
          // Last attempt was offline, so we'll create a new offline attempt.
          yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.createOfflineAttempt(_this3.scorm, result.attempt, attemptsData.online.length);
        } else {
          try {
            // Last attempt was online, verify that we can create a new online attempt. We ignore cache.
            yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getScormUserData(_this3.scorm.id, result.attempt, {
              cmId: _this3.cmId,
              readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
            });
          } catch {
            // Cannot communicate with the server, create an offline attempt.
            _this3.offline = true;
            yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.createOfflineAttempt(_this3.scorm, result.attempt, attemptsData.online.length);
          }
        }
      }
      _this3.mode = result.mode;
      _this3.newAttempt = result.newAttempt;
      _this3.attempt = result.attempt;
    })();
  }
  /**
   * Fetch data needed to play the SCORM.
   */
  fetchData() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.scorm) {
        yield _this4.initialize();
      }
      // Wait for any ongoing sync to finish. We won't sync a SCORM while it's being played.
      yield _services_scorm_sync__WEBPACK_IMPORTED_MODULE_10__.AddonModScormSync.waitForSync(_this4.scorm.id);
      try {
        // Get attempts data.
        const [attemptsData, accessInfo] = yield Promise.all([_services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getAttemptCount(_this4.scorm.id, {
          cmId: _this4.cmId
        }), _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getAccessInformation(_this4.scorm.id, {
          cmId: _this4.cmId
        })]);
        _this4.accessInfo = accessInfo;
        yield _this4.determineAttemptAndMode(attemptsData, accessInfo);
        const [data] = yield Promise.all([_services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getScormUserData(_this4.scorm.id, _this4.attempt, {
          cmId: _this4.cmId,
          offline: _this4.offline
        }), _this4.fetchToc()]);
        _this4.userData = data;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.mod_scorm.errorgetscorm')
        });
      }
    })();
  }
  /**
   * Fetch the TOC.
   *
   * @returns Promise resolved when done.
   */
  fetchToc() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this5.loadingToc = true;
      try {
        // We need to check incomplete again: attempt number or status might have changed.
        _this5.incomplete = yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.isAttemptIncomplete(_this5.scorm.id, _this5.attempt, {
          offline: _this5.offline,
          cmId: _this5.cmId
        });
        // Get TOC.
        _this5.toc = yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.getToc(_this5.scorm.id, _this5.attempt, _this5.incomplete, {
          organization: _this5.organizationId,
          offline: _this5.offline,
          cmId: _this5.cmId
        });
        if (_this5.currentSco) {
          return;
        }
        if (_this5.newAttempt) {
          // Creating a new attempt, use the first SCO defined by the SCORM.
          _this5.initialScoId = _this5.scorm.launch;
        }
        // Determine current SCO if we received an ID.
        if (_this5.initialScoId && _this5.initialScoId > 0) {
          // SCO set by parameter, get it from TOC.
          _this5.currentSco = _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.getScoFromToc(_this5.toc, _this5.initialScoId);
        }
        if (_this5.currentSco) {
          return;
        }
        // No SCO defined. Get the first valid one.
        const sco = yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.getFirstSco(_this5.scorm.id, _this5.attempt, {
          toc: _this5.toc,
          organization: _this5.organizationId,
          mode: _this5.mode,
          offline: _this5.offline,
          cmId: _this5.cmId
        });
        if (sco) {
          _this5.currentSco = sco;
        } else {
          // We couldn't find a SCO to load: they're all inactive or without launch URL.
          _this5.errorMessage = 'addon.mod_scorm.errornovalidsco';
        }
      } finally {
        _this5.loadingToc = false;
      }
    })();
  }
  /**
   * Load a SCO.
   *
   * @param sco The SCO to load.
   * @returns Promise resolved when done.
   */
  loadSco(sco) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.dataModel) {
        // Create the model.
        _this6.dataModel = new _classes_data_model_12__WEBPACK_IMPORTED_MODULE_7__.AddonModScormDataModel12(_this6.siteId, _this6.scorm, sco.id, _this6.attempt, _this6.userData ?? {}, _this6.mode, _this6.offline, _this6.canSaveTracks);
        // Add the model to the window so the SCORM can access it.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        window.API = _this6.dataModel;
      } else {
        // Changing SCO. First unload the existing SCO to make sure the callback to send the data has been called.
        _this6.src = '';
        yield _static_wait__WEBPACK_IMPORTED_MODULE_13__.CoreWait.nextTick();
        // Load the SCO in the existing model.
        _this6.dataModel.loadSco(sco.id);
      }
      _this6.currentSco = sco;
      _this6.title = sco.title || _this6.scorm.name; // Try to use SCO title.
      _this6.calculateNavigationItems(sco.id);
      // Load the SCO source.
      _this6.src = yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getScoSrc(_this6.scorm, sco);
      if (sco.scormtype === 'asset') {
        // Mark the asset as completed.
        _this6.markCompleted(sco);
      }
      _this6.logEvent(sco.id);
    })();
  }
  /**
   * Given an SCO, mark it as completed.
   *
   * @param sco SCO to mark.
   * @returns Promise resolved when done.
   */
  markCompleted(sco) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.canSaveTracks) {
        return;
      }
      const tracks = [{
        element: 'cmi.core.lesson_status',
        value: 'completed'
      }];
      try {
        _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.saveTracks(sco.id, _this7.attempt, tracks, _this7.scorm, _this7.offline);
      } catch {
        // Error saving data. Go offline if needed.
        if (_this7.offline) {
          return;
        }
        const data = yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getScormUserData(_this7.scorm.id, _this7.attempt, {
          cmId: _this7.cmId
        });
        if (data[sco.id] && data[sco.id].userdata['cmi.core.lesson_status'] === 'completed') {
          // Already marked as completed.
          return;
        }
        try {
          // Go offline.
          yield _services_scorm_helper__WEBPACK_IMPORTED_MODULE_9__.AddonModScormHelper.convertAttemptToOffline(_this7.scorm, _this7.attempt);
          _this7.offline = true;
          _this7.dataModel?.setOffline(true);
          yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.saveTracks(sco.id, _this7.attempt, tracks, _this7.scorm, true);
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('core.error')
          });
        }
      } finally {
        // Refresh TOC, some prerequisites might have changed.
        _this7.refreshToc();
      }
    })();
  }
  /**
   * Show the TOC.
   */
  openToc() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const {
        AddonModScormTocComponent
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_scorm_components_toc_toc_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/toc/toc */ 75640));
      const modalData = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_14__.CoreModals.openSideModal({
        component: AddonModScormTocComponent,
        componentProps: {
          toc: _this8.toc,
          attemptToContinue: _this8.attemptToContinue,
          selected: _this8.currentSco && _this8.currentSco.id,
          moduleId: _this8.cmId,
          courseId: _this8.courseId,
          accessInfo: _this8.accessInfo,
          mode: _this8.mode
        }
      });
      if (modalData) {
        _this8.loadSco(modalData);
      }
    })();
  }
  /**
   * Refresh the TOC.
   *
   * @returns Promise resolved when done.
   */
  refreshToc() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.invalidateAllScormData(_this9.scorm.id));
        yield _this9.fetchToc();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.mod_scorm.errorgetscorm')
        });
      }
    })();
  }
  /**
   * Set SCORM start time.
   *
   * @param scoId SCO ID.
   * @returns Promise resolved when done.
   */
  setStartTime(scoId) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this0.canSaveTracks) {
        return;
      }
      const tracks = [{
        element: 'x.start.time',
        value: String(_static_time__WEBPACK_IMPORTED_MODULE_4__.CoreTime.timestamp())
      }];
      yield _services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.saveTracks(scoId, _this0.attempt, tracks, _this0.scorm, _this0.offline);
      if (_this0.offline) {
        return;
      }
      // New online attempt created, update cached data about online attempts.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.getAttemptCount(_this0.scorm.id, {
        cmId: _this0.cmId,
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
      }));
    })();
  }
  /**
   * Log event.
   *
   * @param scoId SCO ID.
   */
  logEvent(scoId) {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_scorm__WEBPACK_IMPORTED_MODULE_8__.AddonModScorm.logLaunchSco(_this1.scorm.id, scoId));
      let url = '/mod/scorm/player.php';
      if (_this1.scorm.popup) {
        url += `?a=${_this1.scorm.id}&currentorg=${_this1.organizationId}&scoid=${scoId}` + `&display=popup&mode=${_this1.mode}`;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_11__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_11__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_scorm_get_scorm_user_data',
        name: _this1.scorm.name,
        data: {
          id: _this1.scorm.id,
          scoid: scoId,
          organization: _this1.organizationId,
          category: 'scorm'
        },
        url
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    // Empty src when leaving the state so unload event is triggered in the iframe.
    this.src = '';
    _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.ACTIVITY_DATA_SENT, {
      module: 'scorm'
    });
    // Stop listening for events.
    this.tocObserver?.off();
    this.launchNextObserver?.off();
    this.launchPrevObserver?.off();
    setTimeout(() => {
      this.goOfflineObserver?.off();
    }, 500);
    // Unblock the SCORM so it can be synced.
    _services_sync__WEBPACK_IMPORTED_MODULE_3__.CoreSync.unblockOperation(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SCORM_COMPONENT, this.scorm.id, 'player');
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModScormPlayerPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModScormPlayerPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵdefineComponent"]({
    type: AddonModScormPlayerPage,
    selectors: [["page-addon-mod-scorm-player"]],
    decls: 15,
    vars: 11,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], [3, "loading"], [3, "hideUntil"], ["id", "scorm_object", "allow", "camera; microphone", 3, "src", "iframeWidth", "iframeHeight", "showFullscreenOnToolbar", "autoFullscreenOnRotate"], ["collapsible-footer", "", "appearOnBottom", "", "slot", "fixed", 3, "items"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-list-ul", "slot", "icon-only", "aria-hidden", "true"], ["collapsible-footer", "", "appearOnBottom", "", "slot", "fixed", 3, "action", "items"]],
    template: function AddonModScormPlayerPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](8, "ion-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](9, AddonModScormPlayerPage_Conditional_9_Template, 2, 2, "core-button-with-spinner", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](10, "ion-content")(11, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](12, AddonModScormPlayerPage_Conditional_12_Template, 1, 5, "core-iframe", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](13, AddonModScormPlayerPage_Conditional_13_Template, 3, 3, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](14, AddonModScormPlayerPage_Conditional_14_Template, 1, 1, "core-navigation-bar", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.cmId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.showToc ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.loaded ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](!ctx.src && ctx.errorMessage ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.loaded && ctx.navigationItems.length > 1 ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_17__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonBackButton, _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_21__.CoreButtonWithSpinnerComponent, _core_components_iframe_iframe__WEBPACK_IMPORTED_MODULE_22__.CoreIframeComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_23__.CoreLoadingComponent, _core_components_navigation_bar_navigation_bar__WEBPACK_IMPORTED_MODULE_24__.CoreNavigationBarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_25__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_26__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_27__.CoreCollapsibleFooterDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_28__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_scorm_pages_player_player_ts.js.map