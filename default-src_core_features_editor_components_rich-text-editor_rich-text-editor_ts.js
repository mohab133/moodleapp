"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_editor_components_rich-text-editor_rich-text-editor_ts"],{

/***/ 41450
/*!**********************************************************************************!*\
  !*** ./src/core/features/editor/components/rich-text-editor/rich-text-editor.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreEditorRichTextEditorComponent: () => (/* binding */ CoreEditorRichTextEditorComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_editor_services_editor__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/editor/services/editor */ 64502);
/* harmony import */ var _features_editor_services_editor_offline__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/editor/services/editor-offline */ 73312);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _static_directives_registry__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @static/directives-registry */ 52057);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @components/loading/loading */ 64422);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @/core/utils/create-html-element */ 35161);
/* harmony import */ var _static_keyboard__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @static/keyboard */ 8426);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/forms */ 34456);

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
 * Component that displays a rich text editor.
 *
 * Example:
 * <core-rich-text-editor [control]="control" [placeholder]="field.name"></core-rich-text-editor>
 */
class CoreEditorRichTextEditorComponent {
  // Minimum height of the editor.
  // Maximum height of the editor.

  constructor() {
    this.placeholder = ''; // Placeholder to set in textarea.
    this.name = 'core-rich-text-editor'; // Name to set to the textarea.
    this.autoSave = true; // Whether to auto-save the contents in a draft.
    this.contentChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.dynamicComponent = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_7__.CoreDynamicComponent);
    this.injector = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injector);
    this.editorComponentData = {};
    this.setContentId = 0;
    this.height = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(CoreEditorRichTextEditorComponent.MAX_HEIGHT, ...(ngDevMode ? [{
      debugName: "height"
    }] : []));
    this.lastDraft = '';
    this.draftWasRestored = false;
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ElementRef).nativeElement;
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent);
    // Generate a "unique" ID based on timestamp.
    this.pageInstance = `app_${Date.now()}`;
    // Resize the keyboard when opening or closing the keyboard.
    // The window resize event is not fired because the webview is not resized anymore on both Android and iOS.
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.effect)(() => {
      // Signal will be triggered when the keyboard is shown or hidden.
      _static_keyboard__WEBPACK_IMPORTED_MODULE_24__.CoreKeyboard.keyboardShownSignal();
      this.resizeEditor(false);
    });
  }
  /**
   * Clear the text.
   */
  clearText() {
    this.setContent('');
    // Don't emit event so our valueChanges doesn't get notified by this change.
    this.control?.setValue(null, {
      emitEvent: false
    });
    this.contentChanged.emit(null);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.editorComponentClass = yield _features_editor_services_editor__WEBPACK_IMPORTED_MODULE_13__.CoreEditorService.getEditorComponentClass();
      _this.editorComponentData = {
        placeholder: _this.placeholder,
        component: _this.component,
        componentId: _this.componentId,
        contextLevel: _this.contextLevel,
        contextInstanceId: _this.contextInstanceId,
        onChange: _this.onChange.bind(_this)
      };
    })();
  }
  /**
   * Called when the editor content changes.
   *
   * @param content New content.
   */
  onChange(content) {
    // Execute the callback in the Angular zone, so change detection doesn't stop working.
    _singletons__WEBPACK_IMPORTED_MODULE_15__.NgZone.run(() => {
      if (_static_dom__WEBPACK_IMPORTED_MODULE_10__.CoreDom.htmlIsBlank(content)) {
        this.control?.setValue(null, {
          emitEvent: false
        });
        this.contentChanged.emit(null);
      } else {
        const container = document.createElement('template');
        container.innerHTML = content;
        this.restoreExternalContent(container.content);
        content = container.innerHTML;
        this.control?.setValue(content, {
          emitEvent: false
        });
        this.control?.markAsDirty();
        this.contentChanged.emit(content);
      }
    });
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.elementId) {
        // Prepend elementId with 'id_' like in web. Don't use a setter for this because the value shouldn't change.
        _this2.elementId = 'id_' + _this2.elementId;
        _this2.element.setAttribute('id', _this2.elementId);
      }
      _this2.setupIonItem();
      _this2.setContent(_this2.control?.value ?? '');
      if (_this2.shouldAutoSaveDrafts()) {
        _this2.restoreDraft();
        _this2.autoSaveDrafts();
        _this2.deleteDraftOnSubmitOrCancel();
      }
      _this2.resizeListener = _static_dom__WEBPACK_IMPORTED_MODULE_10__.CoreDom.onWindowResize(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _static_wait__WEBPACK_IMPORTED_MODULE_9__.CoreWait.waitForResizeDone();
        yield _this2.resizeEditor(true);
      }), 50);
      _this2.controlSubscription = _this2.control?.valueChanges.subscribe(newValue => {
        _this2.onControlValueChange(newValue);
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.resizeListener?.off();
    this.controlSubscription?.unsubscribe();
    this.resetObserver?.off();
    this.labelObserver?.disconnect();
    clearInterval(this.autoSaveInterval);
  }
  /**
   * Handles changes of the control value.
   *
   * @param newValue New value.
   */
  onControlValueChange(newValue) {
    if (this.draftWasRestored && this.originalContent === newValue) {
      // A draft was restored and the content hasn't changed in the site. Use the draft value instead of this one.
      this.control?.setValue(this.lastDraft, {
        emitEvent: false
      });
      this.contentChanged.emit(this.lastDraft);
      return;
    }
    // Apply the new content.
    this.setContent(newValue ?? '');
    this.originalContent = newValue ?? undefined;
    // Save a draft so the original content is saved.
    this.lastDraft = newValue ?? '';
    _features_editor_services_editor_offline__WEBPACK_IMPORTED_MODULE_14__.CoreEditorOffline.saveDraft(this.contextLevel || "system" /* ContextLevel.SYSTEM */, this.contextInstanceId || 0, this.elementId || '', this.draftExtraParams || {}, this.pageInstance, this.lastDraft, this.originalContent);
  }
  /**
   * Check if should auto save drafts.
   *
   * @returns Whether it should auto save drafts.
   */
  shouldAutoSaveDrafts() {
    return !!_services_sites__WEBPACK_IMPORTED_MODULE_12__.CoreSites.getCurrentSite() && this.autoSave && this.contextLevel !== undefined && this.contextInstanceId !== undefined && this.elementId !== undefined;
  }
  /**
   * Restore a draft if there is any.
   *
   * @returns Promise resolved when done.
   */
  restoreDraft() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let entry;
      try {
        entry = yield _features_editor_services_editor_offline__WEBPACK_IMPORTED_MODULE_14__.CoreEditorOffline.resumeDraft(_this3.contextLevel || "system" /* ContextLevel.SYSTEM */, _this3.contextInstanceId || 0, _this3.elementId || '', _this3.draftExtraParams || {}, _this3.pageInstance, _this3.originalContent);
      } catch {
        // Ignore errors, shouldn't happen.
      }
      if (entry === undefined) {
        // No draft found.
        return;
      }
      let draftText = entry.drafttext ?? '';
      // Revert untouched editor contents to an empty string.
      if (_static_dom__WEBPACK_IMPORTED_MODULE_10__.CoreDom.htmlIsBlank(draftText)) {
        draftText = '';
      }
      if (draftText !== '' && _this3.control && draftText != _this3.control.value) {
        // Restore the draft.
        _this3.setContent(draftText);
        _this3.control.setValue(draftText, {
          emitEvent: false
        });
        _this3.contentChanged.emit(draftText);
        _this3.lastDraft = draftText;
        _this3.draftWasRestored = true;
        _this3.originalContent = entry.originalcontent;
        if (entry.drafttext != entry.originalcontent) {
          // Notify the user.
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_21__.CoreToasts.show({
            message: 'core.editor.textrecovered',
            translateMessage: true
          });
        }
      }
    })();
  }
  /**
   * Automatically save drafts every certain time.
   */
  autoSaveDrafts() {
    var _this4 = this;
    this.autoSaveInterval = window.setInterval(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.control) {
        return;
      }
      const newText = _this4.control.value ?? '';
      if (_this4.lastDraft === newText) {
        // Text hasn't changed, nothing to save.
        return;
      }
      try {
        yield _features_editor_services_editor_offline__WEBPACK_IMPORTED_MODULE_14__.CoreEditorOffline.saveDraft(_this4.contextLevel || "system" /* ContextLevel.SYSTEM */, _this4.contextInstanceId || 0, _this4.elementId || '', _this4.draftExtraParams || {}, _this4.pageInstance, newText, _this4.originalContent);
        // Draft saved, notify the user.
        _this4.lastDraft = newText;
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_21__.CoreToasts.show({
          message: 'core.editor.autosavesucceeded',
          translateMessage: true
        });
      } catch {
        // Error saving draft.
      }
    }), CoreEditorRichTextEditorComponent.DRAFT_AUTOSAVE_FREQUENCY);
  }
  /**
   * Delete the draft when the form is submitted or cancelled.
   */
  deleteDraftOnSubmitOrCancel() {
    var _this5 = this;
    this.resetObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.FORM_ACTION, /*#__PURE__*/function () {
      var _ref3 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
        const form = _this5.element.closest('form');
        if (data.form && form && data.form === form) {
          try {
            yield _features_editor_services_editor_offline__WEBPACK_IMPORTED_MODULE_14__.CoreEditorOffline.deleteDraft(_this5.contextLevel || "system" /* ContextLevel.SYSTEM */, _this5.contextInstanceId || 0, _this5.elementId || '', _this5.draftExtraParams || {});
          } catch {
            // Error deleting draft. Shouldn't happen.
          }
        }
      });
      return function (_x) {
        return _ref3.apply(this, arguments);
      };
    }(), _services_sites__WEBPACK_IMPORTED_MODULE_12__.CoreSites.getCurrentSiteId());
  }
  /**
   * Resizes the editor to fit the available space.
   *
   * @param allowGrow Allows increasing editor size if true, otherwise, only shrinking is allowed.
   */
  resizeEditor(allowGrow) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this6.waitLoadingsDone();
      yield _static_dom__WEBPACK_IMPORTED_MODULE_10__.CoreDom.waitToBeInDOM(_this6.element);
      yield _static_wait__WEBPACK_IMPORTED_MODULE_9__.CoreWait.nextTicks(10);
      const contentHeight = yield _static_dom__WEBPACK_IMPORTED_MODULE_10__.CoreDom.getContentHeight(_this6.content);
      if (contentHeight === 0) {
        // The editor has probably been removed or hidden.
        return;
      }
      // Reset to maximum size if orientation has changed.
      if (allowGrow) {
        _this6.height.set(CoreEditorRichTextEditorComponent.MAX_HEIGHT);
      }
      // Limit size to the available screen space.
      _this6.height.set(Math.min(_this6.height(), contentHeight - 10));
      // Make sure there is enough space to render the editor.
      _this6.height.set(Math.max(_this6.height(), CoreEditorRichTextEditorComponent.MIN_HEIGHT));
      (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.afterNextRender)(() => {
        // Scroll editor into view if it has focus.
        if (_this6.element.contains(document.activeElement)) {
          _this6.element.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
          });
        }
      }, {
        injector: _this6.injector
      });
    })();
  }
  /**
   * Set the content of the editor.
   *
   * @param content Content to set.
   */
  setContent(content) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const id = ++_this7.setContentId;
      const container = (0,_core_utils_create_html_element__WEBPACK_IMPORTED_MODULE_23__.convertTextToHTMLElement)(content);
      // Update tags for a11y.
      _static_dom__WEBPACK_IMPORTED_MODULE_10__.CoreDom.replaceTags(container, ['b', 'i'], ['strong', 'em']);
      try {
        yield _this7.treatExternalContent(container);
      } finally {
        // Set content on once the editor implementation is ready.
        yield _this7.dynamicComponent().ready();
        // Only set the content if the function was not called again while treating external content.
        if (id === _this7.setContentId) {
          _this7.dynamicComponent().callComponentMethod('setContent', container.innerHTML);
        }
      }
    })();
  }
  /**
   * Treat elements that can contain external content.
   * We only search for images because the editor should receive unfiltered text, so the multimedia filter won't be applied.
   * Treating videos and audios in here is complex, so if a user manually adds one he won't be able to play it in the editor.
   *
   * @param container Container with the content to treat.
   */
  treatExternalContent(container) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_services_sites__WEBPACK_IMPORTED_MODULE_12__.CoreSites.isLoggedIn()) {
        // Only treat external content if the user is logged in.
        return;
      }
      const elements = Array.from(container.querySelectorAll('img'));
      const site = _services_sites__WEBPACK_IMPORTED_MODULE_12__.CoreSites.getCurrentSite();
      const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_12__.CoreSites.getCurrentSiteId();
      const canDownloadFiles = !site || site.canDownloadFiles();
      const promises = elements.map(/*#__PURE__*/function () {
        var _ref4 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (el) {
          if (el.getAttribute('data-original-src')) {
            // Already treated.
            return;
          }
          const url = el.src;
          if (!url || !_static_url__WEBPACK_IMPORTED_MODULE_16__.CoreUrl.isDownloadableUrl(url) || !canDownloadFiles && site?.isSitePluginFileUrl(url)) {
            // Nothing to treat.
            return;
          }
          // Check if it's downloaded.
          const finalUrl = yield _services_filepool__WEBPACK_IMPORTED_MODULE_18__.CoreFilepool.getSrcByUrl(siteId, url, _this8.component, _this8.componentId);
          // Check again if it's already treated, this function can be called concurrently more than once.
          if (!el.getAttribute('data-original-src')) {
            el.setAttribute('data-original-src', el.src);
            el.setAttribute('src', finalUrl);
          }
        });
        return function (_x2) {
          return _ref4.apply(this, arguments);
        };
      }());
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.allPromises(promises);
    })();
  }
  /**
   * Reverts changes made by treatExternalContent.
   *
   * @param container Container with the content to restore.
   */
  restoreExternalContent(container) {
    if (!_services_sites__WEBPACK_IMPORTED_MODULE_12__.CoreSites.isLoggedIn()) {
      // Only treat external content if the user is logged in.
      return;
    }
    const elements = Array.from(container.querySelectorAll('img'));
    elements.forEach(el => {
      const originalUrl = el.getAttribute('data-original-src');
      if (originalUrl) {
        el.setAttribute('src', originalUrl);
        el.removeAttribute('data-original-src');
      }
    });
  }
  /**
   * Wait until all <core-loading> children inside the page.
   *
   * @returns Promise resolved when loadings are done.
   */
  waitLoadingsDone() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const page = _this9.element.closest('.ion-page');
      if (!page) {
        return;
      }
      yield _static_directives_registry__WEBPACK_IMPORTED_MODULE_19__.CoreDirectivesRegistry.waitDirectivesReady(page, 'core-loading', _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__.CoreLoadingComponent);
    })();
  }
  /**
   * Setup Ion Item adding classes and managing aria-labelledby.
   */
  setupIonItem() {
    var _this0 = this;
    const ionItem = this.element.closest('ion-item');
    if (!ionItem) {
      return;
    }
    ionItem.classList.add('item-rte');
    const label = ionItem.querySelector('ion-label');
    if (!label) {
      return;
    }
    const updateArialabelledBy = /*#__PURE__*/function () {
      var _ref5 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _this0.dynamicComponent().ready();
        _this0.editorComponentData.ariaLabelledBy = label.getAttribute('id') ?? undefined;
      });
      return function updateArialabelledBy() {
        return _ref5.apply(this, arguments);
      };
    }();
    this.labelObserver = new MutationObserver(updateArialabelledBy);
    this.labelObserver.observe(label, {
      attributes: true,
      attributeFilter: ['id']
    });
    // Usually the label won't have an id, so we need to add one.
    if (!label.getAttribute('id')) {
      label.setAttribute('id', 'rte-' + _static_utils__WEBPACK_IMPORTED_MODULE_17__.CoreUtils.getUniqueId('CoreEditorRichTextEditor'));
    }
    updateArialabelledBy();
  }
  static #_ = (() => _staticBlock = () => (this.MIN_HEIGHT = 200, this.MAX_HEIGHT = 400, this.DRAFT_AUTOSAVE_FREQUENCY = 30000, this.ɵfac = function CoreEditorRichTextEditorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreEditorRichTextEditorComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreEditorRichTextEditorComponent,
    selectors: [["core-rich-text-editor"]],
    viewQuery: function CoreEditorRichTextEditorComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.dynamicComponent, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_7__.CoreDynamicComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    hostVars: 2,
    hostBindings: function CoreEditorRichTextEditorComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("height", ctx.height() + "px");
      }
    },
    inputs: {
      placeholder: "placeholder",
      control: "control",
      name: "name",
      component: "component",
      componentId: "componentId",
      autoSave: [2, "autoSave", "autoSave", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_11__.toBoolean],
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      elementId: "elementId",
      draftExtraParams: "draftExtraParams"
    },
    outputs: {
      contentChanged: "contentChanged"
    },
    decls: 3,
    vars: 4,
    consts: [["dynamicComponent", ""], [3, "component", "data"], ["type", "hidden", 3, "name", "formControl"]],
    template: function CoreEditorRichTextEditorComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-dynamic-component", 1, 0)(2, "input", 2);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("component", ctx.editorComponentClass)("data", ctx.editorComponentData);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("name", ctx.name)("formControl", ctx.control);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_25__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_25__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_25__.FormControlDirective, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_7__.CoreDynamicComponent],
    styles: ["\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: stretch;\n  align-items: stretch;\n  width: 100%;\n  scroll-margin: 5px;\n}\n\n.item[_nghost-%COMP%], .item   [_nghost-%COMP%] {\n  margin-bottom: 12px;\n}\n\n.item-label-stacked[_nghost-%COMP%], .item-label-stacked   [_nghost-%COMP%] {\n  margin-top: 12px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuc3RyaW5nLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5mdW5jdGlvbnMuY29sb3Iuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmZ1bmN0aW9ucy5mb250LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9pb25pYy5taXhpbnMuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9oZWxwZXJzL2lvbmljLmNvbXBvbmVudHMubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvaGVscGVycy9jdXN0b20ubWl4aW5zLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvdGhlbWUvZ2xvYmFscy5jdXN0b20uc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy90aGVtZS9nbG9iYWxzLnZhcmlhYmxlcy5zY3NzIiwid2VicGFjazovLy4vc3JjL2NvcmUvZmVhdHVyZXMvZWRpdG9yL2NvbXBvbmVudHMvcmljaC10ZXh0LWVkaXRvci9yaWNoLXRleHQtZWRpdG9yLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7RUFBQTtBQ0lBOzs7OztFQUFBO0FDREE7Ozs7O0VBQUE7QUNIQTs7Ozs7RUFBQTtBQVlBOzs7Ozs7O0VBQUE7QUFZQTs7Ozs7OztFQUFBO0FBZUE7Ozs7Ozs7RUFBQTtBQWVBOzs7Ozs7OztFQUFBO0FDbERBOzs7OztFQUFBO0FBT0E7Ozs7Ozs7Ozs7RUFBQTtBQWlCQTs7Ozs7Ozs7OztFQUFBO0FDMUJBOzs7OztFQUFBO0FDR0E7Ozs7RUFBQTtBQXVOQTs7RUFBQTtBQzVOQTs7OztFQUFBO0FDQUE7Ozs7RUFBQTtBQWtFQTs7OztFQUFBO0FDaEVBO0VBQ0ksYUFBQTtFQUNBLHNCQUFBO0VBQ0Esd0JBQUE7RUFDQSxvQkFBQTtFQUNBLFdBQUE7RUFDQSxrQkFBQTtBQWdISjs7QUE3R0E7RUFDSSxtQkFBQTtBQWdISjs7QUE3R0E7RUFDSSxnQkFBQTtBQWdISiIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogQXBwIEdsb2JhbCB2YXJpYWJsZXMgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSB0aGUgZGlmZmVyZW50IGZpbGVzIHlvdSBzaG91bGQgaW1wb3J0IHRvIHVzZSBnbG9iYWwgdmFyaWFibGVzLlxuICovXG5cbiRmb250LXBhdGg6IFwiLi4vYXNzZXRzL2ZvbnRzXCI7XG4kYXNzZXRzLXBhdGg6IFwiLi4vYXNzZXRzXCI7XG5cbkBpbXBvcnQgXCIuL2hlbHBlcnMvaGVscGVyc1wiO1xuQGltcG9ydCBcIi4vZ2xvYmFscy5jdXN0b21cIjtcbkBpbXBvcnQgXCIuL2dsb2JhbHMudmFyaWFibGVzXCI7XG4iLCJAdXNlIFwic2FzczpsaXN0XCI7XG5AdXNlIFwic2FzczpzdHJpbmdcIjtcbkB1c2UgXCJzYXNzOm1ldGFcIjtcblxuLyoqXG4gKiBJbXBvcnRlZCBpb25pYyBzdHJpbmcgZnVuY3Rpb25zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy90aGVtZXMvaW9uaWMuZnVuY3Rpb25zLnN0cmluZy5zY3NzXG4gKi9cblxuXG4vLyBTdHJpbmcgVXRpbGl0eSBGdW5jdGlvbnNcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbi8vIFN0cmluZyBSZXBsYWNlIEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gc3RyLXJlcGxhY2UoJHN0cmluZywgJHNlYXJjaCwgJHJlcGxhY2U6IFwiXCIpIHtcbiAgJGluZGV4OiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJHNlYXJjaCk7XG5cbiAgQGlmICRpbmRleCB7XG4gICAgQHJldHVybiBzdHJpbmcuc2xpY2UoJHN0cmluZywgMSwgJGluZGV4IC0gMSkgKyAkcmVwbGFjZSArIHN0ci1yZXBsYWNlKHN0cmluZy5zbGljZSgkc3RyaW5nLCAkaW5kZXggKyBzdHJpbmcubGVuZ3RoKCRzZWFyY2gpKSwgJHNlYXJjaCwgJHJlcGxhY2UpO1xuICB9XG5cbiAgQHJldHVybiAkc3RyaW5nO1xufVxuXG4vLyBTdHJpbmcgU3BsaXQgRnVuY3Rpb25cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblxuQGZ1bmN0aW9uIHN0ci1zcGxpdCgkc3RyaW5nLCAkc2VwYXJhdG9yKSB7XG4gIC8vIGVtcHR5IGFycmF5L2xpc3RcbiAgJHNwbGl0LWFycjogKCk7XG4gIC8vIGZpcnN0IGluZGV4IG9mIHNlcGFyYXRvciBpbiBzdHJpbmdcbiAgJGluZGV4OiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJHNlcGFyYXRvcik7XG4gIC8vIGxvb3AgdGhyb3VnaCBzdHJpbmdcbiAgQHdoaWxlICRpbmRleCAhPSBudWxsIHtcbiAgICAvLyBnZXQgdGhlIHN1YnN0cmluZyBmcm9tIHRoZSBmaXJzdCBjaGFyYWN0ZXIgdG8gdGhlIHNlcGFyYXRvclxuICAgICRpdGVtOiBzdHJpbmcuc2xpY2UoJHN0cmluZywgMSwgJGluZGV4IC0gMSk7XG4gICAgLy8gcHVzaCBpdGVtIHRvIGFycmF5XG4gICAgJHNwbGl0LWFycjogbGlzdC5hcHBlbmQoJHNwbGl0LWFyciwgJGl0ZW0pO1xuICAgIC8vIHJlbW92ZSBpdGVtIGFuZCBzZXBhcmF0b3IgZnJvbSBzdHJpbmdcbiAgICAkc3RyaW5nOiBzdHJpbmcuc2xpY2UoJHN0cmluZywgJGluZGV4ICsgMSk7XG4gICAgLy8gZmluZCBuZXcgaW5kZXggb2Ygc2VwYXJhdG9yXG4gICAgJGluZGV4OiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJHNlcGFyYXRvcik7XG4gIH1cbiAgLy8gYWRkIHRoZSByZW1haW5pbmcgc3RyaW5nIHRvIGxpc3QgKHRoZSBsYXN0IGl0ZW0pXG4gICRzcGxpdC1hcnI6IGxpc3QuYXBwZW5kKCRzcGxpdC1hcnIsICRzdHJpbmcpO1xuXG4gIEByZXR1cm4gJHNwbGl0LWFycjtcbn1cblxuXG4vLyBTdHJpbmcgRXh0cmFjdCBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQGZ1bmN0aW9uIHN0ci1leHRyYWN0KCRzdHJpbmcsICRzdGFydCwgJGVuZCkge1xuICAkc3RhcnQtaW5kZXg6IHN0cmluZy5pbmRleCgkc3RyaW5nLCAkc3RhcnQpO1xuXG4gIEBpZiAkc3RhcnQtaW5kZXgge1xuICAgICRwb3N0OiBzdHJpbmcuc2xpY2UoJHN0cmluZywgJHN0YXJ0LWluZGV4ICsgc3RyaW5nLmxlbmd0aCgkc3RhcnQpKTtcbiAgICAkZW5kLWluZGV4OiBzdHJpbmcuaW5kZXgoJHBvc3QsICRlbmQpO1xuXG4gICAgQGlmICRlbmQtaW5kZXgge1xuICAgICAgQHJldHVybiBzdHJpbmcuc2xpY2UoJHBvc3QsIDEsICRlbmQtaW5kZXggLSAxKTtcbiAgICB9XG4gIH1cblxuICBAcmV0dXJuIG51bGw7XG59XG5cblxuLy8gU3RyaW5nIENvbnRhaW5zIEZ1bmN0aW9uXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5AZnVuY3Rpb24gc3RyLWNvbnRhaW5zKCRzdHJpbmcsICRuZWVkbGUpIHtcbiAgQGlmIChtZXRhLnR5cGUtb2YoJHN0cmluZykgPT0gc3RyaW5nKSB7XG4gICAgQHJldHVybiBzdHJpbmcuaW5kZXgoJHN0cmluZywgJG5lZWRsZSkgIT0gbnVsbDtcbiAgfVxuXG4gIEByZXR1cm4gZmFsc2U7XG59XG5cblxuLy8gVVJMIEVuY29kZSBGdW5jdGlvblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQGZ1bmN0aW9uIHVybC1lbmNvZGUoJHZhbCkge1xuICAkc3BhY2VzOiBzdHItcmVwbGFjZSgkdmFsLCBcIiBcIiwgXCIlMjBcIik7XG4gICRlbmNvZGVkOiBzdHItcmVwbGFjZSgkc3BhY2VzLCBcIiNcIiwgXCIlMjNcIik7XG4gIEByZXR1cm4gJGVuY29kZWQ7XG59XG5cblxuLy8gQWRkIFJvb3QgU2VsZWN0b3Jcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBBZGRzIGEgcm9vdCBzZWxlY3RvciB1c2luZyBob3N0IGJhc2VkIG9uIHRoZSBzZWxlY3RvciBwYXNzZWRcbi8vICRyb290OiBUaGUgc2VsZWN0b3IgdGhhdCBuZWVkcyB0byBiZSB1cGRhdGVkIHRvIGluY2x1ZGUgdGhlICRhZGRIb3N0U2VsZWN0b3IuXG4vLyAtIEV4YW1wbGU6IGlvbi1idXR0b25cbi8vICRhZGRIb3N0U2VsZWN0b3I6IFRoZSBzZWxlY3RvciB0aGF0IGlzIHVzZWQgdG8gYWRkIHRoZSBob3N0IHRvIHRoZSAkcm9vdCBzZWxlY3Rvci5cbi8vIC0gRXhhbXBsZTogW2Rpcj1ydGxdXG4vLyAkdXNlSG9zdENvbnRleHQ6IFdoZXRoZXIgdG8gdXNlIGhvc3QtY29udGV4dCBvciBub3QuIERlZmF1bHRzIHRvIHRydWUuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cbkBmdW5jdGlvbiBhZGQtcm9vdC1zZWxlY3Rvcigkcm9vdCwgJGFkZEhvc3RTZWxlY3RvciwgJHVzZUhvc3RDb250ZXh0OiB0cnVlKSB7XG4gICRzZWxlY3RvcnM6IHN0ci1zcGxpdCgkcm9vdCwgXCIsXCIpO1xuXG4gICRsaXN0OiAoKTtcblxuICBAZWFjaCAkc2VsZWN0b3IgaW4gJHNlbGVjdG9ycyB7XG4gICAgLy8gSWYgdGhlIHNlbGVjdG9yIGNvbnRhaW5zIDpob3N0KCBpdCBtZWFucyBpdCBpcyB0YXJnZXRpbmcgYSBjbGFzcyBvbiB0aGUgaG9zdFxuICAgIC8vIGVsZW1lbnQgc28gd2UgbmVlZCB0byBjaGFuZ2UgaG93IHdlIHRhcmdldCBpdDpcbiAgICAvLyBFeGFtcGxlIHdpdGggYHVzZUhvc3RDb250ZXh0PXRydWVgXG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKTpob3N0KC5maXhlZClcbiAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkXG4gICAgLy8gLS0tXG4gICAgLy8gRXhhbXBsZSB3aXRoIGB1c2VIb3N0Q29udGV4dD1mYWxzZWBcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0KC5maXhlZClcIiwgXCI6ZGlyKHJ0bClcIiwgZmFsc2UpXG4gICAgLy8gLS0+IDpob3N0KC5maXhlZDpkaXIocnRsKSlcbiAgICBAaWYgc3RyLWNvbnRhaW5zKCRzZWxlY3RvciwgXCI6aG9zdChcIikge1xuICAgICAgQGlmICR1c2VIb3N0Q29udGV4dCB7XG4gICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3QoLmZpeGVkKVwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pOmhvc3QoLmZpeGVkKVxuICAgICAgICAkc2hhZG93LWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzZWxlY3RvciwgXCI6aG9zdChcIiwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pOmhvc3QoXCIpO1xuICAgICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsICRzaGFkb3ctZWxlbWVudCwgY29tbWEpO1xuICAgICAgfVxuXG4gICAgICAkbmV3LWVsZW1lbnQ6ICgpO1xuICAgICAgJGVsZW1lbnRzOiBzdHItc3BsaXQoJHNlbGVjdG9yLCBcIiBcIik7XG5cbiAgICAgIEBlYWNoICRlbGVtZW50IGluICRlbGVtZW50cyB7XG4gICAgICAgIEBpZiBzdHItY29udGFpbnMoJGVsZW1lbnQsIFwiOmhvc3QoXCIpIHtcbiAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6ICRlbGVtZW50O1xuXG4gICAgICAgICAgLy8gUmVwbGFjZSB0aGUgOmhvc3QoIGFuZCApIHNvIGFsbCB3ZSBoYXZlIGxlZnQgaXMgdGhlIGNsYXNzXG4gICAgICAgICAgLy8gaW5zaWRlIG9mIGl0OlxuICAgICAgICAgIC8vIDpob3N0KC5maXhlZCkgLT4gLmZpeGVkXG4gICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsIFwiKVwiLCBcIlwiKTtcbiAgICAgICAgICAkc2NvcGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRzY29wZWQtZWxlbWVudCwgXCI6aG9zdChcIiwgXCJcIik7XG5cbiAgICAgICAgICAvLyBBZGQgdGhlIGNsYXNzIGJhY2sgaW5zaWRlIG9mIGhvc3Qgd2l0aCB0aGUgYWRkSG9zdFNlbGVjdG9yOlxuICAgICAgICAgIEBpZiAkdXNlSG9zdENvbnRleHQge1xuICAgICAgICAgICAgLy8gLmZpeGVkIC0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKS5maXhlZFxuICAgICAgICAgICAgJHNjb3BlZC1lbGVtZW50OiBzdHItcmVwbGFjZSgkc2NvcGVkLWVsZW1lbnQsICRzY29wZWQtZWxlbWVudCwgXCI6aG9zdC1jb250ZXh0KCN7JGFkZEhvc3RTZWxlY3Rvcn0pI3skc2NvcGVkLWVsZW1lbnR9XCIpO1xuICAgICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgICAgLy8gLmZpeGVkIC0+IDpob3N0KC5maXhlZDpkaXIocnRsKSlcbiAgICAgICAgICAgICRzY29wZWQtZWxlbWVudDogc3RyLXJlcGxhY2UoJHNjb3BlZC1lbGVtZW50LCAkc2NvcGVkLWVsZW1lbnQsIFwiOmhvc3QoI3skc2NvcGVkLWVsZW1lbnR9I3skYWRkSG9zdFNlbGVjdG9yfSlcIik7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCguZml4ZWQpXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKS5maXhlZFxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290KFwiOmhvc3QoLmZpeGVkKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAgICAgICAvLyAtLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkc2NvcGVkLWVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAgLy8gQWRkIGJhY2sgYW55IHNlbGVjdG9ycyB0aGF0IGZvbGxvd2VkIHRoZSBob3N0XG4gICAgICAgICAgLy8gYWZ0ZXIgdHJhbnNmb3JtaW5nIHRoZSBmaXJzdCBzZWxlY3RvcjpcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdC1zZWxlY3RvcihcIjpob3N0KC5maXhlZCkgOjpzbG90dGVkKGlvbi1pY29uKVwiLCBcIltkaXI9cnRsXVwiKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSk6aG9zdCguZml4ZWQpIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pLmZpeGVkIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0KC5maXhlZCkgOjpzbG90dGVkKGlvbi1pY29uKVwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAgICAgICAvLyAtLT4gOmhvc3QoLmZpeGVkOmRpcihydGwpKSA6OnNsb3R0ZWQoaW9uLWljb24pXG4gICAgICAgICAgJG5ldy1lbGVtZW50OiBsaXN0LmFwcGVuZCgkbmV3LWVsZW1lbnQsICRlbGVtZW50LCBzcGFjZSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgJGxpc3Q6IGxpc3QuYXBwZW5kKCRsaXN0LCAkbmV3LWVsZW1lbnQsIGNvbW1hKTtcbiAgICAvLyBJZiB0aGUgc2VsZWN0b3IgY29udGFpbnMgOmhvc3Qgd2l0aG91dCBhIHBhcmFudGhlc2VzXG4gICAgLy8gaXQgbWVhbnMgaXQgaXMgdGFyZ2V0aW5nIGp1c3QgdGhlIGhvc3RcbiAgICAvLyBlbGVtZW50IHNvIHdlIGNhbiBjaGFuZ2UgaXQgdG8gbG9vayBmb3IgaG9zdC1jb250ZXh0XG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdFwiLCBcIltkaXI9cnRsXVwiKVxuICAgIC8vIC0tPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSlcbiAgICAvLyBAaW5jbHVkZSBhZGQtcm9vdChcIjpob3N0XCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgIC8vIC0tPiA6aG9zdCg6ZGlyKHJ0bCkpXG4gICAgfSBAZWxzZSBpZiBzdHItY29udGFpbnMoJHNlbGVjdG9yLCBcIjpob3N0XCIpIHtcbiAgICAgICRuZXctZWxlbWVudDogKCk7XG4gICAgICAkZWxlbWVudHM6IHN0ci1zcGxpdCgkc2VsZWN0b3IsIFwiIFwiKTtcblxuICAgICAgQGVhY2ggJGVsZW1lbnQgaW4gJGVsZW1lbnRzIHtcbiAgICAgICAgQGlmIHN0ci1jb250YWlucygkZWxlbWVudCwgXCI6aG9zdFwiKSB7XG4gICAgICAgICAgJHVwZGF0ZWQtZWxlbWVudDogJyc7XG5cbiAgICAgICAgICAvLyBSZXBsYWNlIHRoZSA6aG9zdCB3aXRoIHRoZSBhZGRIb3N0U2VsZWN0b3I6XG4gICAgICAgICAgQGlmICR1c2VIb3N0Q29udGV4dCB7XG4gICAgICAgICAgICAvLyA6aG9zdCAtPiA6aG9zdC1jb250ZXh0KFtkaXI9cnRsXSlcbiAgICAgICAgICAgICR1cGRhdGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRlbGVtZW50LCBcIjpob3N0XCIsIFwiOmhvc3QtY29udGV4dCgjeyRhZGRIb3N0U2VsZWN0b3J9KVwiKTtcbiAgICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAgIC8vIDpob3N0IC0+IDpob3N0KDpkaXIocnRsKSlcbiAgICAgICAgICAgICR1cGRhdGVkLWVsZW1lbnQ6IHN0ci1yZXBsYWNlKCRlbGVtZW50LCBcIjpob3N0XCIsIFwiOmhvc3QoI3skYWRkSG9zdFNlbGVjdG9yfSlcIik7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gQWRkIHRoZSBmaW5hbCBzZWxlY3RvciBhZnRlciBhbGwgdHJhbnNmb3JtYXRpb25zOlxuICAgICAgICAgIC8vIEBpbmNsdWRlIGFkZC1yb290LXNlbGVjdG9yKFwiOmhvc3RcIiwgXCJbZGlyPXJ0bF1cIilcbiAgICAgICAgICAvLyAtLT4gOmhvc3QtY29udGV4dChbZGlyPXJ0bF0pXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdFwiLCBcIjpkaXIocnRsKVwiLCBmYWxzZSlcbiAgICAgICAgICAvLyAtLT4gOmhvc3QoOmRpcihydGwpKVxuICAgICAgICAgICRuZXctZWxlbWVudDogbGlzdC5hcHBlbmQoJG5ldy1lbGVtZW50LCAkdXBkYXRlZC1lbGVtZW50LCBzcGFjZSk7XG4gICAgICAgIH0gQGVsc2Uge1xuICAgICAgICAgIC8vIEFkZCBiYWNrIGFueSBzZWxlY3RvcnMgdGhhdCBmb2xsb3dlZCB0aGUgaG9zdFxuICAgICAgICAgIC8vIGFmdGVyIHRyYW5zZm9ybWluZyB0aGUgZmlyc3Qgc2VsZWN0b3I6XG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCI6aG9zdCA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgICAgICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKSA6OnNsb3R0ZWQoaW9uLWljb24pXG4gICAgICAgICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCI6aG9zdCA6OnNsb3R0ZWQoaW9uLWljb24pXCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgICAgICAgIC8vIC0tPiA6aG9zdCg6ZGlyKHJ0bCkpIDo6c2xvdHRlZChpb24taWNvbilcbiAgICAgICAgICAkbmV3LWVsZW1lbnQ6IGxpc3QuYXBwZW5kKCRuZXctZWxlbWVudCwgJGVsZW1lbnQsIHNwYWNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsICRuZXctZWxlbWVudCwgY29tbWEpO1xuICAgIC8vIElmIHRoZSBzZWxlY3RvciBkb2VzIG5vdCBjb250YWluIGhvc3QgYXQgYWxsIGl0IGlzIGVpdGhlciBhIHNoYWRvd1xuICAgIC8vIG9yIG5vcm1hbCBlbGVtZW50IHNvIGxpc3QuYXBwZW5kIGJvdGggdGhlIGFkZEhvc3RTZWxlY3RvciBhbmQgaG9zdC1jb250ZXh0XG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3Qtc2VsZWN0b3IoXCJpb24tY29tcG9uZW50XCIsIFwiW2Rpcj1ydGxdXCIpXG4gICAgLy8gLS0+IDpob3N0LWNvbnRleHQoW2Rpcj1ydGxdKSBpb24tY29tcG9uZW50XG4gICAgLy8gLS0+IFtkaXI9cnRsXSBpb24tY29tcG9uZW50XG4gICAgLy8gQGluY2x1ZGUgYWRkLXJvb3QoXCJpb24tY29tcG9uZW50XCIsIFwiOmRpcihydGwpXCIsIGZhbHNlKVxuICAgIC8vIC0tPiBpb24tY29tcG9uZW50OmRpcihydGwpXG4gICAgfSBAZWxzZSB7XG4gICAgICBAaWYgKCR1c2VIb3N0Q29udGV4dCkge1xuICAgICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsIFwiOmhvc3QtY29udGV4dCgjeyRhZGRIb3N0U2VsZWN0b3J9KSAjeyRzZWxlY3Rvcn1cIiwgY29tbWEpO1xuICAgICAgICAkbGlzdDogbGlzdC5hcHBlbmQoJGxpc3QsIFwiI3skYWRkSG9zdFNlbGVjdG9yfSAjeyRzZWxlY3Rvcn1cIiwgY29tbWEpO1xuICAgICAgfSBAZWxzZSB7XG4gICAgICAgICRsaXN0OiBsaXN0LmFwcGVuZCgkbGlzdCwgXCIjeyRzZWxlY3Rvcn0jeyRhZGRIb3N0U2VsZWN0b3J9XCIsIGNvbW1hKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBAcmV0dXJuICRsaXN0O1xufVxuIiwiQHVzZSBcInNhc3M6Y29sb3JcIjtcbkB1c2UgXCJzYXNzOm1hcFwiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIGNvbG9yIGZ1bmN0aW9ucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLmZ1bmN0aW9ucy5jb2xvci5zY3NzXG4gKi9cblxuLy8gR2V0cyB0aGUgYWN0aXZlIGNvbG9yJ3MgY3NzIHZhcmlhYmxlIGZyb20gYSB2YXJpYXRpb24uIEFscGhhIGlzIG9wdGlvbmFsLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEV4YW1wbGUgdXNhZ2U6XG4vLyBjdXJyZW50LWNvbG9yKGJhc2UpID0+IHZhcigtLWlvbi1jb2xvci1iYXNlKVxuLy8gY3VycmVudC1jb2xvcihjb250cmFzdCwgMC4xKSA9PiByZ2JhKHZhcigtLWlvbi1jb2xvci1jb250cmFzdC1yZ2IpLCAwLjEpXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGN1cnJlbnQtY29sb3IoJHZhcmlhdGlvbiwgJGFscGhhOiBudWxsKSB7XG4gIEBpZiAkYWxwaGEgPT0gbnVsbCB7XG4gICAgQHJldHVybiB2YXIoLS1pb24tY29sb3ItI3skdmFyaWF0aW9ufSk7XG4gIH0gQGVsc2Uge1xuICAgIEByZXR1cm4gcmdiYSh2YXIoLS1pb24tY29sb3ItI3skdmFyaWF0aW9ufS1yZ2IpLCAjeyRhbHBoYX0pO1xuICB9XG59XG5cbi8vIEdldHMgdGhlIHNwZWNpZmljIGNvbG9yJ3MgY3NzIHZhcmlhYmxlIGZyb20gdGhlIG5hbWUgYW5kIHZhcmlhdGlvbi4gQWxwaGEvcmdiIGFyZSBvcHRpb25hbC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBFeGFtcGxlIHVzYWdlOlxuLy8gaW9uLWNvbG9yKHByaW1hcnksIGJhc2UpID0+IHZhcigtLWlvbi1jb2xvci1wcmltYXJ5LCAjMzg4MGZmKVxuLy8gaW9uLWNvbG9yKHNlY29uZGFyeSwgY29udHJhc3QpID0+IHZhcigtLWlvbi1jb2xvci1zZWNvbmRhcnktY29udHJhc3QpXG4vLyBpb24tY29sb3IocHJpbWFyeSwgYmFzZSwgMC41KSA9PiByZ2JhKHZhcigtLWlvbi1jb2xvci1wcmltYXJ5LXJnYiwgNTYsIDEyOCwgMjU1KSwgMC41KVxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBpb24tY29sb3IoJG5hbWUsICR2YXJpYXRpb24sICRhbHBoYTogbnVsbCwgJHJnYjogbnVsbCkge1xuICAkdmFsdWVzOiBtYXAuZ2V0KCRjb2xvcnMsICRuYW1lKTtcbiAgJHZhbHVlOiBtYXAuZ2V0KCR2YWx1ZXMsICR2YXJpYXRpb24pO1xuICAkdmFyaWFibGU6IC0taW9uLWNvbG9yLSN7JG5hbWV9LSN7JHZhcmlhdGlvbn07XG5cbiAgQGlmICgkdmFyaWF0aW9uID09IGJhc2UpIHtcbiAgICAkdmFyaWFibGU6IC0taW9uLWNvbG9yLSN7JG5hbWV9O1xuICB9XG5cbiAgQGlmICgkYWxwaGEpIHtcbiAgICAkdmFsdWU6IGNvbG9yLXRvLXJnYi1saXN0KCR2YWx1ZSk7XG4gICAgQHJldHVybiByZ2JhKHZhcigjeyR2YXJpYWJsZX0tcmdiLCAkdmFsdWUpLCAkYWxwaGEpO1xuICB9XG4gIEBpZiAoJHJnYikge1xuICAgICR2YWx1ZTogY29sb3ItdG8tcmdiLWxpc3QoJHZhbHVlKTtcbiAgICAkdmFyaWFibGU6ICN7JHZhcmlhYmxlfS1yZ2I7XG4gIH1cblxuICBAcmV0dXJuIHZhcigjeyR2YXJpYWJsZX0sICR2YWx1ZSk7XG59XG5cbi8vIE1peGVzIGEgY29sb3Igd2l0aCBibGFjayB0byBjcmVhdGUgaXRzIHNoYWRlLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBmdW5jdGlvbiBnZXQtY29sb3Itc2hhZGUoJGNvbG9yKSB7XG4gIEByZXR1cm4gY29sb3IubWl4KCMwMDAsICRjb2xvciwgMTIlKTtcbn1cblxuLy8gTWl4ZXMgYSBjb2xvciB3aXRoIHdoaXRlIHRvIGNyZWF0ZSBpdHMgdGludC5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXRpbnQoJGNvbG9yKSB7XG4gIEByZXR1cm4gY29sb3IubWl4KCNmZmYsICRjb2xvciwgMTAlKTtcbn1cblxuLy8gQ29udmVydHMgYSBjb2xvciB0byBhIGNvbW1hIHNlcGFyYXRlZCByZ2IuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGNvbG9yLXRvLXJnYi1saXN0KCRjb2xvcikge1xuICAkcjogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwicmVkXCIpO1xuICAkZzogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiZ3JlZW5cIik7XG4gICRiOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJibHVlXCIpO1xuICBAcmV0dXJuICN7JHJ9LCN7JGd9LCN7JGJ9O1xufVxuIiwiLyoqXG4gKiBJbXBvcnRlZCBpb25pYyBjb2xvciBmdW5jdGlvbnMgZm9yIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEV4dHJhY3RlZCBmcm9tXG4gKiBodHRwczovL2dpdGh1Yi5jb20vaW9uaWMtdGVhbS9pb25pYy1mcmFtZXdvcmsvYmxvYi9tYWluL2NvcmUvc3JjL3RoZW1lcy9pb25pYy5mdW5jdGlvbnMuZm9udC5zY3NzXG4gKi9cblxuQHVzZSBcInNhc3M6bWF0aFwiO1xuXG4kYmFzZWxpbmVTaXplOiAxNnB4ICFkZWZhdWx0O1xuJGJhc2VsaW5lVW5pdDogMXJlbSAhZGVmYXVsdDtcblxuLyoqXG4gKiBDb252ZXJ0IGEgZm9udCBzaXplIHRvIGEgZHluYW1pYyBmb250IHNpemUuXG4gKiBGb250cyB0aGF0IHBhcnRpY2lwYXRlIGluIER5bmFtaWMgVHlwZSBzaG91bGQgdXNlXG4gKiBkeW5hbWljIGZvbnQgc2l6ZXMuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0by4gVXNlIHRoaXMgaWYgeW91IHdhbnQgdG9cbiAqIGNvbnZlcnQgdG8gYSB1bml0IG90aGVyIHRoYW4gJGJhc2VsaW5lVW5pdC5cbiAqL1xuQGZ1bmN0aW9uIGR5bmFtaWMtZm9udCgkc2l6ZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgQHJldHVybiAobWF0aC5kaXYoJHNpemUsICRiYXNlbGluZVNpemUpKSAqICR1bml0O1xufVxuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZSBidXQgaW1wb3NlXG4gKiBhIG1heGltdW0gZm9udCBzaXplLlxuICogQHBhcmFtIHNpemUgLSBUaGUgaW5pdGlhbCBmb250IHNpemUgaW5jbHVkaW5nIHRoZSB1bml0IChpLmUuIHB4IG9yIHB0KVxuICogQHBhcmFtIG1heFNjYWxlIC0gVGhlIG1heGltdW0gc2NhbGUgb2YgdGhlIGZvbnQgKGkuZS4gMi41IGZvciBhIG1heGltdW0gMjUwJSBzY2FsZSkuXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0aGUgaW5pdGlhbCBmb250IHNpemUgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQtbWF4KCRzaXplLCAkbWF4U2NhbGUsICR1bml0OiAkYmFzZWxpbmVVbml0KSB7XG4gICRiYXNlU2NhbGU6IGR5bmFtaWMtZm9udCgkc2l6ZSwgJHVuaXQpO1xuICAkbWF4U2NhbGU6ICRzaXplICogJG1heFNjYWxlO1xuXG4gIEByZXR1cm4gbWluKCRiYXNlU2NhbGUsICRtYXhTY2FsZSk7XG59XG5cbi8qKlxuICogQ29udmVydCBhIGZvbnQgc2l6ZSB0byBhIGR5bmFtaWMgZm9udCBzaXplIGJ1dCBpbXBvc2VcbiAqIGEgbWluaW11bSBmb250IHNpemUuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gbWluU2NhbGUgLSBUaGUgbWluaW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAwLjggZm9yIGEgbWluaW11bSA4MCUgc2NhbGUpLlxuICogQHBhcmFtIHVuaXQgKG9wdGlvbmFsKSAtIFRoZSB1bml0IHRvIGNvbnZlcnQgdGhlIGluaXRpYWwgZm9udCBzaXplIHRvLiBVc2UgdGhpcyBpZiB5b3Ugd2FudCB0b1xuICogY29udmVydCB0byBhIHVuaXQgb3RoZXIgdGhhbiAkYmFzZWxpbmVVbml0LlxuICovXG5AZnVuY3Rpb24gZHluYW1pYy1mb250LW1pbigkbWluU2NhbGUsICRzaXplLCAkdW5pdDogJGJhc2VsaW5lVW5pdCkge1xuICAkYmFzZVNjYWxlOiBkeW5hbWljLWZvbnQoJHNpemUsICR1bml0KTtcbiAgJG1pblNjYWxlOiAkc2l6ZSAqICRtaW5TY2FsZTtcblxuICBAcmV0dXJuIG1heCgkbWluU2NhbGUsICRiYXNlU2NhbGUpO1xufVxuXG4vKipcbiAqIENvbnZlcnQgYSBmb250IHNpemUgdG8gYSBkeW5hbWljIGZvbnQgc2l6ZSBidXQgaW1wb3NlXG4gKiBtYXhpbXVtIGFuZCBtaW5pbXVtIGZvbnQgc2l6ZXMuXG4gKiBAcGFyYW0gc2l6ZSAtIFRoZSBpbml0aWFsIGZvbnQgc2l6ZSBpbmNsdWRpbmcgdGhlIHVuaXQgKGkuZS4gcHggb3IgcHQpXG4gKiBAcGFyYW0gbWluU2NhbGUgLSBUaGUgbWluaW11bSBzY2FsZSBvZiB0aGUgZm9udCAoaS5lLiAwLjggZm9yIGEgbWluaW11bSA4MCUgc2NhbGUpLlxuICogQHBhcmFtIG1heFNjYWxlIC0gVGhlIG1heGltdW0gc2NhbGUgb2YgdGhlIGZvbnQgKGkuZS4gMi41IGZvciBhIG1heGltdW0gMjUwJSBzY2FsZSkuXG4gKiBAcGFyYW0gdW5pdCAob3B0aW9uYWwpIC0gVGhlIHVuaXQgdG8gY29udmVydCB0aGUgaW5pdGlhbCBmb250IHNpemUgdG8uIFVzZSB0aGlzIGlmIHlvdSB3YW50IHRvXG4gKiBjb252ZXJ0IHRvIGEgdW5pdCBvdGhlciB0aGFuICRiYXNlbGluZVVuaXQuXG4gKi9cbkBmdW5jdGlvbiBkeW5hbWljLWZvbnQtY2xhbXAoJG1pblNjYWxlLCAkYmFzZVNpemUsICRtYXhTY2FsZSwgJHVuaXQ6ICRiYXNlbGluZVVuaXQpIHtcbiAgJGJhc2VTY2FsZTogZHluYW1pYy1mb250KCRiYXNlU2l6ZSwgJHVuaXQpO1xuICAkbWF4U2NhbGU6ICRiYXNlU2l6ZSAqICRtYXhTY2FsZTtcbiAgJG1pblNjYWxlOiAkYmFzZVNpemUgKiAkbWluU2NhbGU7XG5cbiAgQHJldHVybiBjbGFtcCgkbWluU2NhbGUsICRiYXNlU2NhbGUsICRtYXhTY2FsZSk7XG59XG4iLCJAdXNlIFwic2FzczpsaXN0XCI7XG5AdXNlIFwic2FzczptYXBcIjtcbkB1c2UgXCJzYXNzOnN0cmluZ1wiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIG1peGlucyBmb3IgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogRXh0cmFjdGVkIGZyb21cbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9pb25pYy10ZWFtL2lvbmljLWZyYW1ld29yay9ibG9iL21haW4vY29yZS9zcmMvdGhlbWVzL2lvbmljLm1peGlucy5zY3NzXG4gKi9cblxuLyoqXG4gKiBBIGhldXJpc3RpYyB0aGF0IGFwcGxpZXMgQ1NTIHRvIHRhYmxldFxuICogdmlld3BvcnRzLlxuICpcbiAqIFVzYWdlOlxuICogQGluY2x1ZGUgdGFibGV0LXZpZXdwb3J0KCkge1xuICogICA6aG9zdCB7XG4gKiAgICAgYmFja2dyb3VuZC1jb2xvcjogZ3JlZW47XG4gKiAgIH1cbiAqIH1cbiAqL1xuIEBtaXhpbiB0YWJsZXQtdmlld3BvcnQoKSB7XG4gIEBtZWRpYSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OHB4KSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLyoqXG4gKiBBIGhldXJpc3RpYyB0aGF0IGFwcGxpZXMgQ1NTIHRvIG1vYmlsZVxuICogdmlld3BvcnRzIChpLmUuIHBob25lcywgbm90IHRhYmxldHMpLlxuICpcbiAqIFVzYWdlOlxuICogQGluY2x1ZGUgbW9iaWxlLXZpZXdwb3J0KCkge1xuICogICA6aG9zdCB7XG4gKiAgICAgYmFja2dyb3VuZC1jb2xvcjogYmx1ZTtcbiAqICAgfVxuICogfVxuICovXG5AbWl4aW4gbW9iaWxlLXZpZXdwb3J0KCkge1xuICBAbWVkaWEgc2NyZWVuIGFuZCAobWF4LXdpZHRoOiA3NjdweCkge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbkBtaXhpbiBpbnB1dC1jb3ZlcigpIHtcbiAgQGluY2x1ZGUgcG9zaXRpb24oMCwgbnVsbCwgbnVsbCwgMCk7XG4gIEBpbmNsdWRlIG1hcmdpbigwKTtcblxuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcblxuICBib3JkZXI6IDA7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjdXJzb3I6IHBvaW50ZXI7XG5cbiAgYXBwZWFyYW5jZTogbm9uZTtcbiAgb3V0bGluZTogbm9uZTtcblxuICAmOjotbW96LWZvY3VzLWlubmVyIHtcbiAgICBib3JkZXI6IDA7XG4gIH1cbn1cblxuQG1peGluIHZpc3VhbGx5LWhpZGRlbigpIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuXG4gIHRvcDogMDtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIGJvdHRvbTogMDtcblxuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuXG4gIG1hcmdpbjogMDtcbiAgcGFkZGluZzogMDtcblxuICBib3JkZXI6IDA7XG4gIG91dGxpbmU6IDA7XG4gIGNsaXA6IHJlY3QoMCAwIDAgMCk7XG5cbiAgb3BhY2l0eTogMDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcblxuICAtd2Via2l0LWFwcGVhcmFuY2U6IG5vbmU7XG4gIC1tb3otYXBwZWFyYW5jZTogbm9uZTtcbn1cblxuQG1peGluIHRleHQtaW5oZXJpdCgpIHtcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gIGZvbnQtc2l6ZTogaW5oZXJpdDtcbiAgZm9udC1zdHlsZTogaW5oZXJpdDtcbiAgZm9udC13ZWlnaHQ6IGluaGVyaXQ7XG4gIGxldHRlci1zcGFjaW5nOiBpbmhlcml0O1xuICB0ZXh0LWRlY29yYXRpb246IGluaGVyaXQ7XG4gIHRleHQtaW5kZW50OiBpbmhlcml0O1xuICB0ZXh0LW92ZXJmbG93OiBpbmhlcml0O1xuICB0ZXh0LXRyYW5zZm9ybTogaW5oZXJpdDtcbiAgdGV4dC1hbGlnbjogaW5oZXJpdDtcbiAgd2hpdGUtc3BhY2U6IGluaGVyaXQ7XG4gIGNvbG9yOiBpbmhlcml0O1xufVxuXG5AbWl4aW4gYnV0dG9uLXN0YXRlKCkge1xuICBAaW5jbHVkZSBwb3NpdGlvbigwLCAwLCAwLCAwKTtcblxuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5cbiAgY29udGVudDogXCJcIjtcblxuICBvcGFjaXR5OiAwO1xufVxuXG4vLyBGb250IHNtb290aGluZ1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIGZvbnQtc21vb3RoaW5nKCkge1xuICAtbW96LW9zeC1mb250LXNtb290aGluZzogZ3JheXNjYWxlO1xuICAtd2Via2l0LWZvbnQtc21vb3RoaW5nOiBhbnRpYWxpYXNlZDtcbn1cblxuLy8gR2V0IHRoZSBrZXkgZnJvbSBhIG1hcCBiYXNlZCBvbiB0aGUgaW5kZXhcbkBmdW5jdGlvbiBpbmRleC10by1rZXkoJG1hcCwgJGluZGV4KSB7XG4gICRrZXlzOiBtYXAua2V5cygkbWFwKTtcblxuICBAcmV0dXJuIGxpc3QubnRoKCRrZXlzLCAkaW5kZXgpO1xufVxuXG5cbi8vIEJyZWFrcG9pbnQgTWl4aW5zXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gQnJlYWtwb2ludCB2aWV3cG9ydCBzaXplcyBhbmQgbWVkaWEgcXVlcmllcy5cbi8vXG4vLyBCcmVha3BvaW50cyBhcmUgZGVmaW5lZCBhcyBhIG1hcCBvZiAobmFtZTogbWluaW11bSB3aWR0aCksIG9yZGVyIGZyb20gc21hbGwgdG8gbGFyZ2U6XG4vL1xuLy8gICAgKHhzOiAwLCBzbTogNTc2cHgsIG1kOiA3NjhweCwgbGc6IDk5MnB4LCB4bDogMTIwMHB4KVxuLy9cbi8vIFRoZSBtYXAgZGVmaW5lZCBpbiB0aGUgYCRzY3JlZW4tYnJlYWtwb2ludHNgIGdsb2JhbCB2YXJpYWJsZSBpcyB1c2VkIGFzIHRoZSBgJGJyZWFrcG9pbnRzYCBhcmd1bWVudCBieSBkZWZhdWx0LlxuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gTWluaW11bSBicmVha3BvaW50IHdpZHRoLiBOdWxsIGZvciB0aGUgc21hbGxlc3QgKGZpcnN0KSBicmVha3BvaW50LlxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtbWluKHNtLCAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpKVxuLy8gICAgNTc2cHhcbkBmdW5jdGlvbiBicmVha3BvaW50LW1pbigkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtaW46IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkbmFtZSk7XG5cbiAgQHJldHVybiBpZigkbmFtZSAhPSBpbmRleC10by1rZXkoJGJyZWFrcG9pbnRzLCAxKSwgJG1pbiwgbnVsbCk7XG59XG5cbi8vIFJldHVybnMgYSBibGFuayBzdHJpbmcgaWYgc21hbGxlc3QgYnJlYWtwb2ludCwgb3RoZXJ3aXNlIHJldHVybnMgdGhlIG5hbWUgd2l0aCBhIGRhc2ggaW5mcm9udC5cbi8vIFVzZWZ1bCBmb3IgbWFraW5nIHJlc3BvbnNpdmUgdXRpbGl0aWVzLlxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtaW5maXgoeHMsICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICBcIlwiICAoUmV0dXJucyBhIGJsYW5rIHN0cmluZylcbi8vICAgID4+IGJyZWFrcG9pbnQtaW5maXgoc20sICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICBcIi1zbVwiXG5AZnVuY3Rpb24gYnJlYWtwb2ludC1pbmZpeCgkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gIEByZXR1cm4gaWYoYnJlYWtwb2ludC1taW4oJG5hbWUsICRicmVha3BvaW50cykgPT0gbnVsbCwgXCJcIiwgXCItI3skbmFtZX1cIik7XG59XG5cbi8vIE1lZGlhIG9mIGF0IGxlYXN0IHRoZSBtaW5pbXVtIGJyZWFrcG9pbnQgd2lkdGguIE5vIHF1ZXJ5IGZvciB0aGUgc21hbGxlc3QgYnJlYWtwb2ludC5cbi8vIE1ha2VzIHRoZSBAY29udGVudCBhcHBseSB0byB0aGUgZ2l2ZW4gYnJlYWtwb2ludCBhbmQgd2lkZXIuXG5AbWl4aW4gbWVkaWEtYnJlYWtwb2ludC11cCgkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtaW46IGJyZWFrcG9pbnQtbWluKCRuYW1lLCAkYnJlYWtwb2ludHMpO1xuICBAaWYgJG1pbiB7XG4gICAgQG1lZGlhIChtaW4td2lkdGg6ICRtaW4pIHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLy8gTmFtZSBvZiB0aGUgbmV4dCBicmVha3BvaW50LCBvciBudWxsIGZvciB0aGUgbGFzdCBicmVha3BvaW50LlxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtbmV4dChzbSlcbi8vICAgIG1kXG4vLyAgICA+PiBicmVha3BvaW50LW5leHQoc20sICh4czogMCwgc206IDU3NnB4LCBtZDogNzY4cHgsIGxnOiA5OTJweCwgeGw6IDEyMDBweCkpXG4vLyAgICBtZFxuLy8gICAgPj4gYnJlYWtwb2ludC1uZXh0KHNtLCAkYnJlYWtwb2ludC1uYW1lczogKHhzIHNtIG1kIGxnIHhsKSlcbi8vICAgIG1kXG5AZnVuY3Rpb24gYnJlYWtwb2ludC1uZXh0KCRuYW1lLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMsICRicmVha3BvaW50LW5hbWVzOiBtYXAua2V5cygkYnJlYWtwb2ludHMpKSB7XG4gICRuOiBpbmRleCgkYnJlYWtwb2ludC1uYW1lcywgJG5hbWUpO1xuICBAcmV0dXJuIGlmKCRuIDwgbGlzdC5sZW5ndGgoJGJyZWFrcG9pbnQtbmFtZXMpLCBsaXN0Lm50aCgkYnJlYWtwb2ludC1uYW1lcywgJG4gKyAxKSwgbnVsbCk7XG59XG5cbi8vIE1heGltdW0gYnJlYWtwb2ludCB3aWR0aC4gTnVsbCBmb3IgdGhlIHNtYWxsZXN0IChmaXJzdCkgYnJlYWtwb2ludC5cbi8vIFRoZSBtYXhpbXVtIHZhbHVlIGlzIHJlZHVjZWQgYnkgMC4wMnB4IHRvIHdvcmsgYXJvdW5kIHRoZSBsaW1pdGF0aW9ucyBvZlxuLy8gYG1pbi1gIGFuZCBgbWF4LWAgcHJlZml4ZXMgYW5kIHZpZXdwb3J0cyB3aXRoIGZyYWN0aW9uYWwgd2lkdGhzLlxuLy9cbi8vIFNlZSBodHRwczovL3d3dy53My5vcmcvVFIvbWVkaWFxdWVyaWVzLTQvI21xLW1pbi1tYXhcbi8vIFVzZXMgMC4wMnB4IHJhdGhlciB0aGFuIDAuMDFweCB0byB3b3JrIGFyb3VuZCBhIGN1cnJlbnQgcm91bmRpbmcgYnVnIGluIFNhZmFyaS5cdC8vIFVzZXMgMC4wMnB4IHJhdGhlciB0aGFuIDAuMDFweCB0byB3b3JrIGFyb3VuZCBhIGN1cnJlbnQgcm91bmRpbmcgYnVnIGluIFNhZmFyaS5cbi8vIFNlZSBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MTc4MjYxXHQvLyBTZWUgaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTE3ODI2MVxuLy9cbi8vICAgID4+IGJyZWFrcG9pbnQtbWF4KG1kLCAoeHM6IDAsIHNtOiA1NzZweCwgbWQ6IDc2OHB4LCBsZzogOTkycHgsIHhsOiAxMjAwcHgpKVxuLy8gICAgNzY3Ljk4cHhcbkBmdW5jdGlvbiBicmVha3BvaW50LW1heCgkbmFtZSwgJGJyZWFrcG9pbnRzOiAkc2NyZWVuLWJyZWFrcG9pbnRzKSB7XG4gICRtYXg6IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkbmFtZSk7XG4gIEByZXR1cm4gaWYoJG1heCBhbmQgJG1heCA+IDAsICRtYXggLSAuMDIsIG51bGwpO1xufVxuXG4vLyBNZWRpYSBvZiBhdCBtb3N0IHRoZSBtYXhpbXVtIGJyZWFrcG9pbnQgd2lkdGguIE5vIHF1ZXJ5IGZvciB0aGUgbGFyZ2VzdCBicmVha3BvaW50LlxuLy8gTWFrZXMgdGhlIEBjb250ZW50IGFwcGx5IHRvIHRoZSBnaXZlbiBicmVha3BvaW50IGFuZCBuYXJyb3dlci5cbkBtaXhpbiBtZWRpYS1icmVha3BvaW50LWRvd24oJG5hbWUsICRicmVha3BvaW50czogJHNjcmVlbi1icmVha3BvaW50cykge1xuICAkbWF4OiBicmVha3BvaW50LW1heCgkbmFtZSwgJGJyZWFrcG9pbnRzKTtcbiAgQGlmICRtYXgge1xuICAgIEBtZWRpYSAobWF4LXdpZHRoOiAkbWF4KSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cblxuLy8gVGV4dCBEaXJlY3Rpb24gLSBsdHIgLyBydGxcbi8vXG4vLyBDU1MgZGVmYXVsdHMgdG8gdXNlIHRoZSBsdHIgY3NzLCBhbmQgYWRkcyBbZGlyPXJ0bF0gc2VsZWN0b3JzXG4vLyB0byBvdmVycmlkZSBsdHIgZGVmYXVsdHMuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBtaXhpbiBtdWx0aS1kaXIoKSB7XG4gIEBjb250ZW50O1xuXG4gIC8vICRyb290OiAjeyZ9O1xuICAvLyBAYXQtcm9vdCBbZGlyXSB7XG4gIC8vICAgI3skcm9vdH0ge1xuICAvLyAgICAgQGNvbnRlbnQ7XG4gIC8vICAgfVxuICAvLyB9XG59XG5cbkBtaXhpbiBydGwoKSB7XG4gICRyb290OiAjeyZ9O1xuXG4gICRyb290U3BsaXQ6IHN0ci1zcGxpdCgkcm9vdCwgXCIsXCIpO1xuICAkc2VsZWN0b3JzOiAje2FkZC1yb290LXNlbGVjdG9yKCRyb290LCBcIltkaXI9cnRsXVwiKX07XG4gICRzZWxlY3RvcnNTcGxpdDogc3RyLXNwbGl0KCRzZWxlY3RvcnMsIFwiLFwiKTtcblxuICAkaG9zdENvbnRleHRTZWxlY3RvcnM6ICgpO1xuICAkcmVzdFNlbGVjdG9yczogKCk7XG4gICRkaXJTZWxlY3RvcnM6ICgpO1xuXG4gIC8vIFNlbGVjdG9ycyBtdXN0IGJlIHNwbGl0IGludG8gaW5kaXZpZHVhbCBzZWxlY3RvcnMgaW4gY2FzZSB0aGUgYnJvd3NlclxuICAvLyBkb2Vzbid0IHN1cHBvcnQgYSBzcGVjaWZpYyBzZWxlY3Rvci5cbiAgLy8gRm9yIGV4YW1wbGUsIEZpcmVmb3ggYW5kIFNhZmFyaSBkb2Vzbid0IHN1cHBvcnQgYDpob3N0LWNvbnRleHQoKWAuXG4gIC8vIElmIGFuIGludmFsaWQgc2VsZWN0b3IgaXMgdXNlZCwgdGhlbiB0aGUgZW50aXJlIGdyb3VwIG9mIHNlbGVjdG9yc1xuICAvLyB3aWxsIGJlIGlnbm9yZWQuXG4gIC8vIEBsaW5rIGh0dHBzOi8vd3d3LnczLm9yZy9UUi9zZWxlY3RvcnMtMy8jZ3JvdXBpbmdcbiAgQGVhY2ggJHNlbGVjdG9yIGluICRzZWxlY3RvcnNTcGxpdCB7XG4gICAgLy8gR3JvdXAgdGhlIHNlbGVjdG9ycyBiYWNrIGludG8gYSBzaW5nbGUgc2VsZWN0b3IgdG8gb3B0aW1pemUgdGhlIG91dHB1dC5cbiAgICBAaWYgc3RyaW5nLmluZGV4KCRzZWxlY3RvciwgXCI6aG9zdC1jb250ZXh0XCIpIHtcbiAgICAgICRob3N0Q29udGV4dFNlbGVjdG9yczogbGlzdC5hcHBlbmQoJGhvc3RDb250ZXh0U2VsZWN0b3JzLCAkc2VsZWN0b3IsIGNvbW1hKTtcbiAgICB9IEBlbHNlIHtcbiAgICAgIC8vIEdyb3VwIHRoZSBzZWxlY3RvcnMgYmFjayBpbnRvIGEgc2luZ2xlIHNlbGVjdG9yIHRvIG9wdGltaXplIHRoZSBvdXRwdXQuXG4gICAgICAkcmVzdFNlbGVjdG9yczogbGlzdC5hcHBlbmQoJHJlc3RTZWxlY3RvcnMsICRzZWxlY3RvciwgY29tbWEpO1xuICAgIH1cbiAgfVxuXG4gIC8vIFN1cHBvcnRlZCBieSBDaHJvbWUuXG4gIEBpZiBsaXN0Lmxlbmd0aCgkaG9zdENvbnRleHRTZWxlY3RvcnMpID4gMCB7XG4gICAgQGF0LXJvb3QgI3skaG9zdENvbnRleHRTZWxlY3RvcnN9IHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxuXG4gIC8vIFN1cHBvcnRlZCBieSBhbGwgYnJvd3NlcnMuXG4gIEBpZiBsaXN0Lmxlbmd0aCgkcmVzdFNlbGVjdG9ycykgPiAwIHtcbiAgICBAYXQtcm9vdCAjeyRyZXN0U2VsZWN0b3JzfSB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cblxuICAvLyBJZiBicm93c2VyIGNhbiBzdXBwb3J0IGA6ZGlyKClgLCB0aGVuIGFkZCB0aGUgYDpkaXIoKWAgc2VsZWN0b3JzLlxuICBAc3VwcG9ydHMgc2VsZWN0b3IoOmRpcihydGwpKSB7XG4gICAgLy8gQWRkaW5nIDpkaXIoKSBpbiBjYXNlIHRoZSBicm93c2VyIGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYCBhbmQgZG9lcyBzdXBwb3J0IGA6ZGlyKClgLlxuICAgIC8vIGA6aG9zdC1jb250ZXh0KClgIGlzIGFkZGVkOlxuICAgIC8vIC0gdGhyb3VnaCB0aGUgYGFkZC1yb290LXNlbGVjdG9yKClgIGZ1bmN0aW9uLlxuICAgIC8vIC0gZmlyc3Qgc28gdGhhdCBpdCB0YWtlcyBwcmVjZWRlbmNlIG92ZXIgYDpkaXIoKWAuXG4gICAgLy8gRm9yIGV4YW1wbGUsXG4gICAgLy8gLSBGaXJlZm94IGRvZXNuJ3Qgc3VwcG9ydCBgOmhvc3QtY29udGV4dCgpYCwgYnV0IGRvZXMgc3VwcG9ydCBgOmRpcigpYC5cbiAgICAvLyAtIFNhZmFyaSBkb2Vzbid0IHN1cHBvcnQgYDpob3N0LWNvbnRleHQoKWAsIGJ1dCBTYWZhcmkgMTYuNCsgc3VwcG9ydHMgYDpkaXIoKWBcbiAgICAvLyBAbGluayBodHRwczovL3dlYmtpdC5vcmcvYmxvZy8xMzk2Ni93ZWJraXQtZmVhdHVyZXMtaW4tc2FmYXJpLTE2LTQvXG4gICAgLy8gLS0gSG93ZXZlciwgdGhlcmUgaXMgYSBXZWJraXQgYnVnIG9uIHYxNiB0aGF0IHByZXZlbnRzIGA6ZGlyKClgIGZyb20gd29ya2luZyB3aGVuXG4gICAgLy8gLS0gdGhlIGFwcCBkaXJlY3Rpb24gaXMgY2hhbmdlZCBkeW5hbWljYWxseS4gdjE3KyB3b3JrcyBmaW5lLlxuICAgIC8vIC0tIEBsaW5rIGh0dHBzOi8vYnVncy53ZWJraXQub3JnL3Nob3dfYnVnLmNnaT9pZD0yNTcxMzNcblxuICAgIC8vIFN1cHBvcnRlZCBieSBGaXJlZm94LlxuICAgIEBhdC1yb290ICN7YWRkLXJvb3Qtc2VsZWN0b3IoJHJvb3QsIFwiOmRpcihydGwpXCIsIGZhbHNlKX0ge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBsdHIoKSB7XG4gIEBjb250ZW50O1xufVxuXG5cbi8vIFNWRyBCYWNrZ3JvdW5kIEltYWdlIE1peGluXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN2Z1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIHN2Zy1iYWNrZ3JvdW5kLWltYWdlKCRzdmcsICRmbGlwLXJ0bDogZmFsc2UpIHtcbiAgJHVybDogdXJsLWVuY29kZSgkc3ZnKTtcbiAgJHZpZXdCb3g6IHN0ci1zcGxpdChzdHItZXh0cmFjdCgkc3ZnLCBcInZpZXdCb3g9J1wiLCBcIidcIiksIFwiIFwiKTtcblxuICBAaWYgJGZsaXAtcnRsICE9IHRydWUgb3IgJHZpZXdCb3ggPT0gbnVsbCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsI3skdXJsfVwiKTtcbiAgICB9XG4gIH0gQGVsc2Uge1xuICAgICR0cmFuc2Zvcm06IFwidHJhbnNmb3JtPSd0cmFuc2xhdGUoI3tsaXN0Lm50aCgkdmlld0JveCwgMyl9LCAwKSBzY2FsZSgtMSwgMSknXCI7XG4gICAgJGZsaXBwZWQtdXJsOiAkc3ZnO1xuICAgICRmbGlwcGVkLXVybDogc3RyLXJlcGxhY2UoJGZsaXBwZWQtdXJsLCBcIjxwYXRoXCIsIFwiPHBhdGggI3skdHJhbnNmb3JtfVwiKTtcbiAgICAkZmxpcHBlZC11cmw6IHN0ci1yZXBsYWNlKCRmbGlwcGVkLXVybCwgXCI8bGluZVwiLCBcIjxsaW5lICN7JHRyYW5zZm9ybX1cIik7XG4gICAgJGZsaXBwZWQtdXJsOiBzdHItcmVwbGFjZSgkZmxpcHBlZC11cmwsIFwiPHBvbHlnb25cIiwgXCI8cG9seWdvbiAjeyR0cmFuc2Zvcm19XCIpO1xuICAgICRmbGlwcGVkLXVybDogdXJsLWVuY29kZSgkZmxpcHBlZC11cmwpO1xuXG4gICAgQGluY2x1ZGUgbHRyICgpIHtcbiAgICAgIGJhY2tncm91bmQtaW1hZ2U6IHVybChcImRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCN7JHVybH1cIik7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGJhY2tncm91bmQtaW1hZ2U6IHVybChcImRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCN7JGZsaXBwZWQtdXJsfVwiKTtcbiAgICB9XG4gIH1cbn1cblxuLy8gQWRkIHByb3BlcnR5IGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcHJvcGVydHktaG9yaXpvbnRhbCgkcHJvcCwgJHN0YXJ0LCAkZW5kOiAkc3RhcnQpIHtcbiAgQGlmICRzdGFydCA9PSAwIGFuZCAkZW5kID09IDAge1xuICAgICN7JHByb3B9LWxlZnQ6ICRzdGFydDtcbiAgICAjeyRwcm9wfS1yaWdodDogJGVuZDtcblxuICB9IEBlbHNlIHtcbiAgICAtd2Via2l0LSN7JHByb3B9LXN0YXJ0OiAkc3RhcnQ7XG4gICAgI3skcHJvcH0taW5saW5lLXN0YXJ0OiAkc3RhcnQ7XG4gICAgLXdlYmtpdC0jeyRwcm9wfS1lbmQ6ICRlbmQ7XG4gICAgI3skcHJvcH0taW5saW5lLWVuZDogJGVuZDtcbiAgfVxufVxuXG4vLyBBZGQgcHJvcGVydHkgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHByb3Bcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIEBwYXJhbSB7Ym9vbGVhbn0gJGNvbnRlbnQgaW5jbHVkZSBjb250ZW50IG9yIHVzZSBkZWZhdWx0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcHJvcGVydHkoJHByb3AsICR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICAjeyRwcm9wfS10b3A6ICR0b3A7XG4gICN7JHByb3B9LWJvdHRvbTogJGJvdHRvbTtcbiAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbCgkcHJvcCwgJHN0YXJ0LCAkZW5kKTtcbn1cblxuLy8gQWRkIHBhZGRpbmcgaG9yaXpvbnRhbFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRzdGFydFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwYWRkaW5nLWhvcml6b250YWwoJHN0YXJ0LCAkZW5kOiAkc3RhcnQpIHtcbiAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbChwYWRkaW5nLCAkc3RhcnQsICRlbmQpO1xufVxuXG4vLyBBZGQgcGFkZGluZyBmb3IgYWxsIGRpcmVjdGlvbnNcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wXG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b21cbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwYWRkaW5nKCR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eShwYWRkaW5nLCAkdG9wLCAkZW5kLCAkYm90dG9tLCAkc3RhcnQpO1xufVxuXG4vLyBBZGQgbWFyZ2luIGhvcml6b250YWxcbi8vIEBwYXJhbSB7c3RyaW5nfSAkc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkZW5kXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gbWFyZ2luLWhvcml6b250YWwoJHN0YXJ0LCAkZW5kOiAkc3RhcnQpIHtcbiAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbChtYXJnaW4sICRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBtYXJnaW4gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gbWFyZ2luKCR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eShtYXJnaW4sICR0b3AsICRlbmQsICRib3R0b20sICRzdGFydCk7XG59XG5cbi8vIEFkZCBwb3NpdGlvbiBob3Jpem9udGFsXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0IC0gYW1vdW50IHRvIHBvc2l0aW9uIHN0YXJ0XG4vLyBAcGFyYW0ge3N0cmluZ30gJGVuZCAtIGFtb3VudCB0byBsZWZ0OiAwOyBlbmRcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbkBtaXhpbiBwb3NpdGlvbi1ob3Jpem9udGFsKCRzdGFydDogbnVsbCwgJGVuZDogbnVsbCkge1xuICBAaWYgJHN0YXJ0ID09ICRlbmQge1xuICAgIEBpbmNsdWRlIG11bHRpLWRpcigpIHtcbiAgICAgIGxlZnQ6ICRzdGFydDtcbiAgICAgIHJpZ2h0OiAkZW5kO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGF0LXJvb3Qge1xuICAgICAgQHN1cHBvcnRzIChpbnNldC1pbmxpbmUtc3RhcnQ6IDApIHtcbiAgICAgICAgJiB7XG4gICAgICAgICAgaW5zZXQtaW5saW5lLXN0YXJ0OiAkc3RhcnQ7XG4gICAgICAgICAgaW5zZXQtaW5saW5lLWVuZDogJGVuZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRPRE8gRlctMzc2NlxuICAgIEBhdC1yb290IHtcbiAgICAgIEBzdXBwb3J0cyBub3QgKGluc2V0LWlubGluZS1zdGFydDogMCkge1xuICAgICAgICAmIHtcbiAgICAgICAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICAgICAgICBsZWZ0OiAkc3RhcnQ7XG4gICAgICAgICAgICByaWdodDogJGVuZDtcbiAgICAgICAgICB9XG4gICAgICAgICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICAgICAgbGVmdDogdW5zZXQ7XG4gICAgICAgICAgICByaWdodDogdW5zZXQ7XG5cbiAgICAgICAgICAgIGxlZnQ6ICRlbmQ7XG4gICAgICAgICAgICByaWdodDogJHN0YXJ0O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyBBZGQgcG9zaXRpb24gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gcG9zaXRpb24oJHRvcDogbnVsbCwgJGVuZDogbnVsbCwgJGJvdHRvbTogbnVsbCwgJHN0YXJ0OiBudWxsKSB7XG4gIHRvcDogJHRvcDtcbiAgYm90dG9tOiAkYm90dG9tO1xuICBAaW5jbHVkZSBwb3NpdGlvbi1ob3Jpem9udGFsKCRzdGFydCwgJGVuZCk7XG59XG5cbi8vIEFkZCBib3JkZXIgZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRvcFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRlbmRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkYm90dG9tXG4vLyBAcGFyYW0ge3N0cmluZ30gJHN0YXJ0XG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AbWl4aW4gYm9yZGVyKCR0b3AsICRlbmQ6ICR0b3AsICRib3R0b206ICR0b3AsICRzdGFydDogJGVuZCkge1xuICBAaW5jbHVkZSBwcm9wZXJ0eShib3JkZXIsICR0b3AsICRlbmQsICRib3R0b20sICRzdGFydCk7XG59XG5cbi8vIEFkZCBib3JkZXIgcmFkaXVzIGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICR0b3Atc3RhcnRcbi8vIEBwYXJhbSB7c3RyaW5nfSAkdG9wLWVuZFxuLy8gQHBhcmFtIHtzdHJpbmd9ICRib3R0b20tZW5kXG4vLyBAcGFyYW0ge3N0cmluZ30gJGJvdHRvbS1zdGFydFxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQG1peGluIGJvcmRlci1yYWRpdXMoJHRvcC1zdGFydCwgJHRvcC1lbmQ6ICR0b3Atc3RhcnQsICRib3R0b20tZW5kOiAkdG9wLXN0YXJ0LCAkYm90dG9tLXN0YXJ0OiAkdG9wLWVuZCkge1xuICBAaWYgJHRvcC1zdGFydCA9PSAkdG9wLWVuZCBhbmQgJHRvcC1zdGFydCA9PSAkYm90dG9tLWVuZCBhbmQgJHRvcC1zdGFydCA9PSAkYm90dG9tLXN0YXJ0IHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICBib3JkZXItcmFkaXVzOiAkdG9wLXN0YXJ0O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbHRyKCkge1xuICAgICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogJHRvcC1zdGFydDtcbiAgICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiAkdG9wLWVuZDtcbiAgICAgIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiAkYm90dG9tLWVuZDtcbiAgICAgIGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6ICRib3R0b20tc3RhcnQ7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogJHRvcC1lbmQ7XG4gICAgICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogJHRvcC1zdGFydDtcbiAgICAgIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiAkYm90dG9tLXN0YXJ0O1xuICAgICAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogJGJvdHRvbS1lbmQ7XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCBkaXJlY3Rpb24gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJGRpciAtIERpcmVjdGlvbiBvbiBMVFJcbkBtaXhpbiBkaXJlY3Rpb24oJGRpcikge1xuICAkb3RoZXItZGlyOiBudWxsO1xuXG4gIEBpZiAkZGlyID09IGx0ciB7XG4gICAgJG90aGVyLWRpcjogcnRsO1xuICB9IEBlbHNlIHtcbiAgICAkb3RoZXItZGlyOiBsdHI7XG4gIH1cblxuICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgZGlyZWN0aW9uOiAkZGlyO1xuICB9XG4gIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICBkaXJlY3Rpb246ICRvdGhlci1kaXI7XG4gIH1cbn1cblxuLy8gQWRkIGZsb2F0IGZvciBhbGwgZGlyZWN0aW9uc1xuLy8gQHBhcmFtIHtzdHJpbmd9ICRzaWRlXG4vLyBAcGFyYW0ge3N0cmluZ30gJGRlY29yYXRvciAtICFpbXBvcnRhbnRcbkBtaXhpbiBmbG9hdCgkc2lkZSwgJGRlY29yYXRvcjogbnVsbCkge1xuICBAaWYgJHNpZGUgPT0gc3RhcnQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGZsb2F0OiBsZWZ0ICRkZWNvcmF0b3I7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIGZsb2F0OiByaWdodCAkZGVjb3JhdG9yO1xuICAgIH1cbiAgfSBAZWxzZSBpZiAkc2lkZSA9PSBlbmQge1xuICAgIEBpbmNsdWRlIGx0cigpIHtcbiAgICAgIGZsb2F0OiByaWdodCAkZGVjb3JhdG9yO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBmbG9hdDogbGVmdCAkZGVjb3JhdG9yO1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgZmxvYXQ6ICRzaWRlICRkZWNvcmF0b3I7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBiYWNrZ3JvdW5kLXBvc2l0aW9uKCRob3Jpem9udGFsLCAkaG9yaXpvbnRhbC1hbW91bnQ6IG51bGwsICR2ZXJ0aWNhbDogbnVsbCwgJHZlcnRpY2FsLWFtb3VudDogbnVsbCkge1xuICBAaWYgJGhvcml6b250YWwgPT0gc3RhcnQgb3IgJGhvcml6b250YWwgPT0gZW5kIHtcbiAgICAkaG9yaXpvbnRhbC1sdHI6IG51bGw7XG4gICAgJGhvcml6b250YWwtcnRsOiBudWxsO1xuICAgIEBpZiAkaG9yaXpvbnRhbCA9PSBzdGFydCB7XG4gICAgICAkaG9yaXpvbnRhbC1sdHI6IGxlZnQ7XG4gICAgICAkaG9yaXpvbnRhbC1ydGw6IHJpZ2h0O1xuICAgIH0gQGVsc2Uge1xuICAgICAgJGhvcml6b250YWwtbHRyOiByaWdodDtcbiAgICAgICRob3Jpem9udGFsLXJ0bDogbGVmdDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAkaG9yaXpvbnRhbC1sdHIgJGhvcml6b250YWwtYW1vdW50ICR2ZXJ0aWNhbCAkdmVydGljYWwtYW1vdW50O1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAkaG9yaXpvbnRhbC1ydGwgJGhvcml6b250YWwtYW1vdW50ICR2ZXJ0aWNhbCAkdmVydGljYWwtYW1vdW50O1xuICAgIH1cbiAgfSBAZWxzZSB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogJGhvcml6b250YWwgJGhvcml6b250YWwtYW1vdW50ICR2ZXJ0aWNhbCAkdmVydGljYWwtYW1vdW50O1xuICAgIH1cbiAgfVxufVxuXG5AbWl4aW4gdHJhbnNmb3JtLW9yaWdpbigkeC1heGlzLCAkeS1heGlzOiBudWxsKSB7XG4gIEBpZiAkeC1heGlzID09IHN0YXJ0IHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiBsZWZ0ICR5LWF4aXM7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IHJpZ2h0ICR5LWF4aXM7XG4gICAgfVxuICB9IEBlbHNlIGlmICR4LWF4aXMgPT0gZW5kIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiByaWdodCAkeS1heGlzO1xuICAgIH1cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiBsZWZ0ICR5LWF4aXM7XG4gICAgfVxuICB9IEBlbHNlIGlmICR4LWF4aXMgPT0gbGVmdCBvciAkeC1heGlzID09IHJpZ2h0IHtcbiAgICBAaW5jbHVkZSBtdWx0aS1kaXIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiAkeC1heGlzICR5LWF4aXM7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiAkeC1heGlzICR5LWF4aXM7XG4gICAgfVxuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgIHRyYW5zZm9ybS1vcmlnaW46IGNhbGMoMTAwJSAtICN7JHgtYXhpc30pICR5LWF4aXM7XG4gICAgfVxuICB9XG59XG5cbi8vIEFkZCB0cmFuc2Zvcm0gZm9yIGFsbCBkaXJlY3Rpb25zXG4vLyBAcGFyYW0ge3N0cmluZ30gJHRyYW5zZm9ybXMgLSBjb21tYSBzZXBhcmF0ZWQgbGlzdCBvZiB0cmFuc2Zvcm1zXG5AbWl4aW4gdHJhbnNmb3JtKCR0cmFuc2Zvcm1zLi4uKSB7XG4gICRleHRyYTogbnVsbDtcblxuICAkeDogbnVsbDtcbiAgJGx0ci10cmFuc2xhdGU6IG51bGw7XG4gICRydGwtdHJhbnNsYXRlOiBudWxsO1xuXG4gIEBlYWNoICR0cmFuc2Zvcm0gaW4gJHRyYW5zZm9ybXMge1xuICAgIEBpZiAoc3RyaW5nLmluZGV4KCR0cmFuc2Zvcm0sIHRyYW5zbGF0ZTNkKSkge1xuICAgICAgJHRyYW5zZm9ybTogc3RyLXJlcGxhY2UoJHRyYW5zZm9ybSwgJ3RyYW5zbGF0ZTNkKCcpO1xuICAgICAgJHRyYW5zZm9ybTogc3RyLXJlcGxhY2UoJHRyYW5zZm9ybSwgJyknKTtcblxuICAgICAgJGNvb3JkaW5hdGVzOiBzdHItc3BsaXQoJHRyYW5zZm9ybSwgJywnKTtcblxuICAgICAgJHg6IGxpc3QubnRoKCRjb29yZGluYXRlcywgMSk7XG4gICAgICAkeTogbGlzdC5udGgoJGNvb3JkaW5hdGVzLCAyKTtcbiAgICAgICR6OiBsaXN0Lm50aCgkY29vcmRpbmF0ZXMsIDMpO1xuXG4gICAgICAkbHRyLXRyYW5zbGF0ZTogdHJhbnNsYXRlM2QoJHgsICR5LCAkeik7XG4gICAgICAkcnRsLXRyYW5zbGF0ZTogdHJhbnNsYXRlM2QoY2FsYygtMSAqICN7JHh9KSwgJHksICR6KTtcbiAgICB9IEBlbHNlIHtcbiAgICAgIEBpZiAkZXh0cmEgPT0gbnVsbCB7XG4gICAgICAgICRleHRyYTogJHRyYW5zZm9ybTtcbiAgICAgIH0gQGVsc2Uge1xuICAgICAgICAkZXh0cmE6ICRleHRyYSAkdHJhbnNmb3JtO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIEBpZiAkeCA9PSAnMCcgb3IgJHggPT0gbnVsbCB7XG4gICAgQGluY2x1ZGUgbXVsdGktZGlyKCkge1xuICAgICAgdHJhbnNmb3JtOiAkbHRyLXRyYW5zbGF0ZSAkZXh0cmE7XG4gICAgfVxuICB9IEBlbHNlIHtcbiAgICBAaW5jbHVkZSBsdHIoKSB7XG4gICAgICB0cmFuc2Zvcm06ICRsdHItdHJhbnNsYXRlICRleHRyYTtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSBydGwoKSB7XG4gICAgICB0cmFuc2Zvcm06ICRydGwtdHJhbnNsYXRlICRleHRyYTtcbiAgICB9XG4gIH1cbn1cbiIsIkB1c2UgXCJzYXNzOm1hcFwiO1xuXG4vKipcbiAqIEltcG9ydGVkIGlvbmljIG1peGlucyBmb3IgU0NTUyBmcm9tIGRpZmZlcmVudCBjb21wb25lbnRzXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBFeHRyYWN0ZWQgZnJvbVxuICogaHR0cHM6Ly9naXRodWIuY29tL2lvbmljLXRlYW0vaW9uaWMtZnJhbWV3b3JrL2Jsb2IvbWFpbi9jb3JlL3NyYy9jb21wb25lbnRzL2dyaWQvZ3JpZC5taXhpbnMuc2Nzc1xuICovXG5cbi8vIFJlc3BvbnNpdmUgTWl4aW5zXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cbi8vIENyZWF0ZXMgYSBmaXhlZCB3aWR0aCBmb3IgdGhlIGdyaWQgYmFzZWQgb24gdGhlIHNjcmVlbiBzaXplXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuQG1peGluIG1ha2UtZ3JpZC13aWR0aHMoJHdpZHRoczogJGdyaWQtd2lkdGhzLCAkYnJlYWtwb2ludHM6ICRzY3JlZW4tYnJlYWtwb2ludHMpIHtcbiAgQGVhY2ggJGJyZWFrcG9pbnQsICR3aWR0aCBpbiAkd2lkdGhzIHtcbiAgICBAaW5jbHVkZSBtZWRpYS1icmVha3BvaW50LXVwKCRicmVha3BvaW50LCAkYnJlYWtwb2ludHMpIHtcbiAgICAgIHdpZHRoOiAkd2lkdGg7XG4gICAgfVxuICB9XG5cbiAgbWF4LXdpZHRoOiAxMDAlO1xufVxuXG5cbi8vIEFkZHMgcGFkZGluZyB0byB0aGUgZWxlbWVudCBiYXNlZCBvbiBicmVha3BvaW50c1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbkBtaXhpbiBtYWtlLWJyZWFrcG9pbnQtcGFkZGluZygkcGFkZGluZ3MpIHtcbiAgQGVhY2ggJGJyZWFrcG9pbnQgaW4gbWFwLmtleXMoJHBhZGRpbmdzKSB7XG4gICAgQGluY2x1ZGUgbWVkaWEtYnJlYWtwb2ludC11cCgkYnJlYWtwb2ludCkge1xuICAgICAgJHBhZGRpbmc6IG1hcC5nZXQoJHBhZGRpbmdzLCAkYnJlYWtwb2ludCk7XG5cbiAgICAgIEBpbmNsdWRlIHBhZGRpbmcoJHBhZGRpbmcpO1xuICAgIH1cbiAgfVxufVxuIiwiQHVzZSBcInNhc3M6bWF0aFwiO1xuQHVzZSBcInNhc3M6Y29sb3JcIjtcbkB1c2UgXCJzYXNzOm1hcFwiO1xuQHVzZSBcInNhc3M6bGlzdFwiO1xuXG4vKipcbiAqIEFwcCBjdXN0b20gbWl4aW5zIGZvciBTQ1NTXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiBQbGFjZSBoZXJlIG91ciBjdXN0b20gbWl4aW5zLlxuICovXG5cbi8vIE1peGVzIGEgY29sb3Igd2l0aCBibGFjayB0byBjcmVhdGUgaXRzIHNoYWRlLlxuLy8gRGVmYXVsdCB0byBib290c3RyYXAgbGV2ZWwgNi5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5AZnVuY3Rpb24gZ2V0LWNvbG9yLXNoYWRlLXBlcmNlbnQoJGNvbG9yLCAkcGVyY2VudDogNDglKSB7XG4gICAgQHJldHVybiBjb2xvci5taXgoIzAwMCwgJGNvbG9yLCAkcGVyY2VudCk7XG59XG5cbi8vIE1peGVzIGEgY29sb3Igd2l0aCB3aGl0ZSB0byBjcmVhdGUgaXRzIHRpbnQuXG4vLyBEZWZhdWx0IHRvIGJvb3RzdHJhcCBsZXZlbCAtMTAuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuQGZ1bmN0aW9uIGdldC1jb2xvci10aW50LXBlcmNlbnQoJGNvbG9yLCAkcGVyY2VudDogODAlKSB7XG4gICAgQHJldHVybiBjb2xvci5taXgoI2ZmZiwgJGNvbG9yLCAkcGVyY2VudCk7XG59XG5cbi8vIElvbmljIENvbG9yc1xuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIEdlbmVyYXRlcyB0aGUgY29sb3IgY2xhc3NlcyBhbmQgdmFyaWFibGVzIGJhc2VkIG9uIHRoZVxuLy8gY29sb3JzIG1hcFxuXG5AbWl4aW4gZ2VuZXJhdGUtY29sb3IoJGNvbG9yLW5hbWUsICRjb2xvcnMsICR0aGVtZSkge1xuICAgICRjb2xvci10aGVtZXM6IG1hcC5nZXQoJGNvbG9ycywgJGNvbG9yLW5hbWUpO1xuICAgICRiYXNlOiBtYXAuZ2V0KCRjb2xvci10aGVtZXMsICR0aGVtZSk7XG5cbiAgICBAaWYgJHRoZW1lID09ICdkYXJrJyB7XG4gICAgICAgICRiYXNlOiBjb2xvci5taXgobWFwLmdldCgkY29sb3ItdGhlbWVzLCAnbGlnaHQnKSwgd2hpdGUsIDgwJSkgIWRlZmF1bHQ7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgZ2VuZXJhdGUtY29sb3ItdmFyaWFudHMoJGNvbG9yLW5hbWUsICRiYXNlKTtcbn1cblxuQG1peGluIGdlbmVyYXRlLWNvbG9yLXZhcmlhbnRzKCRjb2xvci1uYW1lLCAkYmFzZSkge1xuICAgICRjb250cmFzdDogZ2V0X2NvbnRyYXN0X2NvbG9yKCRiYXNlKTtcbiAgICAkc2hhZGU6IGdldC1jb2xvci1zaGFkZS1wZXJjZW50KCRiYXNlKTtcbiAgICAkdGludDogZ2V0LWNvbG9yLXRpbnQtcGVyY2VudCgkYmFzZSk7XG5cbiAgICAtLSN7JGNvbG9yLW5hbWV9OiAjeyRiYXNlfTtcbiAgICAtLSN7JGNvbG9yLW5hbWV9LXNoYWRlOiAjeyRzaGFkZX07XG4gICAgLS0jeyRjb2xvci1uYW1lfS10aW50OiAjeyR0aW50fTtcbiAgICAtLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0OiAjeyRjb250cmFzdH07XG5cbiAgICAvLyBJbnRlcm5hbCBpb25pYyB1c2Ugb25seS5cbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfTogdmFyKC0tI3skY29sb3ItbmFtZX0pO1xuICAgIC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWJhc2U6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfSk7XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tcmdiOiAje2NvbG9yLXRvLXJnYi1saXN0KCRiYXNlKX07XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3Q6ICN7JGNvbnRyYXN0fTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1jb250cmFzdC1yZ2I6ICN7Y29sb3ItdG8tcmdiLWxpc3QoJGNvbnRyYXN0KX07XG4gICAgLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tc2hhZGU6ICN7JHNoYWRlfTtcbiAgICAtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS10aW50OiAjeyR0aW50fTtcblxuICAgIC5pb24tY29sb3ItI3skY29sb3ItbmFtZX0ge1xuICAgICAgICAtLWlvbi1jb2xvcjogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9KTtcbiAgICAgICAgLS1pb24tY29sb3ItYmFzZTogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWJhc2UpO1xuICAgICAgICAtLWlvbi1jb2xvci1yZ2I6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1yZ2IpO1xuICAgICAgICAtLWlvbi1jb2xvci1jb250cmFzdDogdmFyKC0taW9uLWNvbG9yLSN7JGNvbG9yLW5hbWV9LWNvbnRyYXN0KTtcbiAgICAgICAgLS1pb24tY29sb3ItY29udHJhc3QtcmdiOiB2YXIoLS1pb24tY29sb3ItI3skY29sb3ItbmFtZX0tY29udHJhc3QtcmdiKTtcbiAgICAgICAgLS1pb24tY29sb3Itc2hhZGU6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS1zaGFkZSk7XG4gICAgICAgIC0taW9uLWNvbG9yLXRpbnQ6IHZhcigtLWlvbi1jb2xvci0jeyRjb2xvci1uYW1lfS10aW50KTtcbiAgICB9XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLW92ZXIoKSB7XG4gICAgJjpmb2N1cy12aXNpYmxlIHtcbiAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1vdmVyLWludGVybmFsKCk7XG4gICAgfVxuXG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW92ZXItaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtb3V0bGluZSgpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICB9XG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZSgpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWluc2V0LW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICB9XG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWluc2V0LW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtYmFja2dyb3VuZCgpIHtcbiAgICAmOmZvY3VzLXZpc2libGUge1xuICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKTtcbiAgICB9XG4gICAgQHN1cHBvcnRzIG5vdCBzZWxlY3Rvcig6Zm9jdXMtdmlzaWJsZSkge1xuICAgICAgICBAYXQtcm9vdDpmb2N1cyB7XG4gICAgICAgICAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdmVyLWludGVybmFsKCkge1xuICAgIG91dGxpbmU6IG5vbmU7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuXG4gICAgJjo6YWZ0ZXIge1xuICAgICAgICBAaW5jbHVkZSBwb3NpdGlvbigwcHgsIDBweCwgMHB4LCAwcHgpO1xuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgICAgIHotaW5kZXg6IDE7XG4gICAgICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgICAgICB1c2VyLXNlbGVjdDogbm9uZTtcbiAgICAgICAgQGluY2x1ZGUgY29yZS1mb2N1cy1iYWNrZ3JvdW5kLWludGVybmFsKCk7XG4gICAgfVxufVxuXG5AbWl4aW4gY29yZS1mb2N1cy1vdXRsaW5lLWludGVybmFsKCkge1xuICAgIG91dGxpbmU6IHZhcigtLWExMXktc2hhZG93LWZvY3VzLW91dGxpbmUpO1xuICAgIC8vIFVzZSBwcmltYXJ5IGZvciB0ZXh0IGlucHV0IGNvbnRyb2xzLlxuICAgICY6aXMoXG4gICAgICAgIGlucHV0Om5vdChbdHlwZV0pLFxuICAgICAgICBpbnB1dFt0eXBlXj1kYXRlXSxcbiAgICAgICAgaW5wdXRbdHlwZT1lbWFpbF0sXG4gICAgICAgIGlucHV0W3R5cGU9bW9udGhdLFxuICAgICAgICBpbnB1dFt0eXBlPW51bWJlcl0sXG4gICAgICAgIGlucHV0W3R5cGU9cGFzc3dvcmRdLFxuICAgICAgICBpbnB1dFt0eXBlPXNlYXJjaF0sXG4gICAgICAgIGlucHV0W3R5cGU9dGVsXSxcbiAgICAgICAgaW5wdXRbdHlwZT10ZXh0XSxcbiAgICAgICAgaW5wdXRbdHlwZT10aW1lXSxcbiAgICAgICAgaW5wdXRbdHlwZT11cmxdLFxuICAgICAgICBpbnB1dFt0eXBlPXdlZWtdXG4gICAgKSB7XG4gICAgICAgIG91dGxpbmUtY29sb3I6IHZhcigtLXByaW1hcnkpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtZm9jdXMtaW5zZXQtb3V0bGluZS1pbnRlcm5hbCgpIHtcbiAgICBAaW5jbHVkZSBjb3JlLWZvY3VzLW91dGxpbmUtaW50ZXJuYWwoKTtcbiAgICBvdXRsaW5lLW9mZnNldDogY2FsYyh2YXIoLS1hMTF5LXNoYWRvdy1mb2N1cy1ib3JkZXJXaWR0aCkgKiAtMSk7XG59XG5cbkBtaXhpbiBjb3JlLWZvY3VzLWJhY2tncm91bmQtaW50ZXJuYWwoKSB7XG4gICAgLS1iYWNrZ3JvdW5kLWZvY3VzZWQ6IHZhcigtLWJhY2tncm91bmQtZm9jdXNlZCwgdmFyKC0tYTExeS1iYWNrZ3JvdW5kLWZvY3VzLWJhY2tncm91bmQpKTtcbiAgICAtLWJhY2tncm91bmQtZm9jdXNlZC1vcGFjaXR5OiB2YXIoLS1hMTF5LWJhY2tncm91bmQtZm9jdXMtb3BhY2l0eSk7XG4gICAgLS1iYWNrZ3JvdW5kOiB2YXIoLS1hMTF5LWJhY2tncm91bmQtZm9jdXMtYmFja2dyb3VuZC1yZ2IpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmQpO1xuICAgIG91dGxpbmU6IG5vbmU7XG59XG5cbkBtaXhpbiBjb3JlLXRyYW5zaXRpb24oJHByb3BlcnRpZXM6IGFsbCwgJGR1cmF0aW9uOiA1MDBtcywgJHRpbWluZy1mdW5jdGlvbjogZWFzZS1pbi1vdXQpIHtcbiAgICAkdHJhbnNpdGlvbnM6ICgpO1xuICAgIEBlYWNoICRwcm9wZXJ0eSBpbiAkcHJvcGVydGllcyB7XG4gICAgICAkdHJhbnNpdGlvbnM6IGxpc3QuYXBwZW5kKCR0cmFuc2l0aW9ucywgJHByb3BlcnR5ICRkdXJhdGlvbiAkdGltaW5nLWZ1bmN0aW9uLCBjb21tYSk7XG4gICAgfVxuXG4gICAgLXdlYmtpdC10cmFuc2l0aW9uOiAkdHJhbnNpdGlvbnM7XG4gICAgdHJhbnNpdGlvbjogJHRyYW5zaXRpb25zO1xufVxuXG5AbWl4aW4gc3Itb25seSgpIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgd2lkdGg6IDFweDtcbiAgICBoZWlnaHQ6IDFweDtcbiAgICBwYWRkaW5nOiAwO1xuICAgIG1hcmdpbjogLTFweDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGNsaXA6IHJlY3QoMCwgMCwgMCwgMCk7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBib3JkZXI6IDA7XG59XG5cbkBtaXhpbiBlbGxpcHNpcygkbGluZXM6IDEpIHtcbiAgICBAaWYgKCRsaW5lcyA9PSAxKSB7XG4gICAgICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgIH0gQGVsc2Uge1xuICAgICAgICAvLyBPbmx5IHN1cHBvcnRlZCBvbiBBbmRyb2lkIDEyNCssIGlPcyAxMSsuIGh0dHBzOi8vY2FuaXVzZS5jb20vY3NzLWxpbmUtY2xhbXBcbiAgICAgICAgQHN1cHBvcnRzICgtd2Via2l0LWxpbmUtY2xhbXA6IDIpIHtcbiAgICAgICAgICAgIC13ZWJraXQtbGluZS1jbGFtcDogJGxpbmVzO1xuICAgICAgICAgICAgLXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcbiAgICAgICAgICAgIGRpc3BsYXk6IC13ZWJraXQtYm94O1xuICAgICAgICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgICAgICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgICAgICAgICAgd2hpdGUtc3BhY2U6IG5vcm1hbDtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuQG1peGluIHBvaW50ZXItZXZlbnRzLW9uLWJ1dHRvbnMoKSB7XG4gICAgYSxcbiAgICBpb24tYnV0dG9uLFxuICAgIGJ1dHRvbixcbiAgICBhdWRpbyxcbiAgICB2aWRlbyxcbiAgICBzZWxlY3QsXG4gICAgaW5wdXQsXG4gICAgaWZyYW1lLFxuICAgIFtyb2xlPVwiYnV0dG9uXCJdIHtcbiAgICAgICAgcG9pbnRlci1ldmVudHM6IHZpc2libGU7XG4gICAgfVxufVxuXG4vKipcbiAqIFNhbWUgYXMgaXRlbS1wdXNoLXN2Zy11cmwgYnV0IGFkbWl0cyBmbGlwLXJ0bFxuICovXG5AbWl4aW4gcHVzaC1hcnJvdy1jb2xvcigkZmlsbDogNjI2MjYyLCAkZmxpcC1ydGw6IGZhbHNlKSB7XG4gICAgJGl0ZW0tZGV0YWlsLXB1c2gtc3ZnOiBcIjxzdmcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB2aWV3Qm94PScwIDAgMTIgMjAnPjxwYXRoIGQ9J00yLDIwbC0yLTJsOC04TDAsMmwyLTJsMTAsMTBMMiwyMHonIGZpbGw9JyN7JGZpbGx9Jy8+PC9zdmc+XCI7XG5cbiAgICBAaW5jbHVkZSBzdmctYmFja2dyb3VuZC1pbWFnZSgkaXRlbS1kZXRhaWwtcHVzaC1zdmcsICRmbGlwLXJ0bCk7XG59XG5cbkBtaXhpbiBib3JkZXItc3RhcnQoJHB4LCAkdHlwZTogbnVsbCwgJGNvbG9yOiBudWxsKSB7XG4gICAgQGluY2x1ZGUgcHJvcGVydHktaG9yaXpvbnRhbChib3JkZXIsICRweCAkdHlwZSAkY29sb3IsIG51bGwpO1xufVxuXG5AbWl4aW4gYm9yZGVyLWVuZCgkcHgsICR0eXBlOiBudWxsLCAkY29sb3I6IG51bGwpIHtcbiAgICBAaW5jbHVkZSBwcm9wZXJ0eS1ob3Jpem9udGFsKGJvcmRlciwgbnVsbCwgJHB4ICR0eXBlICRjb2xvcik7XG59XG5cbkBtaXhpbiBzYWZlLWFyZWEtcGFkZGluZy1zdGFydCgpIHtcbiAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICBwYWRkaW5nLWxlZnQ6IDBweDtcbiAgICAgICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgfVxufVxuXG5AbWl4aW4gc2FmZS1hcmVhLXBhZGRpbmctZW5kKCkge1xuICAgIHBhZGRpbmctcmlnaHQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtcmlnaHQpO1xuICAgIEBpbmNsdWRlIHJ0bCgpIHtcbiAgICAgICAgcGFkZGluZy1yaWdodDogMHB4O1xuICAgICAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgfVxufVxuXG5AbWl4aW4gc2FmZS1hcmVhLXBhZGRpbmctaG9yaXpvbnRhbCgpIHtcbiAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtbGVmdCk7XG4gICAgcGFkZGluZy1yaWdodDogdmFyKC0taW9uLXNhZmUtYXJlYS1yaWdodCk7XG4gICAgQGluY2x1ZGUgcnRsKCkge1xuICAgICAgICBwYWRkaW5nLWxlZnQ6IHZhcigtLWlvbi1zYWZlLWFyZWEtcmlnaHQpO1xuICAgICAgICBwYWRkaW5nLXJpZ2h0OiB2YXIoLS1pb24tc2FmZS1hcmVhLWxlZnQpO1xuICAgIH1cbn1cblxuQG1peGluIGNvcmUtaGVhZGluZ3MoKSB7XG4gICAgaDEge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nMS1mb250KTtcbiAgICB9XG4gICAgaDIsIC5pdGVtLWhlYWRpbmcge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nMi1mb250KTtcbiAgICB9XG4gICAgaDMge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nMy1mb250KTtcbiAgICB9XG4gICAgaDQge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nNC1mb250KTtcbiAgICB9XG4gICAgaDUge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nNS1mb250KTtcbiAgICB9XG4gICAgaDYge1xuICAgICAgICBmb250OiB2YXIoLS1tZGwtdHlwb2dyYXBoeS1oZWFkaW5nNi1mb250KTtcbiAgICB9XG59XG5cbkBtaXhpbiBkYXJrbW9kZSgpIHtcbiAgICBAYXQtcm9vdCA6cm9vdC5kYXJrICYge1xuICAgICAgICBAY29udGVudDtcbiAgICB9XG59XG5cbkBtaXhpbiBob3Jpem9udGFsX3Njcm9sbF9pdGVtKCR3aWR0aCwgJG1pbi13aWR0aCwgJG1heC13aWR0aCkge1xuICAgIGZsZXg6IDAgMCAkd2lkdGg7XG4gICAgbWluLXdpZHRoOiAkbWluLXdpZHRoO1xuICAgIG1heC13aWR0aDogJG1heC13aWR0aDtcbiAgICBhbGlnbi1zZWxmOiBzdHJldGNoO1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuXG4gICAgaW9uLWNhcmQge1xuICAgICAgICAtLXZlcnRpY2FsLXNwYWNpbmc6IDEwcHg7XG4gICAgICAgIC0taG9yaXpvbnRhbC1zcGFjaW5nOiAxMHB4O1xuXG4gICAgICAgIHdpZHRoOiBjYWxjKDEwMCUgLSB2YXIoLS1ob3Jpem9udGFsLXNwYWNpbmcpIC0gdmFyKC0taG9yaXpvbnRhbC1zcGFjaW5nKSk7XG4gICAgICAgIGhlaWdodDogY2FsYygxMDAlIC0gdmFyKC0tdmVydGljYWwtc3BhY2luZykgLSB2YXIoLS12ZXJ0aWNhbC1zcGFjaW5nKSk7XG4gICAgICAgIG1hcmdpbjogdmFyKC0tdmVydGljYWwtc3BhY2luZykgdmFyKC0taG9yaXpvbnRhbC1zcGFjaW5nKTtcblxuICAgICAgICBAbWVkaWEgKG1heC13aWR0aDogMzYwcHgpIHtcbiAgICAgICAgICAgIC0taG9yaXpvbnRhbC1zcGFjaW5nOiA2cHg7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbi8vIENvbG9yIG1peGlucy5cbkBmdW5jdGlvbiBnZXRfYnJpZ2h0bmVzcygkY29sb3IpIHtcbiAgICBAcmV0dXJuIG1hdGguZGl2KHJlZCgkY29sb3IpICsgZ3JlZW4oJGNvbG9yKSArIGJsdWUoJGNvbG9yKSwgMyk7XG59XG5cbi8vIEdldCB0aGUgYmV0dGVyIGNvbG9yIGNvbnRyYXN0IHVzaW5nIFdDQUcgYWxnb3J5dGhtLlxuQGZ1bmN0aW9uIGdldF9jb250cmFzdF9jb2xvcigkY29sb3IpIHtcbiAgICAkbHVtaWFuY2U6IGx1bWluYW5jZSgkY29sb3IpO1xuXG4gICAgLy8gV2hpdGUgbHVtaWFuY2UgaXMgMS5cbiAgICAkd2hpdGVDb250cmFzdDogbWF0aC5kaXYoJGx1bWlhbmNlICsgMC4wNSwgMSArIDAuMDUpO1xuICAgIC8vIFdoaXRlIGx1bWlhbmNlIGlzIDAuXG4gICAgJGJsYWNrQ29udHJhc3Q6IG1hdGguZGl2KDAuMDUsICRsdW1pYW5jZSArIDAuMDUpO1xuXG4gICAgQHJldHVybiBpZigkd2hpdGVDb250cmFzdCA8ICRibGFja0NvbnRyYXN0LCB3aGl0ZSwgYmxhY2spO1xufVxuXG4vLyBDb2xvciBjb250cmFzdCB1c2luZyB5aXEgYXByb3hpbWF0aW9uIHdpdGggMTUwIHRocmVzaG9sZC5cbkBmdW5jdGlvbiBnZXRfY29udHJhc3RfY29sb3JfeWlxKCRjb2xvciwgJGRhcms6IGJsYWNrLCAkbGlnaHQ6IHdoaXRlKSB7XG4gICAgJHI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcInJlZFwiKTtcbiAgICAkZzogY29sb3IuY2hhbm5lbCgkY29sb3IsIFwiZ3JlZW5cIik7XG4gICAgJGI6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImJsdWVcIik7XG5cbiAgICAkeWlxOiBtYXRoLmRpdigoJHIgKiAyOTkpICsgKCRnICogNTg3KSArICgkYiAqIDExNCksIDEwMDApO1xuXG4gICAgQHJldHVybiBpZigkeWlxID49IDEyOCwgJGRhcmssICRsaWdodCk7XG59XG5cbi8vIFdDQUcgY29udHJhc3QgYWxnb3JpdGhtXG5AZnVuY3Rpb24gY2hlY2stY29udHJhc3QoJGZvcmVncm91bmQsICRiYWNrZ3JvdW5kKSB7XG4gICAgJGZvcmVncm91bmRMdW1pYW5jZTogbHVtaW5hbmNlKCRmb3JlZ3JvdW5kKTtcbiAgICAkYmFja2dyb3VuZEx1bWluYW5jZTogbHVtaW5hbmNlKCRiYWNrZ3JvdW5kKTtcblxuICAgIEBpZiAoJGJhY2tncm91bmRMdW1pbmFuY2UgPCAkZm9yZWdyb3VuZEx1bWlhbmNlKSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5kaXYoJGJhY2tncm91bmRMdW1pbmFuY2UgKyAwLjA1LCAkZm9yZWdyb3VuZEx1bWlhbmNlICsgMC4wNSk7XG4gICAgfSBAZWxzZSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5kaXYoJGZvcmVncm91bmRMdW1pYW5jZSArIDAuMDUsICRiYWNrZ3JvdW5kTHVtaW5hbmNlICsgMC4wNSk7XG4gICAgfVxufVxuXG5AZnVuY3Rpb24gbHVtaW5hbmNlKCRjb2xvcikge1xuICAgICRyOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJyZWRcIik7XG4gICAgJGc6IGNvbG9yLmNoYW5uZWwoJGNvbG9yLCBcImdyZWVuXCIpO1xuICAgICRiOiBjb2xvci5jaGFubmVsKCRjb2xvciwgXCJibHVlXCIpO1xuXG4gICAgJHI6IGNvbXBvbmVudC1sdW1pbmFuY2UoJHIpO1xuICAgICRnOiBjb21wb25lbnQtbHVtaW5hbmNlKCRnKTtcbiAgICAkYjogY29tcG9uZW50LWx1bWluYW5jZSgkYik7XG5cbiAgICBAcmV0dXJuICRyICogMC4yMTI2ICsgJGcgKiAwLjcxNTIgKyAkYiAqIDAuMDcyMjtcbn1cblxuQGZ1bmN0aW9uIGNvbXBvbmVudC1sdW1pbmFuY2UoJHZhbHVlKSB7XG4gICAgJHZhbHVlOiBtYXRoLmRpdigkdmFsdWUsIDI1NSk7XG5cbiAgICBAaWYgKCR2YWx1ZSA8PSAwLjAzOTI4KSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5kaXYoJHZhbHVlLCAxMi45Mik7XG4gICAgfSBAZWxzZSB7XG4gICAgICAgIEByZXR1cm4gbWF0aC5wb3cobWF0aC5kaXYoJHZhbHVlICsgMC4wNTUsIDEuMDU1KSwgMi40KTtcbiAgICB9XG59XG4iLCIvKlxuICogQXBwIEN1c3RvbSBBcHAgdmFyaWFibGVzIFNDU1NcbiAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIFBsYWNlIGhlcmUgYWxsIGN1c3RvbSBhcHAgdmFyaWFibGVzLlxuICovXG4iLCIvKlxuICogQXBwIEdsb2JhbCB2YXJpYWJsZXMgU0NTU1xuICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICogUGxhY2UgaGVyZSBhbGwgZ2xvYmFsIHZhcmlhYmxlcy5cbiAqL1xuXG5AdXNlIFwic2Fzczpjb2xvclwiO1xuXG4kd2hpdGU6ICAgICAgICNmZmZmZmYgIWRlZmF1bHQ7XG4kZ3JheS0xMDA6ICAgICNmOGY5ZmEgIWRlZmF1bHQ7XG4kZ3JheS0yMDA6ICAgICNlOWVjZWYgIWRlZmF1bHQ7XG4kZ3JheS0zMDA6ICAgICNkZWUyZTYgIWRlZmF1bHQ7IC8vIFN0cm9rZVxuJGdyYXktNDAwOiAgICAjY2VkNGRhICFkZWZhdWx0O1xuJGdyYXktNTAwOiAgICAjOGY5NTllICFkZWZhdWx0OyAvLyBTdHJva2Ugb24gaW5wdXRzXG4kZ3JheS02MDA6ICAgICM2YTczN2IgIWRlZmF1bHQ7XG4kZ3JheS03MDA6ICAgICM0OTUwNTcgIWRlZmF1bHQ7XG4kZ3JheS04MDA6ICAgICMzNDNhNDAgIWRlZmF1bHQ7XG4kZ3JheS05MDA6ICAgICMyODI4MjggIWRlZmF1bHQ7IC8vIENvcHkgdGV4dFxuJGJsYWNrOiAgICAgICAjMDAwMDAwICFkZWZhdWx0OyAvLyBBdm9pZCB1c2FnZVxuXG4kYmx1ZTogICAgICAgICMwZjZjYmYgIWRlZmF1bHQ7XG4kY3lhbjogICAgICAgICMwMDgxOTYgIWRlZmF1bHQ7IC8vIE5vdCB1c2VkLlxuJGdyZWVuOiAgICAgICAjMzU3YTMyICFkZWZhdWx0O1xuJHJlZDogICAgICAgICAjY2EzMTIwICFkZWZhdWx0O1xuJHllbGxvdzogICAgICAjZjBhZDRlICFkZWZhdWx0O1xuXG4kYnJhbmQtY29sb3I6ICNmOTgwMTIgIWRlZmF1bHQ7XG5cbiR0ZXh0LWNvbG9yOiAgICAgICAgICAgICAgICRncmF5LTkwMCAhZGVmYXVsdDtcbiR0ZXh0LWNvbG9yLXJnYjogICAgICAgICAgIGNvbG9yLXRvLXJnYi1saXN0KCR0ZXh0LWNvbG9yKSAhZGVmYXVsdDtcbiR0ZXh0LWNvbG9yLWRhcms6ICAgICAgICAgICR3aGl0ZSAhZGVmYXVsdDtcbiR0ZXh0LWNvbG9yLWRhcmstcmdiOiAgICAgIGNvbG9yLXRvLXJnYi1saXN0KCR0ZXh0LWNvbG9yLWRhcmspICFkZWZhdWx0O1xuXG4kYmFja2dyb3VuZC1jb2xvcjogICAgICAgICAgJHdoaXRlICFkZWZhdWx0O1xuJGJhY2tncm91bmQtY29sb3ItcmdiOiAgICAgIGNvbG9yLXRvLXJnYi1saXN0KCRiYWNrZ3JvdW5kLWNvbG9yKSAhZGVmYXVsdDtcbiRiYWNrZ3JvdW5kLWNvbG9yLWRhcms6ICAgICAkZ3JheS05MDAgIWRlZmF1bHQ7IC8vICMxYTFhMWFcbiRiYWNrZ3JvdW5kLWNvbG9yLWRhcmstcmdiOiBjb2xvci10by1yZ2ItbGlzdCgkYmFja2dyb3VuZC1jb2xvci1kYXJrKSAhZGVmYXVsdDtcblxuJGlvbi1pdGVtLWJhY2tncm91bmQ6ICAgICAgJHdoaXRlICFkZWZhdWx0O1xuJGlvbi1pdGVtLWJhY2tncm91bmQtcmdiOiAgY29sb3ItdG8tcmdiLWxpc3QoJGlvbi1pdGVtLWJhY2tncm91bmQpICFkZWZhdWx0O1xuJGlvbi1pdGVtLWJhY2tncm91bmQtZGFyazogJGdyYXktOTAwICFkZWZhdWx0O1xuJGlvbi1pdGVtLWJhY2tncm91bmQtZGFyay1yZ2I6IGNvbG9yLXRvLXJnYi1saXN0KCRpb24taXRlbS1iYWNrZ3JvdW5kLWRhcmspICFkZWZhdWx0O1xuXG4kcHJpbWFyeTogICAgICAkYnJhbmQtY29sb3IgIWRlZmF1bHQ7XG4kcHJpbWFyeS1kYXJrOiAkYnJhbmQtY29sb3IgIWRlZmF1bHQ7XG4kc2Vjb25kYXJ5OiAgICAkZ3JheS0zMDAgIWRlZmF1bHQ7XG4kZGFuZ2VyOiAgICAgICAkcmVkICFkZWZhdWx0O1xuJHdhcm5pbmc6ICAgICAgJHllbGxvdyAhZGVmYXVsdDtcbiRzdWNjZXNzOiAgICAgICRncmVlbiAhZGVmYXVsdDtcbiRpbmZvOiAgICAgICAgICRibHVlICFkZWZhdWx0O1xuJGxpZ2h0OiAgICAgICAgJGdyYXktMTAwICFkZWZhdWx0O1xuJG1lZGl1bTogICAgICAgJGdyYXktNzAwICFkZWZhdWx0O1xuJGRhcms6ICAgICAgICAgJGdyYXktOTAwICFkZWZhdWx0O1xuXG4kY29sb3JzOiAgKFxuICAgIHByaW1hcnk6IChsaWdodDogJHByaW1hcnksIGRhcms6ICRwcmltYXJ5LWRhcmspLFxuICAgIHNlY29uZGFyeTogKGxpZ2h0OiAkc2Vjb25kYXJ5LCBkYXJrOiAkZ3JheS03MDApLFxuICAgIHN1Y2Nlc3M6IChsaWdodDogJHN1Y2Nlc3MpLFxuICAgIHdhcm5pbmc6IChsaWdodDogJHdhcm5pbmcpLFxuICAgIGRhbmdlcjogIChsaWdodDogJGRhbmdlciksXG4gICAgaW5mbzogKGxpZ2h0OiAkaW5mbyksXG4gICAgbGlnaHQ6IChsaWdodDogJGxpZ2h0LCBkYXJrOiAkZGFyayksXG4gICAgbWVkaXVtOiAobGlnaHQ6ICRtZWRpdW0sIGRhcms6ICRncmF5LTIwMCksXG4gICAgZGFyazogKGxpZ2h0OiAkZGFyaywgZGFyazogJGxpZ2h0KSxcbikgIWRlZmF1bHQ7XG5cbi8qKlxuICogTGF5b3V0IEJyZWFrcG9pbnRzXG4gKlxuICogaHR0cHM6Ly9pb25pY2ZyYW1ld29yay5jb20vZG9jcy9sYXlvdXQvZ3JpZCNkZWZhdWx0LWJyZWFrcG9pbnRzXG4gKi9cblxuLy8gVGhlIG1pbmltdW0gZGltZW5zaW9ucyBhdCB3aGljaCB5b3VyIGxheW91dCB3aWxsIGNoYW5nZSxcbi8vIGFkYXB0aW5nIHRvIGRpZmZlcmVudCBzY3JlZW4gc2l6ZXMsIGZvciB1c2UgaW4gbWVkaWEgcXVlcmllc1xuJHNjcmVlbi1icmVha3BvaW50czogKFxuICAgIHhzOiAwcHgsXG4gICAgc206IDU3NnB4LFxuICAgIG1kOiA3NjhweCxcbiAgICBsZzogOTkycHgsXG4gICAgdGFibGV0OiA5OTJweCxcbiAgICB4bDogMTIwMHB4XG4pICFkZWZhdWx0O1xuXG4kY29yZS1jb3Vyc2UtaW1hZ2UtYmFja2dyb3VuZDogIzgxZWNlYywgIzc0YjlmZiwgI2EyOWJmZSwgI2RmZTZlOSwgIzAwYjg5NCwgIzA5ODRlMywgI2IyYmVjMywgI2ZkY2I2ZSwgI2ZkNzlhOCwgIzZjNWNlNyAhZGVmYXVsdDtcbiRjb3JlLWRkLXF1ZXN0aW9uLWNvbG9yczogI0ZGRkZGRiwgI0IwQzRERSwgI0RDRENEQywgI0Q4QkZEOCwgIzg3Q0VGQSwgI0RBQTUyMCwgI0ZGRDcwMCwgI0YwRTY4QyAhZGVmYXVsdDtcbiRjb3JlLXRleHQtaGlnaHRsaWdodC1iYWNrZ3JvdW5kLWNvbG9yOiBjb2xvci5hZGp1c3QoJGJsdWUsICRsaWdodG5lc3M6IDQwJSkgIWRlZmF1bHQ7XG5cbiRjb3JlLWZpeGVkLXVybDogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1hbHdheXMtc2hvdy1tYWluLW1lbnU6IGZhbHNlICFkZWZhdWx0O1xuLy8gRGVwcmVjYXRlZCBpbiA1LjMsIHVzZSB0aGUgbmV3IHBlci1zaXRlIGRpc2FibGVkIGZlYXR1cmUgaW5zdGVhZC5cbiRjb3JlLWZvcm1hdC10ZXh0LW5ldmVyLXNob3J0ZW46IGZhbHNlICFkZWZhdWx0O1xuXG4kY29yZS1oaWRlLWNvdXJzZWltYWdlLW9uLWNvdXJzZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1oaWRlLXByb2dyZXNzLW9uLWNvdXJzZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1oaWRlLXByb2dyZXNzLW9uLXNlY3Rpb24tc2VsZWN0b3I6IGZhbHNlICFkZWZhdWx0O1xuXG4kY29yZS1jb3Vyc2UtaGlkZS1wcm9ncmVzcy1vbi1saXN0LWl0ZW1zOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWNvdXJzZS1oaWRlLXRodW1iLW9uLWNhcmRzOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLWNvdXJzZS10aHVtYi1vbi1jYXJkcy1iYWNrZ3JvdW5kOiBudWxsICFkZWZhdWx0O1xuJGNvcmUtY291cnNlLWhpZGUtcHJvZ3Jlc3Mtb24tY2FyZHM6IGZhbHNlICFkZWZhdWx0O1xuXG4vLyBDb25maWd1cmF0aW9uIG9wdGlvbnMgZm9yIGxvZ2luIHBhZ2UuXG4kY29yZS1sb2dpbi1idXR0b24tb3V0bGluZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1sb2dpbi1idXR0b24tb3V0bGluZS1kYXJrOiAkY29yZS1sb2dpbi1idXR0b24tb3V0bGluZSAhZGVmYXVsdDtcbiRjb3JlLWxvZ2luLWxvYWRpbmctY29sb3I6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbG9naW4tbG9hZGluZy1jb2xvci1kYXJrOiAkdGV4dC1jb2xvci1kYXJrICFkZWZhdWx0O1xuJGNvcmUtbG9naW4taGlkZS1mb3Jnb3QtcGFzc3dvcmQ6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbG9naW4taGlkZS1uZWVkLWhlbHA6IGZhbHNlICFkZWZhdWx0O1xuJGNvcmUtbG9naW4taGlkZS1xcmNvZGU6IGZhbHNlICFkZWZhdWx0O1xuXG4vLyBDb25maWd1cmF0aW9uIG9wdGlvbnMgZm9yIG1vcmUgcGFnZS4gKGRlcHJlY2F0ZWQgb24gNC4wKVxuJGNvcmUtbW9yZS1oaWRlLXNpdGVpbmZvOiBmYWxzZSAhZGVmYXVsdDtcbiRjb3JlLW1vcmUtaGlkZS1zaXRlbmFtZTogZmFsc2UgIWRlZmF1bHQ7XG4kY29yZS1tb3JlLWhpZGUtc2l0ZXVybDogZmFsc2UgIWRlZmF1bHQ7XG5cbi8vIENvbmZpZ3VyYXRpb24gb3B0aW9ucyBmb3IgdXNlciBwYWdlLlxuJGNvcmUtdXNlci1oaWRlLXNpdGVpbmZvOiAkY29yZS1tb3JlLWhpZGUtc2l0ZWluZm8gIWRlZmF1bHQ7XG4kY29yZS11c2VyLWhpZGUtc2l0ZW5hbWU6ICRjb3JlLW1vcmUtaGlkZS1zaXRlbmFtZSAhZGVmYXVsdDtcbiRjb3JlLXVzZXItaGlkZS1zaXRldXJsOiAkY29yZS1tb3JlLWhpZGUtc2l0ZXVybCAhZGVmYXVsdDtcblxuLy8gQWN0aXZpdHkgaWNvbiBiYWNrZ3JvdW5kIGNvbG9ycy4gT25seSB1c2VkIG9uIDQuMC00LjMuIEBkZXByZWNhdGVkb25tb29kbGUgc2luY2UgNC40LlxuJGFjdGl2aXR5LWljb24tYmFja2dyb3VuZC1jb2xvcnM6IChcbiAgICBhZG1pbmlzdHJhdGlvbjogIzVkNjNmNixcbiAgICBhc3Nlc3NtZW50OiAjZWI2NmEyLFxuICAgIGNvbGxhYm9yYXRpb246ICNmNzYzNGQsXG4gICAgY29tbXVuaWNhdGlvbjogIzExYTY3NixcbiAgICBjb250ZW50OiAjMzk5YmUyLFxuICAgIGludGVyZmFjZTogI2EzNzhmZlxuKSAhZGVmYXVsdDtcblxuLy8gTW9vZGxlIDQuNCBvbndhcmRzLlxuJGFjdGl2aXR5LWljb24tY29sb3JzOiAoXG4gICAgYWRtaW5pc3RyYXRpb246ICNkYTU4ZWYsXG4gICAgYXNzZXNzbWVudDogI2Y5MDA4NixcbiAgICBjb2xsYWJvcmF0aW9uOiAjNWI0MGZmLFxuICAgIGNvbW11bmljYXRpb246ICNlYjYyMDAsXG4gICAgY29udGVudDogIzAwOTlhZCxcbiAgICBpbnRlcmFjdGl2ZWNvbnRlbnQ6ICM4ZDNkMWJcbikgIWRlZmF1bHQ7XG5cbiRhY3Rpdml0eS1pY29uLWNvbG9yLWZpbHRlcnM6IChcbiAgICBhZG1pbmlzdHJhdGlvbjogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDQ1JSkgc2VwaWEoNDYlKSBzYXR1cmF0ZSgzODE5JSkgaHVlLXJvdGF0ZSgyNjBkZWcpIGJyaWdodG5lc3MoMTAxJSkgY29udHJhc3QoODclKSxcbiAgICBhc3Nlc3NtZW50OiBicmlnaHRuZXNzKDAlKSBpbnZlcnQoMzYlKSBzZXBpYSg5OCUpIHNhdHVyYXRlKDY5NjklKSBodWUtcm90YXRlKDMxNWRlZykgYnJpZ2h0bmVzcyg5MCUpIGNvbnRyYXN0KDExOSUpLFxuICAgIGNvbGxhYm9yYXRpb246IGJyaWdodG5lc3MoMCUpIGludmVydCgyNSUpIHNlcGlhKDU0JSkgc2F0dXJhdGUoNjIyNiUpIGh1ZS1yb3RhdGUoMjQ1ZGVnKSBicmlnaHRuZXNzKDEwMCUpIGNvbnRyYXN0KDEwMiUpLFxuICAgIGNvbW11bmljYXRpb246IGJyaWdodG5lc3MoMCUpIGludmVydCg0OCUpIHNlcGlhKDc0JSkgc2F0dXJhdGUoNDg4NyUpIGh1ZS1yb3RhdGUoMTFkZWcpIGJyaWdodG5lc3MoMTAyJSkgY29udHJhc3QoMTAxJSksXG4gICAgY29udGVudDogYnJpZ2h0bmVzcygwJSkgaW52ZXJ0KDQ5JSkgc2VwaWEoNTIlKSBzYXR1cmF0ZSg0Njc1JSkgaHVlLXJvdGF0ZSgxNTZkZWcpIGJyaWdodG5lc3MoODklKSBjb250cmFzdCgxMDIlKSxcbiAgICBpbnRlcmFjdGl2ZWNvbnRlbnQ6IGJyaWdodG5lc3MoMCUpIGludmVydCgyNSUpIHNlcGlhKDYzJSkgc2F0dXJhdGUoMTE1MiUpIGh1ZS1yb3RhdGUoMzQ0ZGVnKSBicmlnaHRuZXNzKDk0JSkgY29udHJhc3QoOTElKVxuKSAhZGVmYXVsdDtcblxuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNhdGVnb3J5OiAjOGUyNGFhICFkZWZhdWx0O1xuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNvdXJzZTogJHJlZCAhZGVmYXVsdDtcbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1ncm91cDogJHllbGxvdyAhZGVmYXVsdDtcbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS11c2VyOiAkYmx1ZSAhZGVmYXVsdDtcbiRjYWxlbmRhci1ldmVudC1jYXRlZ29yeS1zaXRlOiAkZ3JlZW4gIWRlZmF1bHQ7XG5cbi8vIENhbGVuZGFyIGV2ZW50IGNhdGVnb3J5IGJhY2tncm91bmQgY29sb3JzLlxuJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LWNvbG9yczogKFxuICAgIGNhdGVnb3J5OiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY2F0ZWdvcnksXG4gICAgY291cnNlOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktY291cnNlLFxuICAgIGdyb3VwOiAkY2FsZW5kYXItZXZlbnQtY2F0ZWdvcnktZ3JvdXAsXG4gICAgdXNlcjogJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXVzZXIsXG4gICAgc2l0ZTogJGNhbGVuZGFyLWV2ZW50LWNhdGVnb3J5LXNpdGUsXG4pICFkZWZhdWx0O1xuIiwiQHVzZSBcInNyYy90aGVtZS9nbG9iYWxzXCIgYXMgKjtcblxuOmhvc3Qge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHN0cmV0Y2g7XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgc2Nyb2xsLW1hcmdpbjogNXB4O1xufVxuXG46aG9zdC1jb250ZXh0KC5pdGVtKSB7XG4gICAgbWFyZ2luLWJvdHRvbTogMTJweDtcbn1cblxuOmhvc3QtY29udGV4dCguaXRlbS1sYWJlbC1zdGFja2VkKSB7XG4gICAgbWFyZ2luLXRvcDogMTJweDtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ },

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

/***/ },

/***/ 64502
/*!*****************************************************!*\
  !*** ./src/core/features/editor/services/editor.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreEditorService: () => (/* binding */ CoreEditorService),
/* harmony export */   CoreEditorServiceProvider: () => (/* binding */ CoreEditorServiceProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;


/**
 * Service with features regarding the rich text editor.
 */
class CoreEditorServiceProvider {
  /**
   * Returns the component of the editor implementation.
   *
   * @returns Promise that resolves with the component class.
   */
  getEditorComponentClass() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const module = yield __webpack_require__.e(/*! import() */ "src_core_features_editor_components_classic-editor_classic-editor_ts").then(__webpack_require__.bind(__webpack_require__, /*! @/core/features/editor/components/classic-editor/classic-editor */ 52462));
      return module.CoreEditorClassicEditorComponent;
    })();
  }
  /**
   * Returns the information to include in the licenses page of the app settings.
   *
   * @returns Promise that resolves with the license information.
   */
  getLicenseInformation() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return [];
    })();
  }
  /**
   * Returns the component to include in the general page of the app settings.
   *
   * @returns Promise that resolves with the component class or undefined.
   */
  getSettingsComponentClass() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return undefined;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreEditorServiceProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreEditorServiceProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: CoreEditorServiceProvider,
    factory: CoreEditorServiceProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreEditorService = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(CoreEditorServiceProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_editor_components_rich-text-editor_rich-text-editor_ts.js.map