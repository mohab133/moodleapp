"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_usertours_components_user-tour_user-tour_ts"],{

/***/ 26247
/*!*************************************************************!*\
  !*** ./src/core/features/usertours/classes/focus-layout.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreUserToursFocusLayout: () => (/* binding */ CoreUserToursFocusLayout)
/* harmony export */ });
/* harmony import */ var _core_utils_style_helpers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/utils/style-helpers */ 1975);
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
 * Helper class to calculate layout styles for the focused area in a User Tour.
 */
class CoreUserToursFocusLayout {
  constructor(target) {
    this.targetBoundingBox = target.getBoundingClientRect();
    this.targetComputedStyle = window.getComputedStyle(target);
    this.calculateStyles();
  }
  /**
   * Calculate styles.
   */
  calculateStyles() {
    this.inlineStyles = (0,_core_utils_style_helpers__WEBPACK_IMPORTED_MODULE_0__.renderInlineStyles)({
      'top': this.targetBoundingBox.top,
      'left': this.targetBoundingBox.left,
      'width': this.targetBoundingBox.width,
      'height': this.targetBoundingBox.height,
      'border-top-left-radius': this.targetComputedStyle.borderTopLeftRadius,
      'border-top-right-radius': this.targetComputedStyle.borderTopRightRadius,
      'border-bottom-left-radius': this.targetComputedStyle.borderBottomLeftRadius,
      'border-bottom-right-radius': this.targetComputedStyle.borderBottomRightRadius
    });
  }
}

/***/ },

/***/ 7504
/*!***************************************************************!*\
  !*** ./src/core/features/usertours/classes/popover-layout.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreUserToursPopoverLayout: () => (/* binding */ CoreUserToursPopoverLayout)
/* harmony export */ });
/* harmony import */ var _core_utils_style_helpers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/utils/style-helpers */ 1975);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/platform */ 18022);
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


const ARROW_HEIGHT = 22;
const ARROW_WIDTH = 35;
const BORDER_RADIUS = 8;
const MARGIN = 16;
/**
 * Helper class to calculate layout styles for the popover wrapper in a User Tour.
 */
class CoreUserToursPopoverLayout {
  constructor(target, side, alignment) {
    this.targetBoundingBox = target.getBoundingClientRect();
    this.side = side;
    this.alignment = alignment;
    this.wrapperArrowStyles = {};
    this.wrapperStyles = {};
    this.calculateStyles();
  }
  /**
   * Calculate styles.
   */
  calculateStyles() {
    const sideHandlers = {
      ["top" /* CoreUserToursSide.Top */]: this.calculateWrapperTopSideStyles,
      ["bottom" /* CoreUserToursSide.Bottom */]: this.calculateWrapperBottomSideStyles,
      ["right" /* CoreUserToursSide.Right */]: this.calculateWrapperRightSideStyles,
      ["left" /* CoreUserToursSide.Left */]: this.calculateWrapperLeftSideStyles,
      ["start" /* CoreUserToursSide.Start */]: _services_platform__WEBPACK_IMPORTED_MODULE_1__.CorePlatform.isRTL ? this.calculateWrapperRightSideStyles : this.calculateWrapperLeftSideStyles,
      ["end" /* CoreUserToursSide.End */]: _services_platform__WEBPACK_IMPORTED_MODULE_1__.CorePlatform.isRTL ? this.calculateWrapperLeftSideStyles : this.calculateWrapperRightSideStyles
    };
    sideHandlers[this.side].call(this);
    this.wrapperInlineStyles = (0,_core_utils_style_helpers__WEBPACK_IMPORTED_MODULE_0__.renderInlineStyles)(this.wrapperStyles);
    this.wrapperArrowInlineStyles = (0,_core_utils_style_helpers__WEBPACK_IMPORTED_MODULE_0__.renderInlineStyles)(this.wrapperArrowStyles);
  }
  /**
   * Calculate wrapper styles for an horizontal alignment.
   */
  calculateWrapperHorizontalAlignmentStyles() {
    const horizontalAlignmentHandlers = {
      ["start" /* CoreUserToursAlignment.Start */]: _services_platform__WEBPACK_IMPORTED_MODULE_1__.CorePlatform.isRTL ? this.calculateWrapperRightAlignmentStyles : this.calculateWrapperLeftAlignmentStyles,
      ["center" /* CoreUserToursAlignment.Center */]: this.calculateWrapperCenterHorizontalAlignmentStyles,
      ["end" /* CoreUserToursAlignment.End */]: _services_platform__WEBPACK_IMPORTED_MODULE_1__.CorePlatform.isRTL ? this.calculateWrapperLeftAlignmentStyles : this.calculateWrapperRightAlignmentStyles
    };
    horizontalAlignmentHandlers[this.alignment].call(this);
  }
  /**
   * Calculate wrapper styles for a vertical alignment.
   */
  calculateWrapperVerticalAlignmentStyles() {
    const verticalAlignmentHandlers = {
      ["start" /* CoreUserToursAlignment.Start */]: this.calculateWrapperTopAlignmentStyles,
      ["center" /* CoreUserToursAlignment.Center */]: this.calculateWrapperCenterVerticalAlignmentStyles,
      ["end" /* CoreUserToursAlignment.End */]: this.calculateWrapperBottomAlignmentStyles
    };
    verticalAlignmentHandlers[this.alignment].call(this);
  }
  /**
   * Calculate wrapper arrow styles for an horizontal orientation.
   */
  calculateWrapperArrowHorizontalStyles() {
    this.wrapperArrowStyles['border-width'] = `${ARROW_WIDTH / 2}px ${ARROW_HEIGHT}px`;
  }
  /**
   * Calculate wrapper arrow styles for a vertical orientation.
   */
  calculateWrapperArrowVerticalStyles() {
    this.wrapperArrowStyles['border-width'] = `${ARROW_HEIGHT}px ${ARROW_WIDTH / 2}px`;
  }
  /**
   * Calculate wrapper styles for a top side placement.
   */
  calculateWrapperTopSideStyles() {
    this.wrapperStyles.bottom = window.innerHeight - this.targetBoundingBox.y + ARROW_HEIGHT + MARGIN;
    this.wrapperArrowStyles.bottom = -ARROW_HEIGHT * 2;
    this.wrapperArrowStyles['border-top-color'] = 'var(--popover-background)';
    this.calculateWrapperArrowVerticalStyles();
    this.calculateWrapperHorizontalAlignmentStyles();
  }
  /**
   * Calculate wrapper styles for a bottom side placement.
   */
  calculateWrapperBottomSideStyles() {
    this.wrapperStyles.top = this.targetBoundingBox.y + this.targetBoundingBox.height + ARROW_HEIGHT + MARGIN;
    this.wrapperArrowStyles.top = -ARROW_HEIGHT * 2;
    this.wrapperArrowStyles['border-bottom-color'] = 'var(--popover-background)';
    this.calculateWrapperArrowVerticalStyles();
    this.calculateWrapperHorizontalAlignmentStyles();
  }
  /**
   * Calculate wrapper styles for a right side placement.
   */
  calculateWrapperRightSideStyles() {
    this.wrapperStyles.left = this.targetBoundingBox.x + this.targetBoundingBox.width + ARROW_HEIGHT + MARGIN;
    this.wrapperArrowStyles.left = -ARROW_HEIGHT * 2;
    this.wrapperArrowStyles['border-right-color'] = 'var(--popover-background)';
    this.calculateWrapperArrowHorizontalStyles();
    this.calculateWrapperVerticalAlignmentStyles();
  }
  /**
   * Calculate wrapper styles for a left side placement.
   */
  calculateWrapperLeftSideStyles() {
    this.wrapperStyles.right = window.innerWidth - this.targetBoundingBox.x + ARROW_HEIGHT + MARGIN;
    this.wrapperArrowStyles.right = -ARROW_HEIGHT * 2;
    this.wrapperArrowStyles['border-left-color'] = 'var(--popover-background)';
    this.calculateWrapperArrowHorizontalStyles();
    this.calculateWrapperVerticalAlignmentStyles();
  }
  /**
   * Calculate wrapper styles for top alignment.
   */
  calculateWrapperTopAlignmentStyles() {
    this.wrapperStyles.top = this.targetBoundingBox.y;
    this.wrapperArrowStyles.top = BORDER_RADIUS;
  }
  /**
   * Calculate wrapper styles for bottom alignment.
   */
  calculateWrapperBottomAlignmentStyles() {
    this.wrapperStyles.bottom = window.innerHeight - this.targetBoundingBox.y - this.targetBoundingBox.height;
    this.wrapperArrowStyles.bottom = BORDER_RADIUS;
  }
  /**
   * Calculate wrapper styles for right alignment.
   */
  calculateWrapperRightAlignmentStyles() {
    this.wrapperStyles.right = window.innerWidth - this.targetBoundingBox.x - this.targetBoundingBox.width;
    this.wrapperArrowStyles.right = BORDER_RADIUS;
  }
  /**
   * Calculate wrapper styles for left alignment.
   */
  calculateWrapperLeftAlignmentStyles() {
    this.wrapperStyles.left = this.targetBoundingBox.x;
    this.wrapperArrowStyles.left = BORDER_RADIUS;
  }
  /**
   * Calculate wrapper styles for center horizontal alignment.
   */
  calculateWrapperCenterHorizontalAlignmentStyles() {
    this.wrapperStyles.left = this.targetBoundingBox.x + this.targetBoundingBox.width / 2;
    this.wrapperStyles.transform = 'translateX(-50%)';
    this.wrapperStyles['transform-origin'] = '0 50%';
    this.wrapperArrowStyles.left = '50%';
    this.wrapperArrowStyles.transform = 'translateX(-50%)';
  }
  /**
   * Calculate wrapper styles for center vertical alignment.
   */
  calculateWrapperCenterVerticalAlignmentStyles() {
    this.wrapperStyles.top = this.targetBoundingBox.y + this.targetBoundingBox.height / 2;
    this.wrapperStyles.transform = 'translateY(-50%)';
    this.wrapperStyles['transform-origin'] = '50% 0';
    this.wrapperArrowStyles.top = '50%';
    this.wrapperArrowStyles.transform = 'translateY(-50%)';
  }
}

/***/ },

/***/ 71803
/*!***********************************************************************!*\
  !*** ./src/core/features/usertours/components/user-tour/user-tour.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreUserToursUserTourComponent: () => (/* binding */ CoreUserToursUserTourComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _classes_promised_value__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/promised-value */ 25124);
/* harmony import */ var _features_usertours_classes_focus_layout__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/usertours/classes/focus-layout */ 26247);
/* harmony import */ var _features_usertours_classes_popover_layout__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/usertours/classes/popover-layout */ 7504);
/* harmony import */ var _features_usertours_services_user_tours__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/usertours/services/user-tours */ 69751);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_directives_registry__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/directives-registry */ 52057);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _directives_collapsible_header__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @directives/collapsible-header */ 68273);
/* harmony import */ var _features_mainmenu_constants__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @features/mainmenu/constants */ 36684);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/core/shared.module */ 3353);

var _staticBlock;














const _c0 = ["wrapper"];
function CoreUserToursUserTourComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElement"](0, "div", 5);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleMap"](ctx_r0.focusStyles());
  }
}
function CoreUserToursUserTourComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElement"](0, "div", 2);
  }
}
function CoreUserToursUserTourComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElement"](0, "span", 6);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleMap"](ctx_r0.popoverWrapperArrowStyles());
  }
}
/**
 * User Tour wrapper component.
 *
 * User Tours content will be rendered within this component according to the configured style.
 */
class CoreUserToursUserTourComponent {
  constructor() {
    this.container = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "container"
    }] : []));
    this.id = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "id"
    }] : []));
    this.component = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "component"
    }] : []));
    this.componentProps = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "componentProps"
    }] : []));
    this.focus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "focus"
    }] : []));
    this.side = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "side"
    }] : []));
    this.alignment = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "alignment"
    }] : []));
    this.beforeDismiss = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.afterDismiss = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.wrapper = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('wrapper', ...(ngDevMode ? [{
      debugName: "wrapper"
    }] : []));
    this.focusStyles = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "focusStyles"
    }] : []));
    this.popoverWrapperStyles = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "popoverWrapperStyles"
    }] : []));
    this.popoverWrapperArrowStyles = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "popoverWrapperArrowStyles"
    }] : []));
    this.popover = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "popover"
    }] : []));
    this.active = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "active"
    }] : []));
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ElementRef).nativeElement;
    this.wrapperTransform = '';
    this.wrapperElement = new _classes_promised_value__WEBPACK_IMPORTED_MODULE_4__.CorePromisedValue();
    this.lastActivatedTime = 0;
    _static_directives_registry__WEBPACK_IMPORTED_MODULE_10__.CoreDirectivesRegistry.register(this.element, this);
    this.element.addEventListener('click', event => this.dismissOnBackOrBackdrop(event.target));
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    const wrapper = this.wrapper();
    if (!wrapper) {
      return;
    }
    this.wrapperElement.resolve(wrapper.nativeElement);
  }
  /**
   * Show User Tour.
   */
  show() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Insert tour component and wait until it's ready.
      const wrapper = yield _this.wrapperElement;
      _this.tour = yield _singletons__WEBPACK_IMPORTED_MODULE_9__.AngularFrameworkDelegate.attachViewToDom(wrapper, _this.component(), _this.componentProps() ?? {});
      if (!_this.tour) {
        return;
      }
      yield _static_wait__WEBPACK_IMPORTED_MODULE_8__.CoreWait.waitForImages(_this.tour);
      // Calculate focus styles or dismiss if the element is gone.
      const focus = _this.focus();
      if (focus && !_static_dom__WEBPACK_IMPORTED_MODULE_11__.CoreDom.isElementVisible(focus)) {
        yield _this.dismiss(false);
        return;
      }
      _this.calculateStyles();
      _this.activate();
      yield _this.playEnterAnimation();
    })();
  }
  /**
   * Hide User Tour temporarily.
   */
  hide() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const wrapper = yield _this2.wrapperElement;
      yield _this2.playLeaveAnimation();
      yield _singletons__WEBPACK_IMPORTED_MODULE_9__.AngularFrameworkDelegate.removeViewFromDom(wrapper, _this2.tour);
      _this2.deactivate();
    })();
  }
  /**
   * Dismiss User Tour.
   *
   * @param acknowledge Whether to confirm that the user has seen the User Tour.
   */
  dismiss() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (acknowledge = true) {
      _this3.beforeDismiss.emit();
      if (_this3.active()) {
        yield _this3.playLeaveAnimation();
      }
      yield _singletons__WEBPACK_IMPORTED_MODULE_9__.AngularFrameworkDelegate.removeViewFromDom(_this3.container(), _this3.element);
      _this3.deactivate();
      acknowledge && (yield _features_usertours_services_user_tours__WEBPACK_IMPORTED_MODULE_7__.CoreUserTours.acknowledge(_this3.id()));
      _this3.afterDismiss.emit();
    }).apply(this, arguments);
  }
  /**
   * Calculate inline styles.
   */
  calculateStyles() {
    const focus = this.focus();
    if (!focus) {
      return;
    }
    // Calculate focus styles.
    const focusLayout = new _features_usertours_classes_focus_layout__WEBPACK_IMPORTED_MODULE_5__.CoreUserToursFocusLayout(focus);
    this.focusStyles.set(focusLayout.inlineStyles);
    // Calculate popup styles.
    const side = this.side();
    const alignment = this.alignment();
    if (!side || !alignment) {
      throw new Error('Cannot create a focused user tour without side and alignment');
    }
    const popoverLayout = new _features_usertours_classes_popover_layout__WEBPACK_IMPORTED_MODULE_6__.CoreUserToursPopoverLayout(focus, side, alignment);
    this.popover.set(true);
    this.popoverWrapperStyles.set(popoverLayout.wrapperInlineStyles);
    this.popoverWrapperArrowStyles.set(popoverLayout.wrapperArrowInlineStyles);
    this.wrapperTransform = `${popoverLayout.wrapperStyles.transform ?? ''}`;
  }
  /**
   * Play animation to show that the User Tour has started.
   */
  playEnterAnimation() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!('animate' in _this4.element)) {
        // Not supported, don't animate.
        return;
      }
      const animations = [_this4.element.animate({
        opacity: ['0', '1']
      }, {
        duration: CoreUserToursUserTourComponent.ANIMATION_DURATION
      }), _this4.wrapperElement.value?.animate({
        transform: [`scale(1.2) ${_this4.wrapperTransform}`, `scale(1) ${_this4.wrapperTransform}`]
      }, {
        duration: CoreUserToursUserTourComponent.ANIMATION_DURATION
      })];
      yield Promise.all(animations.map(animation => animation?.finished));
    })();
  }
  /**
   * Play animation to show that the User Tour has endd.
   */
  playLeaveAnimation() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!('animate' in _this5.element)) {
        // Not supported, don't animate.
        return;
      }
      const animations = [_this5.element.animate({
        opacity: ['1', '0']
      }, {
        duration: CoreUserToursUserTourComponent.ANIMATION_DURATION
      }), _this5.wrapperElement.value?.animate({
        transform: [`scale(1) ${_this5.wrapperTransform}`, `scale(1.2) ${_this5.wrapperTransform}`]
      }, {
        duration: CoreUserToursUserTourComponent.ANIMATION_DURATION
      })];
      yield Promise.all(animations.map(animation => animation?.finished));
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.deactivate();
  }
  /**
   * Activate tour.
   */
  activate() {
    if (this.active()) {
      return;
    }
    this.active.set(true);
    this.lastActivatedTime = Date.now();
    if (!this.backButtonListener) {
      document.addEventListener('ionBackButton', this.backButtonListener = ({
        detail
      }) => detail.register(100 /* BackButtonPriority.USER_TOURS */, () => {
        this.dismissOnBackOrBackdrop();
      }));
    }
    const focus = this.focus();
    if (!focus) {
      return;
    }
    this.collapsibleHeaderListener = this.collapsibleHeaderListener ?? _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.on(_directives_collapsible_header__WEBPACK_IMPORTED_MODULE_13__.COLLAPSIBLE_HEADER_UPDATED, () => this.calculateStyles());
    this.mainMenuListener = this.mainMenuListener ?? _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.on(_features_mainmenu_constants__WEBPACK_IMPORTED_MODULE_14__.MAIN_MENU_VISIBILITY_UPDATED_EVENT, () => this.calculateStyles());
    this.resizeListener = this.resizeListener ?? _static_dom__WEBPACK_IMPORTED_MODULE_11__.CoreDom.onWindowResize(() => this.calculateStyles());
    this.content = this.content ?? _static_dom__WEBPACK_IMPORTED_MODULE_11__.CoreDom.closest(focus, 'ion-content');
    if (!this.scrollListener && this.content) {
      this.content.scrollEvents = true;
      this.content.addEventListener('ionScrollEnd', this.scrollListener = () => {
        this.calculateStyles();
      });
    }
  }
  /**
   * Deactivate tour.
   */
  deactivate() {
    if (!this.active()) {
      return;
    }
    this.active.set(false);
    this.collapsibleHeaderListener?.off();
    this.mainMenuListener?.off();
    this.resizeListener?.off();
    this.backButtonListener && document.removeEventListener('ionBackButton', this.backButtonListener);
    this.backButtonListener = undefined;
    this.collapsibleHeaderListener = undefined;
    this.mainMenuListener = undefined;
    this.resizeListener = undefined;
    if (this.content && this.scrollListener) {
      this.content.removeEventListener('ionScrollEnd', this.scrollListener);
    }
  }
  /**
   * Dismiss the tour because backdrop or back button was clicked.
   *
   * @param target Element clicked (if any).
   */
  dismissOnBackOrBackdrop(target) {
    if (!this.active() || Date.now() - this.lastActivatedTime < CoreUserToursUserTourComponent.BACKDROP_DISMISS_SAFETY_TRESHOLD) {
      // Not active or was recently activated, ignore.
      return;
    }
    if (target && target.closest('.user-tour-wrapper')) {
      // Click on tour wrapper, don't dismiss.
      return;
    }
    this.dismiss(true);
  }
  static #_ = (() => _staticBlock = () => (this.ANIMATION_DURATION = 200, this.BACKDROP_DISMISS_SAFETY_TRESHOLD = 1000, this.ɵfac = function CoreUserToursUserTourComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreUserToursUserTourComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreUserToursUserTourComponent,
    selectors: [["core-user-tours-user-tour"]],
    viewQuery: function CoreUserToursUserTourComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.wrapper, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    hostVars: 6,
    hostBindings: function CoreUserToursUserTourComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("is-active", ctx.active())("is-popover", ctx.popover())("backdrop", true);
      }
    },
    inputs: {
      container: [1, "container"],
      id: [1, "id"],
      component: [1, "component"],
      componentProps: [1, "componentProps"],
      focus: [1, "focus"],
      side: [1, "side"],
      alignment: [1, "alignment"]
    },
    outputs: {
      beforeDismiss: "beforeDismiss",
      afterDismiss: "afterDismiss"
    },
    decls: 5,
    vars: 4,
    consts: [["wrapper", ""], [1, "user-tour-focus", 3, "style"], [1, "user-tour-overlay"], [1, "user-tour-wrapper"], [1, "user-tour-wrapper-arrow", 3, "style"], [1, "user-tour-focus"], [1, "user-tour-wrapper-arrow"]],
    template: function CoreUserToursUserTourComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](0, CoreUserToursUserTourComponent_Conditional_0_Template, 1, 2, "div", 1)(1, CoreUserToursUserTourComponent_Conditional_1_Template, 1, 0, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElementStart"](2, "div", 3, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](4, CoreUserToursUserTourComponent_Conditional_4_Template, 1, 2, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.focusStyles() ? 0 : 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleMap"](ctx.popoverWrapperStyles());
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.popover() ? 4 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_15__.CoreSharedModule],
    styles: ["[_nghost-%COMP%] {\n  --popover-background: var(--ion-overlay-background-color, var(--ion-background-color, #fff));\n  z-index: 105;\n  width: 100%;\n  height: 100%;\n  display: none;\n  color: white;\n}\n[_nghost-%COMP%]   .user-tour-focus[_ngcontent-%COMP%] {\n  position: absolute;\n  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.75);\n}\n[_nghost-%COMP%]   .user-tour-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.75);\n}\n[_nghost-%COMP%]   .user-tour-wrapper[_ngcontent-%COMP%] {\n  position: absolute;\n}\n.is-active[_nghost-%COMP%] {\n  display: block;\n}\n.is-popover[_nghost-%COMP%]   .user-tour-wrapper[_ngcontent-%COMP%] {\n  color: var(--ion-text-color, #000);\n  background: var(--popover-background);\n  width: 70vw;\n  max-width: 400px;\n  padding: 16px;\n  border-radius: 8px;\n}\n.is-popover[_nghost-%COMP%]   .user-tour-wrapper[_ngcontent-%COMP%]   .user-tour-wrapper-arrow[_ngcontent-%COMP%] {\n  position: absolute;\n  border-style: solid;\n  border-color: transparent;\n}\n[_nghost-%COMP%]:not(.is-popover)   .user-tour-wrapper[_ngcontent-%COMP%] {\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n[_nghost-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin-top: 0px;\n}\n\n:root.dark[_nghost-%COMP%], :root.dark   [_nghost-%COMP%] {\n  --popover-background: var(--gray-700);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3VzZXJ0b3Vycy9jb21wb25lbnRzL3VzZXItdG91ci91c2VyLXRvdXIuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLDRGQUFBO0VBRUEsWUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLFlBQUE7QUFBSjtBQUVJO0VBQ0ksa0JBQUE7RUFDQSw0Q0FBQTtBQUFSO0FBR0k7RUFDSSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxPQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSwrQkFBQTtBQURSO0FBSUk7RUFDSSxrQkFBQTtBQUZSO0FBS0k7RUFDSSxjQUFBO0FBSFI7QUFNSTtFQUNJLGtDQUFBO0VBQ0EscUNBQUE7RUFDQSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7QUFKUjtBQU1RO0VBQ0ksa0JBQUE7RUFDQSxtQkFBQTtFQUNBLHlCQUFBO0FBSlo7QUFTSTtFQUNJLE1BQUE7RUFDQSxPQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtBQVBSO0FBVUk7RUFDSSxlQUFBO0FBUlI7O0FBYUE7RUFDSSxxQ0FBQTtBQVZKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIC0tcG9wb3Zlci1iYWNrZ3JvdW5kOiB2YXIoLS1pb24tb3ZlcmxheS1iYWNrZ3JvdW5kLWNvbG9yLCB2YXIoLS1pb24tYmFja2dyb3VuZC1jb2xvciwgI2ZmZikpO1xuXG4gICAgei1pbmRleDogMTA1OyAvLyBNYWluIG1lbnUgaXMgMTAxLlxuICAgIHdpZHRoOiAxMDAlO1xuICAgIGhlaWdodDogMTAwJTtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIGNvbG9yOiB3aGl0ZTtcblxuICAgIC51c2VyLXRvdXItZm9jdXMge1xuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgIGJveC1zaGFkb3c6IDAgMCAwIDk5OTlweCByZ2IoMCAwIDAgLyA3NSUpO1xuICAgIH1cblxuICAgIC51c2VyLXRvdXItb3ZlcmxheSB7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgdG9wOiAwO1xuICAgICAgICBsZWZ0OiAwO1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgICBiYWNrZ3JvdW5kOiByZ2IoMCAwIDAgLyA3NSUpO1xuICAgIH1cblxuICAgIC51c2VyLXRvdXItd3JhcHBlciB7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB9XG5cbiAgICAmLmlzLWFjdGl2ZSB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIH1cblxuICAgICYuaXMtcG9wb3ZlciAudXNlci10b3VyLXdyYXBwZXIge1xuICAgICAgICBjb2xvcjogdmFyKC0taW9uLXRleHQtY29sb3IsICMwMDApO1xuICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1wb3BvdmVyLWJhY2tncm91bmQpO1xuICAgICAgICB3aWR0aDogNzB2dztcbiAgICAgICAgbWF4LXdpZHRoOiA0MDBweDtcbiAgICAgICAgcGFkZGluZzogMTZweDtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogOHB4O1xuXG4gICAgICAgIC51c2VyLXRvdXItd3JhcHBlci1hcnJvdyB7XG4gICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgICBib3JkZXItc3R5bGU6IHNvbGlkO1xuICAgICAgICAgICAgYm9yZGVyLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgICAgICAgfVxuXG4gICAgfVxuXG4gICAgJjpub3QoLmlzLXBvcG92ZXIpIC51c2VyLXRvdXItd3JhcHBlciB7XG4gICAgICAgIHRvcDogMDtcbiAgICAgICAgbGVmdDogMDtcbiAgICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICAgIGhlaWdodDogMTAwJTtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgfVxuXG4gICAgaDEge1xuICAgICAgICBtYXJnaW4tdG9wOiAwcHg7XG4gICAgfVxuXG59XG5cbjpob3N0LWNvbnRleHQoOnJvb3QuZGFyaykge1xuICAgIC0tcG9wb3Zlci1iYWNrZ3JvdW5kOiB2YXIoLS1ncmF5LTcwMCk7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 1975
/*!*****************************************!*\
  !*** ./src/core/utils/style-helpers.ts ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   renderInlineStyles: () => (/* binding */ renderInlineStyles)
/* harmony export */ });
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
 * Render the given styles to be used inline on an element.
 *
 * @param styles Styles.
 * @returns Inline styles.
 */
function renderInlineStyles(styles) {
  return Object.entries(styles).reduce((renderedStyles, [property, value]) => {
    const propertyValue = typeof value === 'string' ? value : `${value}px`;
    return `${property}:${propertyValue};${renderedStyles}`;
  }, '');
}

/***/ }

}]);
//# sourceMappingURL=src_core_features_usertours_components_user-tour_user-tour_ts.js.map