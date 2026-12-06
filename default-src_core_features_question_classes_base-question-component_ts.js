"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_question_classes_base-question-component_ts"],{

/***/ 1762
/*!***********************************************************************!*\
  !*** ./src/core/features/question/classes/base-question-component.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreQuestionBaseComponent: () => (/* binding */ CoreQuestionBaseComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_colors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/colors */ 5463);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _services_question_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/question-helper */ 69319);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/utils/create-html-element */ 35161);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @classes/promised-value */ 25124);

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
 * Base class for components to render a question.
 */
class CoreQuestionBaseComponent {
  constructor() {
    this.offlineEnabled = false; // Whether the question can be answered in offline.
    this.review = false; // Whether the user is in review mode.
    this.buttonClicked = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter(); // Will emit when a behaviour button is clicked.
    this.onAbort = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter(); // Should emit an event if the question should be aborted.
    this.correctIcon = '';
    this.incorrectIcon = '';
    this.partialCorrectIcon = '';
    this.hostElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef).nativeElement;
    this.onReadyPromise = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_13__.CorePromisedValue();
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_9__.CoreLogger.getInstance(this.constructor.name);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.correctIcon = _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.getCorrectIcon().fullName;
    this.incorrectIcon = _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.getIncorrectIcon().fullName;
    this.partialCorrectIcon = _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.getPartiallyCorrectIcon().fullName;
    if (!this.question) {
      this.logger.warn('Aborting because of no question received.');
      return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
    }
    this.init();
  }
  /**
   * Initialize the question component, override it if needed.
   */
  init() {
    this.initComponent();
    this.onReadyPromise.resolve();
  }
  /**
   * Initialize the component and the question text.
   *
   * @returns Element containing the question HTML, void if the data is not valid.
   */
  initComponent() {
    if (!this.question) {
      return;
    }
    this.hostElement.classList.add('core-question-container');
    const questionElement = (0,_core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_12__.convertTextToHTMLElement)(this.question.html);
    // Extract question text.
    this.question.text = _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentsOfElement(questionElement, '.qtext');
    if (this.question.text === undefined) {
      this.logger.warn('Aborting because of an error parsing question.', this.question.slot);
      return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
    }
    return questionElement;
  }
  /**
   * Initialize a question component of type calculated or calculated simple.
   *
   * @returns Element containing the question HTML, void if the data is not valid.
   */
  initCalculatedComponent() {
    // Treat the input text first.
    const questionEl = this.initInputTextComponent();
    if (!questionEl) {
      return;
    }
    // Check if the question has a select for units.
    if (this.treatCalculatedSelectUnits(questionEl)) {
      return questionEl;
    }
    // Check if the question has radio buttons for units.
    if (this.treatCalculatedRadioUnits(questionEl)) {
      return questionEl;
    }
    return questionEl;
  }
  /**
   * Treat a calculated question units in case they use radio buttons.
   *
   * @param questionEl Question HTML element.
   * @returns True if question has units using radio buttons.
   */
  treatCalculatedRadioUnits(questionEl) {
    // Check if the question has radio buttons for units.
    const radios = Array.from(questionEl.querySelectorAll('input[type="radio"]'));
    if (!radios.length || !this.question) {
      return false;
    }
    const question = this.question;
    question.options = [];
    for (const i in radios) {
      const radioEl = radios[i];
      const option = {
        id: radioEl.id,
        class: '',
        name: radioEl.name,
        value: radioEl.value,
        checked: radioEl.checked,
        disabled: radioEl.disabled
      };
      // Get the label with the question text.
      const label = questionEl.querySelector(`label[for="${option.id}"]`);
      question.optionsName = option.name;
      if (!label || option.name === undefined || option.value === undefined) {
        // Something went wrong when extracting the questions data. Abort.
        this.logger.warn('Aborting because of an error parsing options.', question.slot, option.name);
        _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
        return true;
      }
      option.text = label.innerText;
      if (radioEl.checked) {
        // If the option is checked we use the model to select the one.
        question.unit = option.value;
      }
      question.options.push(option);
    }
    // Check which one should be displayed first: the options or the input.
    if (question.parsedSettings && question.parsedSettings.unitsleft !== null) {
      question.optionsFirst = question.parsedSettings.unitsleft == '1';
    } else {
      const input = questionEl.querySelector('input[type="text"][name*=answer]');
      question.optionsFirst = questionEl.innerHTML.indexOf(input?.outerHTML || '') > questionEl.innerHTML.indexOf(radios[0].outerHTML);
    }
    return true;
  }
  /**
   * Treat a calculated question units in case they use a select.
   *
   * @param questionEl Question HTML element.
   * @returns True if question has units using a select.
   */
  treatCalculatedSelectUnits(questionEl) {
    // Check if the question has a select for units.
    const select = questionEl.querySelector('select[name*=unit]');
    const options = select && Array.from(select.querySelectorAll('option'));
    if (!select || !options?.length || !this.question) {
      return false;
    }
    const question = this.question;
    const selectModel = {
      id: select.id,
      name: select.name,
      disabled: select.disabled,
      options: []
    };
    // Treat each option.
    for (const i in options) {
      const optionEl = options[i];
      if (optionEl.value === undefined) {
        this.logger.warn('Aborting because couldn\'t find input.', this.question?.slot);
        _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
        return true;
      }
      const option = {
        value: optionEl.value,
        label: optionEl.innerHTML,
        selected: optionEl.selected
      };
      if (optionEl.selected) {
        selectModel.selected = option.value;
      }
      selectModel.options.push(option);
    }
    if (!selectModel.selected) {
      // No selected option, select the first one.
      selectModel.selected = selectModel.options[0].value;
    }
    // Get the accessibility label.
    const accessibilityLabel = questionEl.querySelector(`label[for="${select.id}"]`);
    selectModel.accessibilityLabel = accessibilityLabel?.innerHTML;
    question.select = selectModel;
    // Check which one should be displayed first: the select or the input.
    if (question.parsedSettings && question.parsedSettings.unitsleft !== null) {
      question.selectFirst = question.parsedSettings.unitsleft == '1';
    } else {
      const input = questionEl.querySelector('input[type="text"][name*=answer]');
      question.selectFirst = questionEl.innerHTML.indexOf(input?.outerHTML || '') > questionEl.innerHTML.indexOf(select.outerHTML);
    }
    return true;
  }
  /**
   * Initialize a question component of type essay.
   *
   * @param review Whether we're in review mode.
   * @returns Element containing the question HTML, void if the data is not valid.
   */
  initEssayComponent(review) {
    const questionEl = this.initComponent();
    if (!questionEl || !this.question) {
      return;
    }
    const question = this.question;
    const answerDraftIdInput = questionEl.querySelector('input[name*="_answer:itemid"]');
    if (question.parsedSettings) {
      question.allowsAttachments = question.parsedSettings.attachments != '0';
      question.allowsAnswerFiles = question.parsedSettings.responseformat === 'editorfilepicker';
      question.isMonospaced = question.parsedSettings.responseformat === 'monospaced';
      question.isPlainText = question.isMonospaced || question.parsedSettings.responseformat === 'plain';
      question.hasInlineText = question.parsedSettings.responseformat !== 'noinline';
    } else {
      question.allowsAttachments = !!questionEl.querySelector('div[id*=filemanager]');
      question.allowsAnswerFiles = !!answerDraftIdInput;
      question.isMonospaced = !!questionEl.querySelector('.qtype_essay_monospaced');
      question.isPlainText = question.isMonospaced || !!questionEl.querySelector('.qtype_essay_plain');
    }
    if (review) {
      // Search the answer and the attachments.
      question.answer = _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentsOfElement(questionEl, '.qtype_essay_response');
      question.wordCountInfo = questionEl.querySelector('.answer > p')?.innerHTML;
      if (question.parsedSettings) {
        question.attachments = Array.from(_services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.getResponseFileAreaFiles(question, 'attachments'));
      } else {
        question.attachments = _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.getQuestionAttachmentsFromHtml(_static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentsOfElement(questionEl, '.attachments') || '');
      }
      // Treat plagiarism.
      this.handleEssayPlagiarism(questionEl);
      return questionEl;
    }
    const textarea = questionEl.querySelector('textarea[name*=_answer]');
    question.hasDraftFiles = question.allowsAnswerFiles && _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.hasDraftFileUrls(questionEl.innerHTML);
    if (!textarea && (question.hasInlineText || !question.allowsAttachments)) {
      // Textarea not found, we might be in review. Search the answer and the attachments.
      question.answer = _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentsOfElement(questionEl, '.qtype_essay_response');
      question.attachments = _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.getQuestionAttachmentsFromHtml(_static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentsOfElement(questionEl, '.attachments') || '');
      return questionEl;
    }
    if (textarea) {
      const input = questionEl.querySelector('input[type="hidden"][name*=answerformat]');
      let content = _static_text__WEBPACK_IMPORTED_MODULE_6__.CoreText.decodeHTML(textarea.innerHTML || '');
      if (question.hasDraftFiles && question.responsefileareas) {
        content = _services_file_helper__WEBPACK_IMPORTED_MODULE_3__.CoreFileHelper.replaceDraftfileUrls(_services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getRequiredCurrentSite().getURL(), content, _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.getResponseFileAreaFiles(question, 'answer')).text;
      }
      question.textarea = {
        id: textarea.id,
        name: textarea.name,
        text: content
      };
      if (input) {
        question.formatInput = {
          name: input.name,
          value: input.value
        };
      }
    }
    if (answerDraftIdInput) {
      question.answerDraftIdInput = {
        name: answerDraftIdInput.name,
        value: Number(answerDraftIdInput.value)
      };
    }
    if (question.allowsAttachments) {
      const attachmentsInput = questionEl.querySelector('.attachments input[name*=_attachments]');
      const objectElement = questionEl.querySelector('.attachments object');
      const fileManagerUrl = objectElement && objectElement.data;
      if (attachmentsInput) {
        question.attachmentsDraftIdInput = {
          name: attachmentsInput.name,
          value: Number(attachmentsInput.value)
        };
      }
      if (question.parsedSettings) {
        question.attachmentsMaxFiles = Number(question.parsedSettings.attachments);
        question.attachmentsAcceptedTypes = question.parsedSettings.filetypeslist?.join(',');
      }
      if (fileManagerUrl) {
        const params = _static_url__WEBPACK_IMPORTED_MODULE_7__.CoreUrl.extractUrlParams(fileManagerUrl);
        const maxBytes = Number(params.maxbytes);
        const areaMaxBytes = Number(params.areamaxbytes);
        question.attachmentsMaxBytes = maxBytes === -1 || areaMaxBytes === -1 ? Math.max(maxBytes, areaMaxBytes) : Math.min(maxBytes, areaMaxBytes);
      }
    }
    return questionEl;
  }
  /**
   * Handle plagiarism in an essay question.
   *
   * @param questionEl Element with the question html.
   */
  handleEssayPlagiarism(questionEl) {
    if (!this.question) {
      return;
    }
    const question = this.question;
    const answerPlagiarism = questionEl.querySelector('.answer .core_plagiarism_links');
    if (answerPlagiarism) {
      question.answerPlagiarism = answerPlagiarism.innerHTML;
    }
    const attachments = question.attachments;
    if (!attachments?.length) {
      return;
    }
    const attachmentsPlagiarisms = Array.from(questionEl.querySelectorAll('.attachments .core_plagiarism_links'));
    const questionAttachmentsPlagiarisms = [];
    attachmentsPlagiarisms.forEach(plagiarism => {
      // Search the URL of the attachment it affects.
      const attachmentUrl = plagiarism.parentElement?.querySelector('a')?.href;
      if (!attachmentUrl) {
        return;
      }
      const position = attachments.findIndex(file => _services_file_helper__WEBPACK_IMPORTED_MODULE_3__.CoreFileHelper.getFileUrl(file) === attachmentUrl);
      if (position >= 0) {
        questionAttachmentsPlagiarisms[position] = plagiarism.innerHTML;
      }
    });
    question.attachmentsPlagiarisms = questionAttachmentsPlagiarisms;
  }
  /**
   * Initialize a question component that uses the original question text with some basic treatment.
   *
   * @param contentSelector The selector to find the question content (text).
   * @returns Element containing the question HTML, void if the data is not valid.
   */
  initOriginalTextComponent(contentSelector) {
    if (!this.question) {
      return;
    }
    const element = (0,_core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_12__.convertTextToHTMLElement)(this.question.html);
    // Get question content.
    const content = element.querySelector(contentSelector);
    if (!content) {
      this.logger.warn('Aborting because of an error parsing question.', this.question.slot);
      return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
    }
    // Remove sequencecheck and validation error.
    _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.removeElement(content, 'input[name*=sequencecheck]');
    _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.removeElement(content, '.validationerror');
    // Replace Moodle's correct/incorrect and feedback classes with our own.
    _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.replaceCorrectnessClasses(element);
    _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.replaceFeedbackClasses(element);
    // Treat the correct/incorrect icons.
    _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.treatCorrectnessIcons(element);
    // Set the question text.
    this.question.text = content.innerHTML;
    return element;
  }
  /**
   * Initialize a question component that has an input of type "text".
   *
   * @returns Element containing the question HTML, void if the data is not valid.
   */
  initInputTextComponent() {
    const questionEl = this.initComponent();
    if (!questionEl || !this.question) {
      return;
    }
    // Get the input element.
    const question = this.question;
    const input = questionEl.querySelector('input[type="text"][name*=answer]');
    if (!input) {
      this.logger.warn('Aborting because couldn\'t find input.', this.question.slot);
      return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
    }
    question.input = {
      id: input.id,
      name: input.name,
      value: input.value,
      readOnly: input.readOnly,
      isInline: !!input.closest('.qtext') // The answer can be inside the question text.
    };
    // Check if question is marked as correct.
    if (input.classList.contains('incorrect')) {
      question.input.correctClass = 'core-question-incorrect';
      question.input.correctIcon = this.incorrectIcon;
      question.input.correctIconColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.DANGER;
      question.input.correctIconLabel = 'core.question.incorrect';
    } else if (input.classList.contains('correct')) {
      question.input.correctClass = 'core-question-correct';
      question.input.correctIcon = this.correctIcon;
      question.input.correctIconColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.SUCCESS;
      question.input.correctIconLabel = 'core.question.correct';
    } else if (input.classList.contains('partiallycorrect')) {
      question.input.correctClass = 'core-question-partiallycorrect';
      question.input.correctIcon = this.partialCorrectIcon;
      question.input.correctIconColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.WARNING;
      question.input.correctIconLabel = 'core.question.partiallycorrect';
    } else {
      question.input.correctClass = '';
      question.input.correctIcon = '';
      question.input.correctIconColor = '';
      question.input.correctIconLabel = '';
    }
    if (question.input.isInline) {
      // Handle correct/incorrect classes and icons.
      const content = questionEl.querySelector('.qtext');
      if (content) {
        _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.replaceCorrectnessClasses(content);
        _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.treatCorrectnessIcons(content);
        question.text = content.innerHTML;
      }
    }
    return questionEl;
  }
  /**
   * Initialize a question component with a "match" behaviour.
   *
   * @returns Element containing the question HTML, void if the data is not valid.
   */
  initMatchComponent() {
    const questionEl = this.initComponent();
    if (!questionEl || !this.question) {
      return;
    }
    // Find rows.
    const question = this.question;
    const rows = Array.from(questionEl.querySelectorAll('table.answer tr'));
    if (!rows || !rows.length) {
      this.logger.warn('Aborting because couldn\'t find any row.', question.slot);
      return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
    }
    question.rows = [];
    for (const i in rows) {
      const row = rows[i];
      const columns = Array.from(row.querySelectorAll('td'));
      if (!columns || columns.length < 2) {
        this.logger.warn('Aborting because couldn\'t the right columns.', question.slot);
        return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
      }
      // Get the select and the options.
      const select = columns[1].querySelector('select');
      const options = Array.from(columns[1].querySelectorAll('option'));
      if (!select || !options || !options.length) {
        this.logger.warn('Aborting because couldn\'t find select or options.', question.slot);
        return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
      }
      const rowModel = {
        id: select.id.replace(/:/g, '\\:'),
        name: select.name,
        disabled: select.disabled,
        options: [],
        text: columns[0].innerHTML // Row's text should be in the first column.
      };
      // Check if answer is correct.
      if (columns[1].className.includes('partiallycorrect')) {
        rowModel.correctClass = 'partiallycorrect';
        rowModel.correctColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.WARNING;
      } else if (columns[1].className.includes('incorrect')) {
        rowModel.correctClass = 'incorrect';
        rowModel.correctColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.DANGER;
      } else if (columns[1].className.includes('correct')) {
        rowModel.correctClass = 'correct';
        rowModel.correctColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.SUCCESS;
      }
      // Treat each option.
      for (const j in options) {
        const optionEl = options[j];
        if (optionEl.value === undefined) {
          this.logger.warn('Aborting because couldn\'t find the value of an option.', question.slot);
          return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
        }
        const option = {
          value: optionEl.value,
          label: _static_text__WEBPACK_IMPORTED_MODULE_6__.CoreText.decodeHTML(optionEl.innerHTML),
          selected: optionEl.selected
        };
        if (option.selected) {
          rowModel.selected = option.value;
        }
        rowModel.options.push(option);
      }
      // Get the accessibility label.
      const accessibilityLabel = columns[1].querySelector('label.accesshide');
      rowModel.accessibilityLabel = accessibilityLabel?.innerHTML;
      question.rows.push(rowModel);
    }
    question.loaded = true;
    return questionEl;
  }
  /**
   * Initialize a question component with a multiple choice (checkbox) or single choice (radio).
   *
   * @returns Element containing the question HTML, void if the data is not valid.
   */
  initMultichoiceComponent() {
    const questionEl = this.initComponent();
    if (!questionEl || !this.question) {
      return;
    }
    // Get the prompt.
    const question = this.question;
    question.prompt = _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentsOfElement(questionEl, '.prompt');
    // Search radio buttons first (single choice).
    let options = Array.from(questionEl.querySelectorAll('input[type="radio"]'));
    if (!options || !options.length) {
      // Radio buttons not found, it should be a multi answer. Search for checkbox.
      question.multi = true;
      options = Array.from(questionEl.querySelectorAll('input[type="checkbox"]'));
      if (!options || !options.length) {
        // No checkbox found either. Abort.
        this.logger.warn('Aborting because of no radio and checkbox found.', question.slot);
        return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
      }
    }
    question.options = [];
    question.disabled = true;
    for (const i in options) {
      const element = options[i];
      const option = {
        id: element.id,
        class: '',
        name: element.name,
        value: element.value,
        checked: element.checked,
        disabled: element.disabled
      };
      const parent = element.parentElement;
      if (option.value == '-1') {
        // It's the clear choice option, ignore it.
        continue;
      }
      question.optionsName = option.name;
      question.disabled = question.disabled && element.disabled;
      // Get the label with the question text. Try the new format first.
      const labelId = element.getAttribute('aria-labelledby');
      let label = labelId ? questionEl.querySelector(`#${labelId.replace(/:/g, '\\:')}`) : undefined;
      if (!label) {
        // Not found, use the old format.
        label = questionEl.querySelector(`label[for="${option.id}"]`);
      }
      option.class = label?.className || option.class;
      // Check that we were able to successfully extract options required data.
      if (!label || option.name === undefined || option.value === undefined) {
        // Something went wrong when extracting the questions data. Abort.
        this.logger.warn('Aborting because of an error parsing options.', question.slot, option.name);
        return _services_question_helper__WEBPACK_IMPORTED_MODULE_10__.CoreQuestionHelper.showComponentError(this.onAbort);
      }
      option.text = label.innerHTML;
      if (element.checked) {
        // If the option is checked and it's a single choice we use the model to select the one.
        if (!question.multi) {
          question.singleChoiceModel = option.value;
        }
        if (parent) {
          // Check if answer is correct.
          if (parent.className.includes('partiallycorrect')) {
            option.correctClass = 'partiallycorrect';
            option.correctColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.WARNING;
          } else if (parent.className.includes('incorrect')) {
            option.correctClass = 'incorrect';
            option.correctColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.DANGER;
          } else if (parent.className.includes('correct')) {
            option.correctClass = 'correct';
            option.correctColor = _static_colors__WEBPACK_IMPORTED_MODULE_8__.CoreIonicColorNames.SUCCESS;
          }
          // Search the feedback.
          const feedback = parent.querySelector('.specificfeedback');
          if (feedback) {
            option.feedback = feedback.innerHTML;
          }
        }
      }
      question.options.push(option);
    }
    return questionEl;
  }
  /**
   * @inheritdoc
   */
  ready() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _this.onReadyPromise;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreQuestionBaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreQuestionBaseComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: CoreQuestionBaseComponent,
    selectors: [["ng-component"]],
    inputs: {
      question: "question",
      component: "component",
      componentId: "componentId",
      attemptId: "attemptId",
      offlineEnabled: [2, "offlineEnabled", "offlineEnabled", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_11__.toBoolean],
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId",
      review: [2, "review", "review", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_11__.toBoolean],
      preferredBehaviour: "preferredBehaviour"
    },
    outputs: {
      buttonClicked: "buttonClicked",
      onAbort: "onAbort"
    },
    decls: 0,
    vars: 0,
    template: function CoreQuestionBaseComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_question_classes_base-question-component_ts.js.map