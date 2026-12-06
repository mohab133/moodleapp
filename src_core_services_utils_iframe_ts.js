"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_services_utils_iframe_ts"],{

/***/ 44411
/*!*******************************************!*\
  !*** ./src/core/services/utils/iframe.ts ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreIframeUtils: () => (/* binding */ CoreIframeUtils),
/* harmony export */   CoreIframeUtilsProvider: () => (/* binding */ CoreIframeUtilsProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_iframe__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/iframe */ 24103);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;



/**
 * "Utils" service with helper functions for iframes, embed and similar.
 *
 * @deprecated since 5.0. Use CoreIframe instead.
 */
class CoreIframeUtilsProvider {
  /**
   * List of tags that can contain an iframe.
   *
   * @deprecated since 5.0. Use CoreIframe.FRAME_TAGS instead.
   */

  /**
   * Check if a frame uses an online URL but the app is offline. If it does, the iframe is hidden and a warning is shown.
   *
   * @param element The frame to check (iframe, embed, ...).
   * @param isSubframe Whether it's a frame inside another frame.
   * @returns True if frame is online and the app is offline, false otherwise.
   * @deprecated since 5.0. Use CoreIframe.checkOnlineFrameInOffline instead.
   */
  checkOnlineFrameInOffline(element, isSubframe) {
    return _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.checkOnlineFrameInOffline(element, isSubframe);
  }
  /**
   * Get auto-login URL for an iframe.
   *
   * @param iframe Iframe element.
   * @param url Original URL.
   * @returns Promise resolved with the URL.
   * @deprecated since 5.0. Use CoreIframe.getAutoLoginUrlForIframe instead.
   */
  getAutoLoginUrlForIframe(iframe, url) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.getAutoLoginUrlForIframe(iframe, url);
    })();
  }
  /**
   * Given an element, return the content window and document.
   * Please notice that the element should be an iframe, embed or similar.
   *
   * @param element Element to treat (iframe, embed, ...).
   * @returns Window and Document.
   * @deprecated since 5.0. Use CoreIframe.getContentWindowAndDocument instead.
   */
  getContentWindowAndDocument(element) {
    return _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.getContentWindowAndDocument(element);
  }
  /**
   * Handle some iframe messages.
   *
   * @param event Message event.
   * @deprecated since 5.0. Use CoreIframe.handleIframeMessage instead.
   */
  handleIframeMessage(event) {
    _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.handleIframeMessage(event);
  }
  /**
   * Redefine the open method in the contentWindow of an element and the sub frames.
   * Please notice that the element should be an iframe, embed or similar.
   *
   * @param element Element to treat (iframe, embed, ...).
   * @param contentWindow The window of the element contents.
   * @param contentDocument The document of the element contents.
   * @deprecated since 5.0. Use CoreIframe.redefineWindowOpen instead.
   */
  redefineWindowOpen(element, contentWindow, contentDocument) {
    _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.redefineWindowOpen(element, contentWindow, contentDocument);
  }
  /**
   * Intercept window.open in a frame and its subframes, shows an error modal instead.
   * Search links (<a>) and open them in browser or InAppBrowser if needed.
   *
   * @param element Element to treat (iframe, embed, ...).
   * @param isSubframe Whether it's a frame inside another frame.
   * @deprecated since 5.0. Use CoreIframe.treatFrame instead.
   */
  treatFrame(element, isSubframe) {
    _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.treatFrame(element, isSubframe);
  }
  /**
   * Search links (<a>) in a frame and open them in browser or InAppBrowser if needed.
   * Only links that haven't been treated by the frame's Javascript will be treated.
   *
   * @param element Element to treat (iframe, embed, ...). Unused parameter.
   * @param contentDocument The document of the element contents.
   * @deprecated since 5.0. Use CoreIframe.treatFrameLinks instead.
   */
  treatFrameLinks(element, contentDocument) {
    _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.treatFrameLinks(contentDocument);
  }
  /**
   * Inject code to the iframes because we cannot access the online ones.
   *
   * @param userScriptWindow Window.
   * @deprecated since 5.0. Use CoreIframe.injectiOSScripts instead.
   */
  injectiOSScripts(userScriptWindow) {
    _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.injectiOSScripts(userScriptWindow);
  }
  /**
   * Fix cookies for an iframe URL.
   *
   * @param url URL of the iframe.
   * @deprecated since 5.0. Use CoreIframe.fixIframeCookies instead.
   */
  fixIframeCookies(url) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.fixIframeCookies(url);
    })();
  }
  /**
   * Check whether the help should be displayed in current OS.
   *
   * @returns Boolean.
   * @deprecated since 5.0. Use CoreIframe.shouldDisplayHelp instead.
   */
  shouldDisplayHelp() {
    return _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.shouldDisplayHelp();
  }
  /**
   * Check whether the help should be displayed for a certain iframe.
   *
   * @param url Iframe URL.
   * @returns Boolean.
   * @deprecated since 5.0. Use CoreIframe.shouldDisplayHelpForUrl instead.
   */
  shouldDisplayHelpForUrl(url) {
    return _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.shouldDisplayHelpForUrl(url);
  }
  /**
   * Open help modal for iframes.
   *
   * @deprecated since 5.0. Use CoreIframe.openIframeHelpModal instead.
   */
  openIframeHelpModal() {
    _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.openIframeHelpModal();
  }
  /**
   * Check if a frame content should be opened with an external app (PDF reader, browser, etc.).
   *
   * @param urlOrFrame Either a URL of a frame, or the frame to check.
   * @returns Whether it should be opened with an external app, and the label for the action to launch in external.
   * @deprecated since 5.0. Use CoreIframe.frameShouldLaunchExternal instead.
   */
  frameShouldLaunchExternal(urlOrFrame) {
    return _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.frameShouldLaunchExternal(urlOrFrame);
  }
  /**
   * Launch a frame content in an external app.
   *
   * @param url Frame URL.
   * @param options Options.
   * @deprecated since 5.0. Use CoreIframe.frameLaunchExternal instead.
   */
  frameLaunchExternal(_x) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (url, options = {}) {
      yield _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.frameLaunchExternal(url, options);
    }).apply(this, arguments);
  }
  static #_ = (() => _staticBlock = () => (this.FRAME_TAGS = _static_iframe__WEBPACK_IMPORTED_MODULE_2__.CoreIframe.FRAME_TAGS, this.ɵfac = function CoreIframeUtilsProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreIframeUtilsProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: CoreIframeUtilsProvider,
    factory: CoreIframeUtilsProvider.ɵfac,
    providedIn: 'root'
  })))();
}
/**
 * @deprecated since 5.0. Use CoreIframe instead.
 */
// eslint-disable-next-line @typescript-eslint/no-deprecated
_staticBlock();
const CoreIframeUtils = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(CoreIframeUtilsProvider);

/***/ }

}]);
//# sourceMappingURL=src_core_services_utils_iframe_ts.js.map