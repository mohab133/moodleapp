"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_services_utils_mimetype_ts"],{

/***/ 93915
/*!*********************************************!*\
  !*** ./src/core/services/utils/mimetype.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreMimetypeUtils: () => (/* binding */ CoreMimetypeUtils),
/* harmony export */   CoreMimetypeUtilsProvider: () => (/* binding */ CoreMimetypeUtilsProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_mimetype__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/mimetype */ 28951);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;




/**
 * "Utils" service with helper functions for mimetypes and extensions.
 *
 * @deprecated since 5.0. Use CoreMimetype instead.
 */
class CoreMimetypeUtilsProvider {
  /**
   * Check if a file extension can be embedded without using iframes.
   *
   * @param extension Extension.
   * @returns Whether it can be embedded.
   * @deprecated since 5.0. Use CoreMimetype.canBeEmbedded instead.
   */
  canBeEmbedded(extension) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.canBeEmbedded(extension);
  }
  /**
   * Clean a extension, removing the dot, hash, extra params...
   *
   * @param extension Extension to clean.
   * @returns Clean extension.
   * @deprecated since 5.0. Use CoreMimetype.cleanExtension instead.
   */
  cleanExtension(extension) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.cleanExtension(extension);
  }
  /**
   * Get the extension of a mimetype. Returns undefined if not found.
   *
   * @param mimetype Mimetype.
   * @param url URL of the file. It will be used if there's more than one possible extension.
   * @returns Extension.
   * @deprecated since 5.0. Use CoreMimetype.getExtension instead.
   */
  getExtension(mimetype, url) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getExtension(mimetype, url);
  }
  /**
   * Set the embed type to display an embedded file and mimetype if not found.
   *
   * @param file File object.
   * @param path Alternative path that will override fileurl from file object.
   * @returns The embedded HTML string.
   * @deprecated since 5.0. Use CoreMimetype.getEmbeddedHtml instead.
   */
  getEmbeddedHtml(file, path) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getEmbeddedHtml(file, path);
  }
  /**
   * Get the URL of the icon of an extension.
   *
   * @param extension Extension.
   * @returns Icon URL.
   * @deprecated since 5.0. Use CoreMimetype.getExtensionIcon instead.
   */
  getExtensionIcon(extension) {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSite();
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getExtensionIcon(extension, site);
  }
  /**
   * Get the name of the icon of an extension.
   *
   * @param extension Extension.
   * @returns Icon. Undefined if not found.
   * @deprecated since 5.0. Use CoreMimetype.getExtensionIconName instead.
   */
  getExtensionIconName(extension) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getExtensionIconName(extension);
  }
  /**
   * Get the "type" (string) of an extension, something like "image", "video" or "audio".
   *
   * @param extension Extension.
   * @returns Type of the extension.
   * ,@deprecated since 5.0. Use CoreMimetype.getExtensionType instead.
   */
  getExtensionType(extension) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getExtensionType(extension);
  }
  /**
   * Get all the possible extensions of a mimetype. Returns empty array if not found.
   *
   * @param mimetype Mimetype.
   * @returns Extensions.
   * @deprecated since 5.0. Use CoreMimetype.getExtensions instead.
   */
  getExtensions(mimetype) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getExtensions(mimetype);
  }
  /**
   * Get a file icon URL based on its file name.
   *
   * @param filename The name of the file.
   * @returns The path to a file icon.
   * @deprecated since 5.0. Use CoreMimetype.getFileIcon instead.
   */
  getFileIcon(filename) {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSite();
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getFileIcon(filename, site);
  }
  /**
   * Get the folder icon URL.
   *
   * @returns The path to a folder icon.
   * @deprecated since 5.0. Use CoreMimetype.getFileIconForType('folder') instead.
   */
  getFolderIcon() {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSite();
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getFileIconForType('folder', site);
  }
  /**
   * Given a type (audio, video, html, ...), return its file icon path.
   *
   * @param type The type to get the icon.
   * @returns The icon path.
   * @deprecated since 5.0. Use CoreMimetype.getFileIconForType instead.
   */
  getFileIconForType(type) {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSite();
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getFileIconForType(type, site);
  }
  /**
   * Guess the extension of a file from its URL.
   * This is very weak and unreliable.
   *
   * @param fileUrl The file URL.
   * @returns The lowercased extension without the dot, or undefined.
   * @deprecated since 5.0. Use CoreMimetype.guessExtensionFromUrl instead.
   */
  guessExtensionFromUrl(fileUrl) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.guessExtensionFromUrl(fileUrl);
  }
  /**
   * Returns the file extension of a file.
   * When the file does not have an extension, it returns undefined.
   *
   * @param filename The file name.
   * @returns The lowercased extension, or undefined.
   * @deprecated since 5.0. Use CoreMimetype.getFileExtension instead.
   */
  getFileExtension(filename) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getFileExtension(filename);
  }
  getGroupMimeInfo(group, field) {
    if (!field) {
      return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getGroupMimeInfo(group);
    }
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getGroupMimeInfo(group, field);
  }
  /**
   * Get the mimetype of an extension. Returns undefined if not found.
   *
   * @param extension Extension.
   * @returns Mimetype.
   * @deprecated since 5.0. Use CoreMimetype.getMimeType instead.
   */
  getMimeType(extension) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getMimeType(extension);
  }
  /**
   * Get the deprecated mimetype of an extension. Returns undefined if not found or no deprecated mimetype.
   *
   * @param extension Extension.
   * @returns Deprecated mimetype.
   * @deprecated since 5.0. Use CoreMimetype.getDeprecatedMimeType instead.
   */
  getDeprecatedMimeType(extension) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getDeprecatedMimeType(extension);
  }
  /**
   * Obtains descriptions for file types (e.g. 'Microsoft Word document') from the language file.
   * Based on Moodle's get_mimetype_description.
   *
   * @param obj Instance of FileEntry OR object with 'filename' and 'mimetype' OR string with mimetype.
   * @param capitalise If true, capitalises first character of result.
   * @returns Type description.
   * @deprecated since 5.0. Use CoreMimetype.getMimetypeDescription instead.
   */
  getMimetypeDescription(obj, capitalise) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getMimetypeDescription(obj, capitalise);
  }
  /**
   * Get the "type" (string) of a mimetype, something like "image", "video" or "audio".
   *
   * @param mimetype Mimetype.
   * @returns Type of the mimetype.
   * @deprecated since 5.0. Use CoreMimetype.getMimetypeType instead.
   */
  getMimetypeType(mimetype) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getMimetypeType(mimetype);
  }
  /**
   * Get the icon of a mimetype.
   *
   * @param mimetype Mimetype.
   * @returns Type of the mimetype.
   * @deprecated since 5.0. Use CoreMimetype.getMimetypeIcon instead.
   */
  getMimetypeIcon(mimetype) {
    const site = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSite();
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getMimetypeIcon(mimetype, site);
  }
  /**
   * Get the mimetype of a file given its URL. It'll try to guess it using the URL, if that fails then it'll
   * perform a HEAD request to get it. It's done in this order because pluginfile.php can return wrong mimetypes.
   * This function is in here instead of MimetypeUtils to prevent circular dependencies.
   *
   * @param url The URL of the file.
   * @returns Promise resolved with the mimetype.
   * @deprecated since 5.0. Use CoreMimetype.getMimeTypeFromUrl instead.
   */
  getMimeTypeFromUrl(url) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getMimeTypeFromUrl(url);
    })();
  }
  /**
   * Given a group name, return the translated name.
   *
   * @param name Group name.
   * @returns Translated name.
   * @deprecated since 5.0. Use CoreMimetype.getTranslatedGroupName instead.
   */
  getTranslatedGroupName(name) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.getTranslatedGroupName(name);
  }
  /**
   * Check if an extension belongs to at least one of the groups.
   * Similar to Moodle's file_mimetype_in_typegroup, but using the extension instead of mimetype.
   *
   * @param extension Extension.
   * @param groups List of groups to check.
   * @returns Whether the extension belongs to any of the groups.
   * @deprecated since 5.0. Use CoreMimetype.isExtensionInGroup instead.
   */
  isExtensionInGroup(extension, groups) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.isExtensionInGroup(extension, groups);
  }
  /**
   * Check if a mimetype belongs to a file that can be streamed (audio, video).
   *
   * @param mimetype Mimetype.
   * @returns Boolean.
   * @deprecated since 5.0. Use CoreMimetype.isStreamedMimetype instead.
   */
  isStreamedMimetype(mimetype) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.isStreamedMimetype(mimetype);
  }
  /**
   * Remove the extension from a path (if any).
   *
   * @param path Path.
   * @returns Path without extension.
   * @deprecated since 5.0. Use CoreMimetype.removeExtension instead.
   */
  removeExtension(path) {
    return _static_mimetype__WEBPACK_IMPORTED_MODULE_3__.CoreMimetype.removeExtension(path);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreMimetypeUtilsProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreMimetypeUtilsProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
    token: CoreMimetypeUtilsProvider,
    factory: CoreMimetypeUtilsProvider.ɵfac,
    providedIn: 'root'
  })))();
}
/**
 * @deprecated since 5.0. Use CoreMimetype instead.
 */
// eslint-disable-next-line @typescript-eslint/no-deprecated
_staticBlock();
const CoreMimetypeUtils = (0,_singletons__WEBPACK_IMPORTED_MODULE_2__.makeSingleton)(CoreMimetypeUtilsProvider);

/***/ }

}]);
//# sourceMappingURL=src_core_services_utils_mimetype_ts.js.map