"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_services_utils_dom_ts"],{

/***/ 89911
/*!****************************************!*\
  !*** ./src/core/services/utils/dom.ts ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreDomUtilsProvider: () => (/* binding */ CoreDomUtilsProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _static_bootstrap__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/bootstrap */ 29781);
/* harmony import */ var _static_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/angular */ 10709);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;










/**
 * Utils service with helper functions for UI, DOM elements and HTML code.
 *
 * @deprecated since 5.0. Almost all functions have been moved to CoreDom, but check each function to see where it was moved.
 */
class CoreDomUtilsProvider {
  /**
   * If the download size is higher than a certain threshold shows a confirm dialog.
   *
   * @param size Object containing size to download and a boolean to indicate if its totally or partialy calculated.
   * @param message Code of the message to show. Default: 'core.course.confirmdownload'.
   * @param unknownMessage ID of the message to show if size is unknown.
   * @param wifiThreshold Threshold to show confirm in WiFi connection. Default: CoreWifiDownloadThreshold.
   * @param limitedThreshold Threshold to show confirm in limited connection. Default: CoreDownloadThreshold.
   * @param alwaysConfirm True to show a confirm even if the size isn't high, false otherwise.
   * @returns Promise resolved when the user confirms or if no confirm needed.
   * @deprecated since 5.0. Use CoreAlerts.confirmDownloadSize instead.
   */
  confirmDownloadSize(size, message, unknownMessage, wifiThreshold, limitedThreshold, alwaysConfirm) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.confirmDownloadSize(size, {
        message,
        unknownMessage,
        wifiThreshold,
        limitedThreshold,
        alwaysConfirm
      });
    })();
  }
  /**
   * Given a list of changes for a component input detected by a KeyValueDiffers, create an object similar to the one
   * passed to the ngOnChanges functions.
   *
   * @param changes Changes detected by KeyValueDiffer.
   * @returns Changes in a format like ngOnChanges.
   * @deprecated since 5.0. Use CoreAngular.createChangesFromKeyValueDiff instead.
   */
  createChangesFromKeyValueDiff(changes) {
    return _static_angular__WEBPACK_IMPORTED_MODULE_8__.CoreAngular.createChangesFromKeyValueDiff(changes);
  }
  /**
   * Search all the URLs in a CSS file content.
   *
   * @param code CSS code.
   * @returns List of URLs.
   * @deprecated since 5.0. Use CoreDom.extractUrlsFromCSS instead.
   */
  extractUrlsFromCSS(code) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.extractUrlsFromCSS(code);
  }
  /**
   * Fix syntax errors in HTML.
   *
   * @param html HTML text.
   * @returns Fixed HTML text.
   * @deprecated since 5.0. Use CoreDom.fixHtml instead.
   */
  fixHtml(html) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.fixHtml(html);
  }
  /**
   * Focus an element and open keyboard.
   *
   * @param element HTML element to focus.
   * @deprecated since 5.0. Use CoreDom.focusElement instead.
   */
  focusElement(element) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.focusElement(element);
    })();
  }
  /**
   * Formats a size to be used as width/height of an element.
   * If the size is already valid (like '500px' or '50%') it won't be modified.
   * Returned size will have a format like '500px'.
   *
   * @param size Size to format.
   * @returns Formatted size. If size is not valid, returns an empty string.
   * @deprecated since 5.0. Use CoreDom.formatSizeUnits directly instead.
   */
  formatPixelsSize(size) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.formatSizeUnits(size);
  }
  /**
   * Returns the contents of a certain selection in a DOM element.
   *
   * @param element DOM element to search in.
   * @param selector Selector to search.
   * @returns Selection contents. Undefined if not found.
   * @deprecated since 5.0. Use CoreDom.getContentsOfElement instead.
   */
  getContentsOfElement(element, selector) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentsOfElement(element, selector);
  }
  /**
   * Returns the attribute value of a string element. Only the first element will be selected.
   *
   * @param html HTML element in string.
   * @param attribute Attribute to get.
   * @returns Attribute value.
   * @deprecated since 5.0. Use CoreDom.getHTMLElementAttribute instead.
   */
  getHTMLElementAttribute(html, attribute) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getHTMLElementAttribute(html, attribute);
  }
  /**
   * Returns the computed style measure or 0 if not found or NaN.
   *
   * @param style Style from getComputedStyle.
   * @param measure Measure to get.
   * @returns Result of the measure.
   * @deprecated since 5.0. Use CoreDom.getComputedStyleMeasure instead.
   */
  getComputedStyleMeasure(style, measure) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getComputedStyleMeasure(style, measure);
  }
  /**
   * Get the error message from an error, including debug data if needed.
   *
   * @param error Message to show.
   * @param needsTranslate Whether the error needs to be translated.
   * @returns Error message, null if no error should be displayed.
   * @deprecated since 5.0. Use CoreAlerts.getErrorMessage instead.
   */
  getErrorMessage(error, needsTranslate) {
    const message = _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.getErrorMessage(error);
    return needsTranslate && message ? _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(message) : message;
  }
  /**
   * Check whether an error is an error caused because the user canceled a showConfirm.
   *
   * @param error Error to check.
   * @returns Whether it's a canceled error.
   * @deprecated since 5.0. Use CoreErrorHelper.isCanceledError instead.
   */
  isCanceledError(error) {
    return _services_error_helper__WEBPACK_IMPORTED_MODULE_4__.CoreErrorHelper.isCanceledError(error);
  }
  /**
   * Check whether an error is a silent error that shouldn't be displayed to the user.
   *
   * @param error Error to check.
   * @returns Whether it's a canceled error.
   * @deprecated since 5.0. Use CoreErrorHelper.isSilentError instead.
   */
  isSilentError(error) {
    return _services_error_helper__WEBPACK_IMPORTED_MODULE_4__.CoreErrorHelper.isSilentError(error);
  }
  /**
   * Handle bootstrap tooltips in a certain element.
   *
   * @param element Element to check.
   * @deprecated since 5.0. Use CoreBootstrap.handleJS instead.
   */
  handleBootstrapTooltips(element) {
    _static_bootstrap__WEBPACK_IMPORTED_MODULE_7__.CoreBootstrap.handleJS(element);
  }
  /**
   * Check if an element is outside of screen (viewport).
   *
   * @param scrollEl The element that must be scrolled.
   * @param element DOM element to check.
   * @param point The point of the element to check.
   * @returns Whether the element is outside of the viewport.
   * @deprecated since 5.0. Use CoreDom.isElementOutsideOfScreen instead.
   */
  isElementOutsideOfScreen(scrollEl, element, point = _static_dom__WEBPACK_IMPORTED_MODULE_5__.VerticalPoint.MID) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.isElementOutsideOfScreen(scrollEl, element, point);
  }
  /**
   * Check if rich text editor is enabled.
   *
   * @returns Promise resolved with boolean: true if enabled, false otherwise.
   * @deprecated since 5.0. Plain text area editor has been removed.
   */
  isRichTextEditorEnabled() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return true;
    })();
  }
  /**
   * Move children from one HTMLElement to another.
   *
   * @param oldParent The old parent.
   * @param newParent The new parent.
   * @param prepend If true, adds the children to the beginning of the new parent.
   * @returns List of moved children.
   * @deprecated since 5.0. Use CoreDom.moveChildren instead.
   */
  moveChildren(oldParent, newParent, prepend) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.moveChildren(oldParent, newParent, prepend);
  }
  /**
   * Search and remove a certain element from inside another element.
   *
   * @param element DOM element to search in.
   * @param selector Selector to search.
   * @deprecated since 5.0. Use CoreDom.removeElementFromElement instead.
   */
  removeElement(element, selector) {
    _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.removeElement(element, selector);
  }
  /**
   * Search and remove a certain element from an HTML code.
   *
   * @param html HTML code to change.
   * @param selector Selector to search.
   * @param removeAll True if it should remove all matches found, false if it should only remove the first one.
   * @returns HTML without the element.
   * @deprecated since 5.0. Use CoreDom.removeElementFromHtml instead.
   */
  removeElementFromHtml(html, selector, removeAll) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.removeElementFromHtml(html, selector, removeAll);
  }
  /**
   * Search for certain classes in an element contents and replace them with the specified new values.
   *
   * @param element DOM element.
   * @param map Mapping of the classes to replace. Keys must be the value to replace, values must be
   *            the new class name. Example: {'correct': 'core-question-answer-correct'}.
   * @deprecated since 5.0. Use CoreDom.replaceClassesInElement instead.
   */
  replaceClassesInElement(element, map) {
    _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.replaceClassesInElement(element, map);
  }
  /**
   * Given an HTML, search all links and media and tries to restore original sources using the paths object.
   *
   * @param html HTML code.
   * @param paths Object linking URLs in the html code with the real URLs to use.
   * @param anchorFn Function to call with each anchor. Optional.
   * @returns Treated HTML code.
   * @deprecated since 5.0. Use CoreDom.restoreSourcesInHtml instead.
   */
  restoreSourcesInHtml(html, paths, anchorFn) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.restoreSourcesInHtml(html, paths, anchorFn);
  }
  /**
   * Returns height of the content.
   *
   * @param content Content where to execute the function.
   * @returns Promise resolved with content height.
   * @deprecated since 5.0. Use CoreDom.getContentHeight instead.
   */
  getContentHeight(content) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getContentHeight(content);
    })();
  }
  /**
   * Returns scroll height of the content.
   *
   * @param content Content where to execute the function.
   * @returns Promise resolved with scroll height.
   * @deprecated since 5.0. Use CoreDom.getScrollHeight instead.
   */
  getScrollHeight(content) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getScrollHeight(content);
    })();
  }
  /**
   * Returns scrollTop of the content.
   *
   * @param content Content where to execute the function.
   * @returns Promise resolved with scroll top.
   * @deprecated since 5.0. Use CoreDom.getScrollTop instead.
   */
  getScrollTop(content) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.getScrollTop(content);
    })();
  }
  /**
   * Show an alert modal with a button to close it.
   *
   * @param header Title to show.
   * @param message Message to show.
   * @param buttonText Text of the button.
   * @param autocloseTime Number of milliseconds to wait to close the modal. If not defined, modal won't be closed.
   * @returns Promise resolved with the alert modal.
   * @deprecated since 5.0. Use CoreAlerts.show instead.
   */
  showAlert(header, message, buttonText, autocloseTime) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.show({
        header,
        message,
        buttons: [buttonText || _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.ok')],
        autoCloseTime: autocloseTime
      });
    })();
  }
  /**
   * General show an alert modal.
   *
   * @param options Alert options to pass to the alert.
   * @param autocloseTime Number of milliseconds to wait to close the modal. If not defined, modal won't be closed.
   * @returns Promise resolved with the alert modal.
   * @deprecated since 5.0. Use CoreAlerts.show instead.
   */
  showAlertWithOptions() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}, autocloseTime) {
      return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.show({
        ...options,
        autoCloseTime: autocloseTime
      });
    }).apply(this, arguments);
  }
  /**
   * Show an alert modal with a button to close it, translating the values supplied.
   *
   * @param header Title to show.
   * @param message Message to show.
   * @param buttonText Text of the button.
   * @param autocloseTime Number of milliseconds to wait to close the modal. If not defined, modal won't be closed.
   * @returns Promise resolved with the alert modal.
   * @deprecated since 5.0. Use CoreAlerts.show instead, and pass the strings already translated.
   */
  showAlertTranslated(header, message, buttonText, autocloseTime) {
    header = header ? _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(header) : header;
    message = message ? _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(message) : message;
    buttonText = buttonText ? _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(buttonText) : buttonText;
    return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.show({
      header,
      message,
      buttons: [buttonText || _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant('core.ok')],
      autoCloseTime: autocloseTime
    });
  }
  /**
   * Shortcut for a delete confirmation modal.
   *
   * @param translateMessage String key to show in the modal body translated. Default: 'core.areyousure'.
   * @param translateArgs Arguments to pass to translate if necessary.
   * @param options More options. See https://ionicframework.com/docs/v3/api/components/alert/AlertController/
   * @returns Promise resolved if the user confirms and rejected with a canceled error if he cancels.
   * @deprecated since 5.0. Use CoreAlerts.confirmDelete instead.
   */
  showDeleteConfirm() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (translateMessage = 'core.areyousure', translateArgs = {}, options = {}) {
      return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(translateMessage, translateArgs), {
        ...options
      });
    }).apply(this, arguments);
  }
  /**
   * Show a confirm modal.
   *
   * @param message Message to show in the modal body.
   * @param header Header of the modal.
   * @param okText Text of the OK button.
   * @param cancelText Text of the Cancel button.
   * @param options More options.
   * @returns Promise resolved if the user confirms and rejected with a canceled error if he cancels.
   * @deprecated since 5.0. Use CoreAlerts.confirm instead.
   */
  showConfirm(message, header, okText, cancelText, options = {}) {
    return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.confirm(message, {
      header,
      okText,
      cancelText,
      ...options
    });
  }
  /**
   * Show an alert modal with an error message.
   *
   * @param error Message to show.
   * @param needsTranslate Whether the error needs to be translated.
   * @param autoCloseTime Number of milliseconds to wait to close the modal. If not defined, modal won't be closed.
   * @returns Promise resolved with the alert modal.
   * @deprecated since 5.0. Use CoreAlerts.showError instead.
   */
  showErrorModal(error, needsTranslate, autoCloseTime) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (needsTranslate && typeof error === 'string') {
        error = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(error);
      }
      return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.showError(error, {
        autoCloseTime
      });
    })();
  }
  /**
   * Show an alert modal with an error message. It uses a default message if error is not a string.
   *
   * @param error Message to show.
   * @param defaultError Message to show if the error is not a string.
   * @param needsTranslate Whether the error needs to be translated.
   * @param autoCloseTime Number of milliseconds to wait to close the modal. If not defined, modal won't be closed.
   * @returns Promise resolved with the alert modal.
   * @deprecated since 5.0. Use CoreAlerts.showError instead.
   */
  showErrorModalDefault(_x, _x2) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (error, defaultError, needsTranslate = false, autoCloseTime) {
      if (needsTranslate && typeof error === 'string') {
        error = _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(error);
      }
      return _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.showError(error, {
        autoCloseTime,
        default: needsTranslate ? _singletons__WEBPACK_IMPORTED_MODULE_1__.Translate.instant(defaultError) : defaultError
      });
    }).apply(this, arguments);
  }
  /**
   * Show an alert modal with the first warning error message. It uses a default message if error is not a string.
   *
   * @param warnings Warnings returned.
   * @param defaultError Message to show if the error is not a string.
   * @param needsTranslate Whether the error needs to be translated.
   * @param autoCloseTime Number of milliseconds to wait to close the modal. If not defined, modal won't be closed.
   * @returns Promise resolved with the alert modal.
   * @deprecated since 5.0. Use CoreAlerts.showError instead.
   */
  showErrorModalFirstWarning(warnings, defaultError, needsTranslate, autoCloseTime) {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    return this.showErrorModalDefault(warnings?.[0], defaultError, needsTranslate, autoCloseTime);
  }
  /**
   * Displays a loading modal window.
   *
   * @param text The text of the modal window. Default: core.loading.
   * @param needsTranslate Whether the 'text' needs to be translated.
   * @returns Loading element instance.
   * @deprecated since 4.5. Use CoreLoadings.show instead.
   */
  showModalLoading(text, needsTranslate) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_3__.CoreLoadings.show(text, needsTranslate);
    })();
  }
  /**
   * Show a loading modal whilst an operation is running, and an error modal if it fails.
   *
   * @param text Loading dialog text.
   * @param needsTranslate Whether the 'text' needs to be translated.
   * @param operation Operation.
   * @returns Operation result.
   * @deprecated since 5.0. Use CoreLoadings.showOperationModals instead.
   */
  showOperationModals(text, needsTranslate, operation) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_3__.CoreLoadings.showOperationModals(text, needsTranslate, operation);
    })();
  }
  /**
   * Show a modal warning the user that he should use a different app.
   *
   * @param message The warning message.
   * @param link Link to the app to download if any.
   * @returns Promise resolved when done.
   * @deprecated since 5.0. Use CoreAlerts.showDownloadAppNotice instead.
   */
  showDownloadAppNoticeModal(message, link) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.showDownloadAppNotice(message, link);
    })();
  }
  /**
   * Show a prompt modal to input some data.
   *
   * @param message Modal message.
   * @param header Modal header.
   * @param placeholderOrLabel Placeholder (for textual/numeric inputs) or label (for radio/checkbox). By default, "Password".
   * @param type Type of the input element. By default, password.
   * @param buttons Buttons. If not provided or it's an object with texts, OK and Cancel buttons will be displayed.
   * @param options Other alert options.
   * @returns Promise resolved with the input data (true for checkbox/radio) if the user clicks OK, rejected if cancels.
   */
  showPrompt(_x3, _x4, _x5) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (message, header, placeholderOrLabel, type = 'password', buttons, options = {}) {
      const {
        CorePrompts
      } = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ../overlays/prompts */ 35132));
      return CorePrompts.show(message, type, {
        ...options,
        header,
        placeholderOrLabel,
        buttons
      });
    }).apply(this, arguments);
  }
  /**
   * Show a prompt modal to input a textarea.
   *
   * @param title Modal title.
   * @param message Modal message.
   * @param buttons Buttons to pass to the modal.
   * @param placeholder Placeholder of the input element if any.
   * @returns Promise resolved with the entered text if any.
   * @deprecated since 5.0. Use CorePrompts.show instead.
   */
  showTextareaPrompt(title, message, buttons, placeholder) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _singletons__WEBPACK_IMPORTED_MODULE_1__.AlertController.create({
        header: title,
        message,
        inputs: [{
          name: 'textarea-prompt',
          type: 'textarea',
          placeholder: placeholder
        }],
        buttons
      });
      yield alert.present();
      const result = yield alert.onWillDismiss();
      if (result.role === 'cancel') {
        return;
      }
      return result.data?.values?.['textarea-prompt'];
    })();
  }
  /**
   * Displays an autodimissable toast modal window.
   *
   * @param message The text of the toast.
   * @param translateMessage Whether the 'text' needs to be translated.
   * @param duration Duration in ms of the dimissable toast.
   * @param cssClass Class to add to the toast.
   * @returns Toast instance.
   *
   * @deprecated since 4.5. Use CoreToasts.show instead.
   */
  showToast(_x6, _x7) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (message, translateMessage, duration = _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_9__.ToastDuration.SHORT, cssClass = '') {
      return _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_9__.CoreToasts.show({
        message,
        translateMessage,
        duration,
        cssClass,
        position: 'bottom'
      });
    }).apply(this, arguments);
  }
  /**
   * Check if an element supports input via keyboard.
   *
   * @param el HTML element to check.
   * @returns Whether it supports input using keyboard.
   * @deprecated since 5.0. Use CoreDom.supportsInputKeyboard instead.
   */
  supportsInputKeyboard(el) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.supportsInputKeyboard(el);
  }
  /**
   * Converts HTML formatted text to DOM element(s).
   *
   * @param text HTML text.
   * @returns Same text converted to HTMLCollection.
   * @deprecated since 5.0. Use CoreDom.toDom instead.
   */
  toDom(text) {
    return _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.toDom(text);
  }
  /**
   * Wait for images to load.
   *
   * @param element The element to search in.
   * @returns Promise resolved with a boolean: whether there was any image to load.
   * @deprecated since 5.0. Use CoreWait.waitForImages instead.
   */
  waitForImages(element) {
    return _static_wait__WEBPACK_IMPORTED_MODULE_2__.CoreWait.waitForImages(element);
  }
  /**
   * Wrap an HTMLElement with another element.
   *
   * @param el The element to wrap.
   * @param wrapper Wrapper.
   * @deprecated since 5.0. Use CoreDom.wrapElement instead.
   */
  wrapElement(el, wrapper) {
    _static_dom__WEBPACK_IMPORTED_MODULE_5__.CoreDom.wrapElement(el, wrapper);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreDomUtilsProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreDomUtilsProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineInjectable"]({
    token: CoreDomUtilsProvider,
    factory: CoreDomUtilsProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_services_utils_dom_ts.js.map