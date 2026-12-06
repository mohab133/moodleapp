"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_fileuploader_components_audio-recorder_audio-recorder_component_ts"],{

/***/ 23667
/*!**************************************************************************************!*\
  !*** ./src/core/features/fileuploader/components/audio-histogram/audio-histogram.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreFileUploaderAudioHistogramComponent: () => (/* binding */ CoreFileUploaderAudioHistogramComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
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




const _c0 = ["canvas"];
class CoreFileUploaderAudioHistogramComponent {
  constructor() {
    this.paused = false;
    this.canvasRef = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)('canvas', ...(ngDevMode ? [{
      debugName: "canvasRef"
    }] : []));
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_4__.ElementRef).nativeElement;
    this.destroyed = false;
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    this.canvas = this.canvasRef()?.nativeElement;
    this.context = this.canvas?.getContext('2d');
    this.buffer = new Uint8Array(this.analyser.fftSize);
    this.updateCanvas(this.element.clientWidth, this.element.clientHeight);
    this.draw();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.destroyed = true;
  }
  /**
   * Draw histogram.
   */
  draw() {
    if (this.destroyed || !this.canvas || !this.context || !this.buffer) {
      return;
    }
    if (this.canvas.width !== this.element.clientWidth || this.canvas.height !== this.element.clientHeight) {
      this.updateCanvas(this.element.clientWidth, this.element.clientHeight);
    }
    const width = this.canvas.width;
    const height = this.canvas.height;
    const barsWidth = CoreFileUploaderAudioHistogramComponent.BARS_WIDTH;
    const barsGutter = CoreFileUploaderAudioHistogramComponent.BARS_GUTTER;
    const chunkLength = Math.floor(this.buffer.length / ((width - barsWidth - 1) / (barsWidth + barsGutter)));
    const barsCount = Math.floor(this.buffer.length / chunkLength);
    // Reset canvas.
    this.context.fillRect(0, 0, width, height);
    // Draw bars.
    const startX = Math.floor((width - (barsWidth + barsGutter) * barsCount - barsWidth - 1) / 2);
    this.context.beginPath();
    if (this.paused) {
      this.drawPausedBars(startX);
    } else {
      this.drawActiveBars(startX);
    }
    this.context.stroke();
    // Schedule next frame.
    requestAnimationFrame(() => this.draw());
  }
  /**
   * Draws bars on the histogram when it is active.
   *
   * @param x Starting x position.
   */
  drawActiveBars(x) {
    if (!this.canvas || !this.context || !this.buffer) {
      return;
    }
    let bufferX = 0;
    const width = this.canvas.width;
    const halfHeight = this.canvas.height / 2;
    const halfMinHeight = CoreFileUploaderAudioHistogramComponent.BARS_MIN_HEIGHT / 2;
    const barsWidth = CoreFileUploaderAudioHistogramComponent.BARS_WIDTH;
    const barsGutter = CoreFileUploaderAudioHistogramComponent.BARS_GUTTER;
    const bufferLength = this.buffer.length;
    const barsBufferWidth = Math.floor(bufferLength / ((width - barsWidth - 1) / (barsWidth + barsGutter)));
    this.analyser.getByteTimeDomainData(this.buffer);
    while (bufferX < bufferLength) {
      let maxLevel = halfMinHeight;
      do {
        maxLevel = Math.max(maxLevel, halfHeight * (1 - this.buffer[bufferX] / 128));
        bufferX++;
      } while (bufferX % barsBufferWidth !== 0 && bufferX < bufferLength);
      this.context.moveTo(x, halfHeight - maxLevel);
      this.context.lineTo(x, halfHeight + maxLevel);
      x += barsWidth + barsGutter;
    }
  }
  /**
   * Draws bars on the histogram when it is paused.
   *
   * @param x Starting x position.
   */
  drawPausedBars(x) {
    if (!this.canvas || !this.context) {
      return;
    }
    const width = this.canvas.width;
    const halfHeight = this.canvas.height / 2;
    const halfMinHeight = CoreFileUploaderAudioHistogramComponent.BARS_MIN_HEIGHT / 2;
    const xStep = CoreFileUploaderAudioHistogramComponent.BARS_WIDTH + CoreFileUploaderAudioHistogramComponent.BARS_GUTTER;
    while (x < width) {
      this.context.moveTo(x, halfHeight - halfMinHeight);
      this.context.lineTo(x, halfHeight + halfMinHeight);
      x += xStep;
    }
  }
  /**
   * Set canvas element dimensions and configure styles.
   *
   * @param width Canvas width.
   * @param height Canvas height.
   */
  updateCanvas(width, height) {
    if (!this.canvas || !this.context) {
      return;
    }
    const styles = getComputedStyle(this.element);
    this.canvas.width = width;
    this.canvas.height = height;
    this.context.fillStyle = styles.getPropertyValue('--background-color');
    this.context.lineCap = 'round';
    this.context.lineWidth = CoreFileUploaderAudioHistogramComponent.BARS_WIDTH;
    this.context.strokeStyle = styles.getPropertyValue('--bars-color');
  }
  static #_ = (() => _staticBlock = () => (this.BARS_WIDTH = 2, this.BARS_MIN_HEIGHT = 4, this.BARS_GUTTER = 4, this.ɵfac = function CoreFileUploaderAudioHistogramComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreFileUploaderAudioHistogramComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: CoreFileUploaderAudioHistogramComponent,
    selectors: [["core-audio-histogram"]],
    viewQuery: function CoreFileUploaderAudioHistogramComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuerySignal"](ctx.canvasRef, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      analyser: "analyser",
      paused: [2, "paused", "paused", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean]
    },
    decls: 2,
    vars: 0,
    consts: [["canvas", ""]],
    template: function CoreFileUploaderAudioHistogramComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElement"](0, "canvas", null, 0);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule],
    styles: ["[_nghost-%COMP%] {\n  --background-color: var(--ion-background-color, #fff);\n  --bars-color: var(--ion-text-color, #000);\n  position: relative;\n}\n[_nghost-%COMP%]   canvas[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2ZpbGV1cGxvYWRlci9jb21wb25lbnRzL2F1ZGlvLWhpc3RvZ3JhbS9hdWRpby1oaXN0b2dyYW0uc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHFEQUFBO0VBQ0EseUNBQUE7RUFFQSxrQkFBQTtBQUFKO0FBRUk7RUFDSSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxPQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7QUFBUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAtLWJhY2tncm91bmQtY29sb3I6IHZhcigtLWlvbi1iYWNrZ3JvdW5kLWNvbG9yLCAjZmZmKTtcbiAgICAtLWJhcnMtY29sb3I6IHZhcigtLWlvbi10ZXh0LWNvbG9yLCAjMDAwKTtcblxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcblxuICAgIGNhbnZhcyB7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgdG9wOiAwO1xuICAgICAgICBsZWZ0OiAwO1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgIH1cblxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"],
    changeDetection: 0
  })))();
}
_staticBlock();

/***/ },

/***/ 49570
/*!**********************************************************************************************!*\
  !*** ./src/core/features/fileuploader/components/audio-recorder/audio-recorder.component.ts ***!
  \**********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreFileUploaderAudioRecorderComponent: () => (/* binding */ CoreFileUploaderAudioRecorderComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_modal_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/modal-component */ 23676);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 43942);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 75797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 19999);
/* harmony import */ var mp3_mediarecorder__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! mp3-mediarecorder */ 53401);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ 70271);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ 86301);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 98764);
/* harmony import */ var _features_fileuploader_utils_worker_messages__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/fileuploader/utils/worker-messages */ 46056);
/* harmony import */ var _classes_errors_captureerror__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @classes/errors/captureerror */ 19751);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _static_path__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/path */ 340);
/* harmony import */ var _features_native_services_native__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/native/services/native */ 246);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _audio_histogram_audio_histogram__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../audio-histogram/audio-histogram */ 23667);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_chrono_chrono__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../components/chrono/chrono */ 32458);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;





















function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 2)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "ion-button", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_0_Template_ion_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.startRecording());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](6, "ion-icon", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](3, 2, "core.fileuploader.startrecordinginstructions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](5, 4, "core.fileuploader.startrecording"));
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "core-audio-histogram", 5);
  }
  if (rf & 2) {
    const status_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("analyser", ctx)("paused", status_r4 !== "recording-ongoing");
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "div", 8);
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-button", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_8_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.pauseRecording());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](2, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 1, "core.fileuploader.pauserecording"));
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.resumeRecording());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](2, "ion-icon", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 1, "core.fileuploader.resumerecording"));
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_1_Template, 1, 2, "core-audio-histogram", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "div", 6)(4, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](5, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_5_Template, 1, 0, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](6, "core-chrono", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](8, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_8_Template, 3, 3, "ion-button", 11)(9, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Conditional_9_Template, 3, 3, "ion-button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "div", 10)(11, "ion-button", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Template_ion_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.stopRecording());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](13, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const status_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"]((tmp_3_0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 8, ctx_r1.histogramAnalyzer$)) ? 1 : -1, tmp_3_0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](status_r4 === "recording-ongoing" ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("recording", status_r4 === "recording-ongoing");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("running", status_r4 === "recording-ongoing")("hours", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](status_r4 === "recording-ongoing" ? 8 : status_r4 === "recording-paused" ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](12, 10, "core.fileuploader.stoprecording"));
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "audio", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](1, "source", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("src", ctx);
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_2_Conditional_1_Template, 2, 1, "audio", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "div", 6)(4, "div", 10)(5, "ion-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_2_Template_ion_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.discardRecording());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](7, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "div", 10)(9, "ion-button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_2_Template_ion_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"]((tmp_3_0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 3, ctx_r1.recordingUrl$)) ? 1 : -1, tmp_3_0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](6, 5, "core.fileuploader.discardrecording"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](11, 7, "core.save"), " ");
  }
}
function CoreFileUploaderAudioRecorderComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](0, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_0_Template, 7, 6, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_1_Template, 14, 12, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](2, CoreFileUploaderAudioRecorderComponent_Conditional_8_Conditional_2_Template, 12, 9, "div", 2);
  }
  if (rf & 2) {
    const status_r4 = ctx;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](status_r4 === "empty" ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](status_r4.startsWith("recording") ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](status_r4 === "done" ? 2 : -1);
  }
}
class CoreFileUploaderAudioRecorderComponent extends _classes_modal_component__WEBPACK_IMPORTED_MODULE_1__.CoreModalComponent {
  constructor() {
    super();
    this.recording = null;
    this.media$ = new rxjs__WEBPACK_IMPORTED_MODULE_5__.BehaviorSubject(null);
    this.recording$ = this.media$.pipe(recorderAudioRecording(), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.shareReplay)(), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.tap)(recording => this.recording = recording));
    this.recordingUrl$ = this.recording$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.map)(recording => recording?.url ?? null));
    this.histogramAnalyzer$ = this.media$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.map)(media => {
      if (!media?.analyser || _services_platform__WEBPACK_IMPORTED_MODULE_2__.CorePlatform.prefersReducedMotion()) {
        return null;
      }
      return media.analyser;
    }));
    this.status$ = (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.combineLatest)([this.media$.pipe(recorderStatus(), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.shareReplay)()), this.recording$]).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.map)(([recordingStatus, recording]) => {
      if (recording) {
        return 'done';
      }
      if (recordingStatus === 'recording') {
        return 'recording-ongoing';
      }
      if (recordingStatus === 'paused') {
        return 'recording-paused';
      }
      return 'empty';
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    const recorder = this.media$.value?.recorder;
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop();
    }
  }
  /**
   * Start recording.
   */
  startRecording() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const media = yield _this.createMedia();
        _this.media$.next(media);
        media.recorder.start();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
      }
    })();
  }
  /**
   * Stop recording.
   */
  stopRecording() {
    try {
      this.media$.value?.recorder.stop();
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
    }
  }
  /**
   * Stop recording.
   */
  pauseRecording() {
    try {
      this.media$.value?.recorder.pause();
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
    }
  }
  /**
   * Stop recording.
   */
  resumeRecording() {
    try {
      this.media$.value?.recorder.resume();
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
    }
  }
  /**
   * Discard recording.
   */
  discardRecording() {
    this.media$.next(null);
  }
  /**
   * Dismiss modal without a result.
   */
  cancel() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.close(new _classes_errors_captureerror__WEBPACK_IMPORTED_MODULE_12__.CoreCaptureError(_classes_errors_captureerror__WEBPACK_IMPORTED_MODULE_12__.CAPTURE_ERROR_NO_MEDIA_FILES));
    })();
  }
  /**
   * Dismiss the modal with the current recording as a result.
   */
  submit() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.recording) {
        return;
      }
      try {
        const fileName = yield _services_file__WEBPACK_IMPORTED_MODULE_13__.CoreFile.getUniqueNameInFolder(_services_file__WEBPACK_IMPORTED_MODULE_13__.CoreFileProvider.TMPFOLDER, 'recording.mp3');
        const filePath = _static_path__WEBPACK_IMPORTED_MODULE_14__.CorePath.concatenatePaths(_services_file__WEBPACK_IMPORTED_MODULE_13__.CoreFileProvider.TMPFOLDER, fileName);
        const fileEntry = yield _services_file__WEBPACK_IMPORTED_MODULE_13__.CoreFile.writeFile(filePath, _this3.recording.blob);
        _this3.close({
          name: fileEntry.name,
          fullPath: _services_file__WEBPACK_IMPORTED_MODULE_13__.CoreFile.getFileEntryURL(fileEntry),
          type: 'audio/mpeg'
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(error);
      }
    })();
  }
  /**
   * Create media instances.
   *
   * @returns Media instances.
   */
  createMedia() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this4.prepareMicrophoneAuthorization();
      const mediaStream = yield navigator.mediaDevices.getUserMedia({
        audio: true
      });
      const audioContext = new window.AudioContext();
      const source = audioContext.createMediaStreamSource(mediaStream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      return {
        analyser,
        recorder: new mp3_mediarecorder__WEBPACK_IMPORTED_MODULE_7__.Mp3MediaRecorder(mediaStream, {
          worker: _this4.startWorker(),
          audioContext
        })
      };
    })();
  }
  /**
   * Make sure that microphone usage has been authorized.
   */
  prepareMicrophoneAuthorization() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const diagnostic = yield _features_native_services_native__WEBPACK_IMPORTED_MODULE_15__.CoreNative.plugin('diagnostic')?.getInstance();
      if (!_services_platform__WEBPACK_IMPORTED_MODULE_2__.CorePlatform.isMobile() || !diagnostic) {
        return;
      }
      const status = yield diagnostic.requestMicrophoneAuthorization();
      switch (status) {
        case diagnostic.permissionStatus.deniedOnce:
        case diagnostic.permissionStatus.deniedAlways:
          throw new Error(_singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant('core.fileuploader.microphonepermissiondenied'));
        case diagnostic.permissionStatus.restricted:
          throw new Error(_singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant('core.fileuploader.microphonepermissionrestricted'));
      }
    })();
  }
  /**
   * Start worker script.
   *
   * @returns Worker.
   */
  startWorker() {
    const worker = new Worker(__webpack_require__.tu(new URL(/* worker import */ __webpack_require__.p + __webpack_require__.u("src_core_features_fileuploader_components_audio-recorder_audio-recorder_worker_ts"), __webpack_require__.b)));
    worker.postMessage((0,_features_fileuploader_utils_worker_messages__WEBPACK_IMPORTED_MODULE_11__.initAudioEncoderMessage)({
      vmsgWasmUrl: `${document.head.baseURI}assets/lib/vmsg/vmsg.wasm`
    }));
    return worker;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreFileUploaderAudioRecorderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreFileUploaderAudioRecorderComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineComponent"]({
    type: CoreFileUploaderAudioRecorderComponent,
    selectors: [["core-fileuploader-audio-recorder"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵInheritDefinitionFeature"]],
    decls: 10,
    vars: 9,
    consts: [["shape", "round", "fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "close"], [1, "core-audio-recorder--wrapper"], ["shape", "round", "color", "danger", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-microphone"], [3, "analyser", "paused"], [1, "core-audio-recorder--controls"], [1, "core-audio-recorder--control", "chrono"], [1, "core-audio-recorder--recording-marker"], [3, "running", "hours"], [1, "core-audio-recorder--control"], ["shape", "round", "fill", "clear", 3, "ariaLabel"], ["shape", "round", "fill", "clear", "color", "danger", 3, "ariaLabel"], ["slot", "icon-only", "name", "fas-check", "aria-hidden", "true"], ["slot", "icon-only", "name", "fas-circle-pause"], ["shape", "round", "fill", "clear", "color", "danger", 3, "click", "ariaLabel"], ["controls", "", "controlsList", "nodownload"], ["slot", "icon-only", "name", "fas-trash"], [3, "click"], [3, "src"]],
    template: function CoreFileUploaderAudioRecorderComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "header")(1, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "ion-button", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function CoreFileUploaderAudioRecorderComponent_Template_ion_button_click_4_listener() {
          return ctx.cancel();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](6, "ion-icon", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](7, "hr");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](8, CoreFileUploaderAudioRecorderComponent_Conditional_8_Template, 3, 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](9, "async");
      }
      if (rf & 2) {
        let tmp_2_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](3, 3, "core.fileuploader.audiotitle"));
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](5, 5, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"]((tmp_2_0 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](9, 7, ctx.status$)) ? 8 : -1, tmp_2_0);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_16__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonIcon, _components_chrono_chrono__WEBPACK_IMPORTED_MODULE_22__.CoreChronoComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_23__.CoreFaIconDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__.CoreUpdateNonReactiveAttributesDirective, _audio_histogram_audio_histogram__WEBPACK_IMPORTED_MODULE_17__.CoreFileUploaderAudioHistogramComponent, _angular_common__WEBPACK_IMPORTED_MODULE_25__.AsyncPipe, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  color: var(--ion-text-color, #000);\n}\n[_nghost-%COMP%]   header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n[_nghost-%COMP%]   header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font: var(--mdl-typography-body-font-lg);\n  letter-spacing: 0.15px;\n}\n[_nghost-%COMP%]   header[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  --padding-start: 0;\n  --padding-end: 0;\n  --icon-size: 1.8em;\n  margin: calc((var(--icon-size) - var(--a11y-sizing-minTargetSize)) / 2);\n}\n[_nghost-%COMP%]   hr[_ngcontent-%COMP%] {\n  background: var(--gray-300);\n  margin: 16px 0;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font: var(--mdl-typography-body-font-md);\n  letter-spacing: 0.25px;\n  text-align: center;\n  opacity: 0.6;\n  margin-top: 0;\n  margin-bottom: 16px;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   ion-button[shape=round][_ngcontent-%COMP%] {\n  --border-radius: 99px;\n  --padding-start: 16px;\n  --padding-end: 16px;\n  --padding-top: 16px;\n  --padding-bottom: 16px;\n  height: max-content;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   core-audio-histogram[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 35px;\n  display: block;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   audio[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 16px;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%]   .core-audio-recorder--control[_ngcontent-%COMP%] {\n  width: 33%;\n  text-align: center;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%]   .core-audio-recorder--control[_ngcontent-%COMP%]:first-child {\n  text-align: start;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%]   .core-audio-recorder--control[_ngcontent-%COMP%]:last-child {\n  text-align: end;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%]   .core-audio-recorder--control.chrono[_ngcontent-%COMP%] {\n  padding: 0 16px;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: flex-start;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%]   .core-audio-recorder--control[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  margin: 0;\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%]   .core-audio-recorder--control[_ngcontent-%COMP%]   .core-audio-recorder--recording-marker[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  margin-inline-end: 4px;\n  border-radius: 4px;\n  background: var(--danger);\n}\n[_nghost-%COMP%]   .core-audio-recorder--wrapper[_ngcontent-%COMP%]   .core-audio-recorder--controls[_ngcontent-%COMP%]   .core-audio-recorder--control[_ngcontent-%COMP%]   core-chrono.recording[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2ZpbGV1cGxvYWRlci9jb21wb25lbnRzL2F1ZGlvLXJlY29yZGVyL2F1ZGlvLXJlY29yZGVyLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxrQ0FBQTtBQUNKO0FBQ0k7RUFDSSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxtQkFBQTtBQUNSO0FBQ1E7RUFDSSxTQUFBO0VBQ0Esd0NBQUE7RUFDQSxzQkFBQTtBQUNaO0FBRVE7RUFDSSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0Esa0JBQUE7RUFHQSx1RUFBQTtBQUZaO0FBT0k7RUFDSSwyQkFBQTtFQUNBLGNBQUE7QUFMUjtBQVFJO0VBQ0ksYUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7QUFOUjtBQVFRO0VBQ0ksd0NBQUE7RUFDQSxzQkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtBQU5aO0FBU1E7RUFDSSxxQkFBQTtFQUNBLHFCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLHNCQUFBO0VBRUEsbUJBQUE7QUFSWjtBQVdRO0VBQ0ksV0FBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0FBVFo7QUFZUTtFQUNJLFdBQUE7RUFDQSxtQkFBQTtBQVZaO0FBYVE7RUFDSSxXQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSw4QkFBQTtBQVhaO0FBYVk7RUFDSSxVQUFBO0VBQ0Esa0JBQUE7QUFYaEI7QUFhZ0I7RUFDSSxpQkFBQTtBQVhwQjtBQWNnQjtFQUNJLGVBQUE7QUFacEI7QUFlZ0I7RUFDSSxlQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSwyQkFBQTtBQWJwQjtBQWdCZ0I7RUFDSSxTQUFBO0FBZHBCO0FBaUJnQjtFQUNJLFVBQUE7RUFDQSxXQUFBO0VBQ0Esc0JBQUE7RUFDQSxrQkFBQTtFQUNBLHlCQUFBO0FBZnBCO0FBa0JnQjtFQUNJLG9CQUFBO0FBaEJwQiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICBjb2xvcjogdmFyKC0taW9uLXRleHQtY29sb3IsICMwMDApO1xuXG4gICAgaGVhZGVyIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuXG4gICAgICAgIGgxIHtcbiAgICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICAgIGZvbnQ6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWJvZHktZm9udC1sZyk7XG4gICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogMC4xNXB4O1xuICAgICAgICB9XG5cbiAgICAgICAgaW9uLWJ1dHRvbiB7XG4gICAgICAgICAgICAtLXBhZGRpbmctc3RhcnQ6IDA7XG4gICAgICAgICAgICAtLXBhZGRpbmctZW5kOiAwO1xuICAgICAgICAgICAgLS1pY29uLXNpemU6IDEuOGVtO1xuXG4gICAgICAgICAgICAvLyBPZmZzZXQgcGFkZGluZyBmb3IgdmlzdWFsIGFsaWdubWVudC5cbiAgICAgICAgICAgIG1hcmdpbjogY2FsYygodmFyKC0taWNvbi1zaXplKSAtIHZhcigtLWExMXktc2l6aW5nLW1pblRhcmdldFNpemUpKSAvIDIpO1xuICAgICAgICB9XG5cbiAgICB9XG5cbiAgICBociB7XG4gICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWdyYXktMzAwKTtcbiAgICAgICAgbWFyZ2luOiAxNnB4IDA7XG4gICAgfVxuXG4gICAgLmNvcmUtYXVkaW8tcmVjb3JkZXItLXdyYXBwZXIge1xuICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuXG4gICAgICAgIHAge1xuICAgICAgICAgICAgZm9udDogdmFyKC0tbWRsLXR5cG9ncmFwaHktYm9keS1mb250LW1kKTtcbiAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiAwLjI1cHg7XG4gICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgICAgICBvcGFjaXR5OiAwLjY7XG4gICAgICAgICAgICBtYXJnaW4tdG9wOiAwO1xuICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMTZweDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlvbi1idXR0b25bc2hhcGU9XCJyb3VuZFwiXSB7XG4gICAgICAgICAgICAtLWJvcmRlci1yYWRpdXM6IDk5cHg7XG4gICAgICAgICAgICAtLXBhZGRpbmctc3RhcnQ6IDE2cHg7XG4gICAgICAgICAgICAtLXBhZGRpbmctZW5kOiAxNnB4O1xuICAgICAgICAgICAgLS1wYWRkaW5nLXRvcDogMTZweDtcbiAgICAgICAgICAgIC0tcGFkZGluZy1ib3R0b206IDE2cHg7XG5cbiAgICAgICAgICAgIGhlaWdodDogbWF4LWNvbnRlbnQ7XG4gICAgICAgIH1cblxuICAgICAgICBjb3JlLWF1ZGlvLWhpc3RvZ3JhbSB7XG4gICAgICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgICAgIGhlaWdodDogMzVweDtcbiAgICAgICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgICB9XG5cbiAgICAgICAgYXVkaW8ge1xuICAgICAgICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICAgICAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xuICAgICAgICB9XG5cbiAgICAgICAgLmNvcmUtYXVkaW8tcmVjb3JkZXItLWNvbnRyb2xzIHtcbiAgICAgICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuXG4gICAgICAgICAgICAuY29yZS1hdWRpby1yZWNvcmRlci0tY29udHJvbCB7XG4gICAgICAgICAgICAgICAgd2lkdGg6IDMzJTtcbiAgICAgICAgICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG5cbiAgICAgICAgICAgICAgICAmOmZpcnN0LWNoaWxkIHtcbiAgICAgICAgICAgICAgICAgICAgdGV4dC1hbGlnbjogc3RhcnQ7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgJjpsYXN0LWNoaWxkIHtcbiAgICAgICAgICAgICAgICAgICAgdGV4dC1hbGlnbjogZW5kO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICYuY2hyb25vIHtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMCAxNnB4O1xuICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgICAgICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtc3RhcnQ7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaW9uLWJ1dHRvbiB7XG4gICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAuY29yZS1hdWRpby1yZWNvcmRlci0tcmVjb3JkaW5nLW1hcmtlciB7XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiA4cHg7XG4gICAgICAgICAgICAgICAgICAgIGhlaWdodDogOHB4O1xuICAgICAgICAgICAgICAgICAgICBtYXJnaW4taW5saW5lLWVuZDogNHB4O1xuICAgICAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWRhbmdlcik7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgY29yZS1jaHJvbm8ucmVjb3JkaW5nIHtcbiAgICAgICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLWRhbmdlcik7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfVxuXG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"],
    changeDetection: 0
  })))();
}
/**
 * Observable operator that listens to a recorder and emits a recording file.
 *
 * @returns Operator.
 */
_staticBlock();
function recorderAudioRecording() {
  return source => new rxjs__WEBPACK_IMPORTED_MODULE_4__.Observable(subscriber => {
    let audioChunks = [];
    let previousRecorder;
    const onDataAvailable = event => audioChunks.push(event.data);
    const onError = event => _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_18__.CoreAlerts.showError(event.error);
    const onStop = () => {
      const blob = new Blob(audioChunks, {
        type: 'audio/mpeg'
      });
      subscriber.next({
        url: URL.createObjectURL(blob),
        blob
      });
    };
    const subscription = source.subscribe(media => {
      if (previousRecorder) {
        previousRecorder.ondataavailable = null;
        previousRecorder.onerror = null;
        previousRecorder.onstop = null;
      }
      if (media?.recorder) {
        media.recorder.ondataavailable = onDataAvailable;
        media.recorder.onerror = onError;
        media.recorder.onstop = onStop;
      }
      audioChunks = [];
      previousRecorder = media?.recorder;
      subscriber.next(null);
    });
    subscriber.next(null);
    return () => {
      subscription.unsubscribe();
      if (previousRecorder) {
        previousRecorder.ondataavailable = null;
        previousRecorder.onerror = null;
        previousRecorder.onstop = null;
      }
    };
  });
}
/**
 * Observable operator that listens to a recorder and emits its recording status.
 *
 * @returns Operator.
 */
function recorderStatus() {
  return source => new rxjs__WEBPACK_IMPORTED_MODULE_4__.Observable(subscriber => {
    let previousRecorder;
    const onStart = () => subscriber.next('recording');
    const onPause = () => subscriber.next('paused');
    const onResume = () => subscriber.next('recording');
    const onStop = () => subscriber.next('inactive');
    const subscription = source.subscribe(media => {
      if (previousRecorder) {
        previousRecorder.onstart = null;
        previousRecorder.onpause = null;
        previousRecorder.onresume = null;
        previousRecorder.onstop = null;
      }
      if (media?.recorder) {
        media.recorder.onstart = onStart;
        media.recorder.onpause = onPause;
        media.recorder.onresume = onResume;
        media.recorder.onstop = onStop;
      }
      previousRecorder = media?.recorder;
      subscriber.next(media?.recorder?.state ?? 'inactive');
    });
    subscriber.next('inactive');
    return () => {
      subscription.unsubscribe();
      if (previousRecorder) {
        previousRecorder.onstart = null;
        previousRecorder.onpause = null;
        previousRecorder.onresume = null;
        previousRecorder.onstop = null;
      }
    };
  });
}

/***/ },

/***/ 53401
/*!*********************************************************!*\
  !*** ./node_modules/mp3-mediarecorder/dist/index.es.js ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Mp3MediaRecorder: () => (/* binding */ Mp3MediaRecorder)
/* harmony export */ });
/**
 * Assert a condition.
 * @param condition The condition that it should satisfy.
 * @param message The error message.
 * @param args The arguments for replacing placeholders in the message.
 */
function assertType(condition, message, ...args) {
  if (!condition) {
    throw new TypeError(format(message, args));
  }
}
/**
 * Convert a text and arguments to one string.
 * @param message The formating text
 * @param args The arguments.
 */
function format(message, args) {
  let i = 0;
  return message.replace(/%[os]/gu, () => anyToString(args[i++]));
}
/**
 * Convert a value to a string representation.
 * @param x The value to get the string representation.
 */
function anyToString(x) {
  if (typeof x !== "object" || x === null) {
    return String(x);
  }
  return Object.prototype.toString.call(x);
}
let currentErrorHandler;
/**
 * Print a error message.
 * @param maybeError The error object.
 */
function reportError(maybeError) {
  try {
    const error = maybeError instanceof Error ? maybeError : new Error(anyToString(maybeError));
    // Call the user-defined error handler if exists.
    if (currentErrorHandler) ;
    // Dispatch an `error` event if this is on a browser.
    if (typeof dispatchEvent === "function" && typeof ErrorEvent === "function") {
      dispatchEvent(new ErrorEvent("error", {
        error,
        message: error.message
      }));
    }
    // Emit an `uncaughtException` event if this is on Node.js.
    //istanbul ignore else
    else if (typeof process !== "undefined" && typeof process.emit === "function") {
      process.emit("uncaughtException", error);
      return;
    }
    // Otherwise, print the error.
    console.error(error);
  } catch (_a) {
    // ignore.
  }
}

/**
 * The global object.
 */
//istanbul ignore next
const Global = typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : typeof globalThis !== "undefined" ? globalThis : undefined;
let currentWarnHandler;
/**
 * The warning information.
 */
class Warning {
  constructor(code, message) {
    this.code = code;
    this.message = message;
  }
  /**
   * Report this warning.
   * @param args The arguments of the warning.
   */
  warn(...args) {
    var _a;
    try {
      // Call the user-defined warning handler if exists.
      if (currentWarnHandler) ;
      // Otherwise, print the warning.
      const stack = ((_a = new Error().stack) !== null && _a !== void 0 ? _a : "").replace(/^(?:.+?\n){2}/gu, "\n");
      console.warn(this.message, ...args, stack);
    } catch (_b) {
      // Ignore.
    }
  }
}
const InitEventWasCalledWhileDispatching = new Warning("W01", "Unable to initialize event under dispatching.");
const FalsyWasAssignedToCancelBubble = new Warning("W02", "Assigning any falsy value to 'cancelBubble' property has no effect.");
const TruthyWasAssignedToReturnValue = new Warning("W03", "Assigning any truthy value to 'returnValue' property has no effect.");
const NonCancelableEventWasCanceled = new Warning("W04", "Unable to preventDefault on non-cancelable events.");
const CanceledInPassiveListener = new Warning("W05", "Unable to preventDefault inside passive event listener invocation.");
const EventListenerWasDuplicated = new Warning("W06", "An event listener wasn't added because it has been added already: %o, %o");
const OptionWasIgnored = new Warning("W07", "The %o option value was abandoned because the event listener wasn't added as duplicated.");
const InvalidEventListener = new Warning("W08", "The 'callback' argument must be a function or an object that has 'handleEvent' method: %o");
const InvalidAttributeHandler = new Warning("W09", "Event attribute handler must be a function: %o");

/*eslint-disable class-methods-use-this */
/**
 * An implementation of `Event` interface, that wraps a given event object.
 * `EventTarget` shim can control the internal state of this `Event` objects.
 * @see https://dom.spec.whatwg.org/#event
 */
class Event$1 {
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-none
   */
  static get NONE() {
    return NONE;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-capturing_phase
   */
  static get CAPTURING_PHASE() {
    return CAPTURING_PHASE;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-at_target
   */
  static get AT_TARGET() {
    return AT_TARGET;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-bubbling_phase
   */
  static get BUBBLING_PHASE() {
    return BUBBLING_PHASE;
  }
  /**
   * Initialize this event instance.
   * @param type The type of this event.
   * @param eventInitDict Options to initialize.
   * @see https://dom.spec.whatwg.org/#dom-event-event
   */
  constructor(type, eventInitDict) {
    Object.defineProperty(this, "isTrusted", {
      value: false,
      enumerable: true
    });
    const opts = eventInitDict !== null && eventInitDict !== void 0 ? eventInitDict : {};
    internalDataMap.set(this, {
      type: String(type),
      bubbles: Boolean(opts.bubbles),
      cancelable: Boolean(opts.cancelable),
      composed: Boolean(opts.composed),
      target: null,
      currentTarget: null,
      stopPropagationFlag: false,
      stopImmediatePropagationFlag: false,
      canceledFlag: false,
      inPassiveListenerFlag: false,
      dispatchFlag: false,
      timeStamp: Date.now()
    });
  }
  /**
   * The type of this event.
   * @see https://dom.spec.whatwg.org/#dom-event-type
   */
  get type() {
    return $(this).type;
  }
  /**
   * The event target of the current dispatching.
   * @see https://dom.spec.whatwg.org/#dom-event-target
   */
  get target() {
    return $(this).target;
  }
  /**
   * The event target of the current dispatching.
   * @deprecated Use the `target` property instead.
   * @see https://dom.spec.whatwg.org/#dom-event-srcelement
   */
  get srcElement() {
    return $(this).target;
  }
  /**
   * The event target of the current dispatching.
   * @see https://dom.spec.whatwg.org/#dom-event-currenttarget
   */
  get currentTarget() {
    return $(this).currentTarget;
  }
  /**
   * The event target of the current dispatching.
   * This doesn't support node tree.
   * @see https://dom.spec.whatwg.org/#dom-event-composedpath
   */
  composedPath() {
    const currentTarget = $(this).currentTarget;
    if (currentTarget) {
      return [currentTarget];
    }
    return [];
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-none
   */
  get NONE() {
    return NONE;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-capturing_phase
   */
  get CAPTURING_PHASE() {
    return CAPTURING_PHASE;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-at_target
   */
  get AT_TARGET() {
    return AT_TARGET;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-bubbling_phase
   */
  get BUBBLING_PHASE() {
    return BUBBLING_PHASE;
  }
  /**
   * The current event phase.
   * @see https://dom.spec.whatwg.org/#dom-event-eventphase
   */
  get eventPhase() {
    return $(this).dispatchFlag ? 2 : 0;
  }
  /**
   * Stop event bubbling.
   * Because this shim doesn't support node tree, this merely changes the `cancelBubble` property value.
   * @see https://dom.spec.whatwg.org/#dom-event-stoppropagation
   */
  stopPropagation() {
    $(this).stopPropagationFlag = true;
  }
  /**
   * `true` if event bubbling was stopped.
   * @deprecated
   * @see https://dom.spec.whatwg.org/#dom-event-cancelbubble
   */
  get cancelBubble() {
    return $(this).stopPropagationFlag;
  }
  /**
   * Stop event bubbling if `true` is set.
   * @deprecated Use the `stopPropagation()` method instead.
   * @see https://dom.spec.whatwg.org/#dom-event-cancelbubble
   */
  set cancelBubble(value) {
    if (value) {
      $(this).stopPropagationFlag = true;
    } else {
      FalsyWasAssignedToCancelBubble.warn();
    }
  }
  /**
   * Stop event bubbling and subsequent event listener callings.
   * @see https://dom.spec.whatwg.org/#dom-event-stopimmediatepropagation
   */
  stopImmediatePropagation() {
    const data = $(this);
    data.stopPropagationFlag = data.stopImmediatePropagationFlag = true;
  }
  /**
   * `true` if this event will bubble.
   * @see https://dom.spec.whatwg.org/#dom-event-bubbles
   */
  get bubbles() {
    return $(this).bubbles;
  }
  /**
   * `true` if this event can be canceled by the `preventDefault()` method.
   * @see https://dom.spec.whatwg.org/#dom-event-cancelable
   */
  get cancelable() {
    return $(this).cancelable;
  }
  /**
   * `true` if the default behavior will act.
   * @deprecated Use the `defaultPrevented` proeprty instead.
   * @see https://dom.spec.whatwg.org/#dom-event-returnvalue
   */
  get returnValue() {
    return !$(this).canceledFlag;
  }
  /**
   * Cancel the default behavior if `false` is set.
   * @deprecated Use the `preventDefault()` method instead.
   * @see https://dom.spec.whatwg.org/#dom-event-returnvalue
   */
  set returnValue(value) {
    if (!value) {
      setCancelFlag($(this));
    } else {
      TruthyWasAssignedToReturnValue.warn();
    }
  }
  /**
   * Cancel the default behavior.
   * @see https://dom.spec.whatwg.org/#dom-event-preventdefault
   */
  preventDefault() {
    setCancelFlag($(this));
  }
  /**
   * `true` if the default behavior was canceled.
   * @see https://dom.spec.whatwg.org/#dom-event-defaultprevented
   */
  get defaultPrevented() {
    return $(this).canceledFlag;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-composed
   */
  get composed() {
    return $(this).composed;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-istrusted
   */
  //istanbul ignore next
  get isTrusted() {
    return false;
  }
  /**
   * @see https://dom.spec.whatwg.org/#dom-event-timestamp
   */
  get timeStamp() {
    return $(this).timeStamp;
  }
  /**
   * @deprecated Don't use this method. The constructor did initialization.
   */
  initEvent(type, bubbles = false, cancelable = false) {
    const data = $(this);
    if (data.dispatchFlag) {
      InitEventWasCalledWhileDispatching.warn();
      return;
    }
    internalDataMap.set(this, {
      ...data,
      type: String(type),
      bubbles: Boolean(bubbles),
      cancelable: Boolean(cancelable),
      target: null,
      currentTarget: null,
      stopPropagationFlag: false,
      stopImmediatePropagationFlag: false,
      canceledFlag: false
    });
  }
}
//------------------------------------------------------------------------------
// Helpers
//------------------------------------------------------------------------------
const NONE = 0;
const CAPTURING_PHASE = 1;
const AT_TARGET = 2;
const BUBBLING_PHASE = 3;
/**
 * Private data for event wrappers.
 */
const internalDataMap = new WeakMap();
/**
 * Get private data.
 * @param event The event object to get private data.
 * @param name The variable name to report.
 * @returns The private data of the event.
 */
function $(event, name = "this") {
  const retv = internalDataMap.get(event);
  assertType(retv != null, "'%s' must be an object that Event constructor created, but got another one: %o", name, event);
  return retv;
}
/**
 * https://dom.spec.whatwg.org/#set-the-canceled-flag
 * @param data private data.
 */
function setCancelFlag(data) {
  if (data.inPassiveListenerFlag) {
    CanceledInPassiveListener.warn();
    return;
  }
  if (!data.cancelable) {
    NonCancelableEventWasCanceled.warn();
    return;
  }
  data.canceledFlag = true;
}
// Set enumerable
Object.defineProperty(Event$1, "NONE", {
  enumerable: true
});
Object.defineProperty(Event$1, "CAPTURING_PHASE", {
  enumerable: true
});
Object.defineProperty(Event$1, "AT_TARGET", {
  enumerable: true
});
Object.defineProperty(Event$1, "BUBBLING_PHASE", {
  enumerable: true
});
const keys = Object.getOwnPropertyNames(Event$1.prototype);
for (let i = 0; i < keys.length; ++i) {
  if (keys[i] === "constructor") {
    continue;
  }
  Object.defineProperty(Event$1.prototype, keys[i], {
    enumerable: true
  });
}
// Ensure `event instanceof window.Event` is `true`.
if (typeof Global !== "undefined" && typeof Global.Event !== "undefined") {
  Object.setPrototypeOf(Event$1.prototype, Global.Event.prototype);
}

/**
 * Create a new InvalidStateError instance.
 * @param message The error message.
 */
function createInvalidStateError(message) {
  if (Global.DOMException) {
    return new Global.DOMException(message, "InvalidStateError");
  }
  if (DOMException == null) {
    DOMException = class DOMException extends Error {
      constructor(msg) {
        super(msg);
        if (Error.captureStackTrace) {
          Error.captureStackTrace(this, DOMException);
        }
      }
      // eslint-disable-next-line class-methods-use-this
      get code() {
        return 11;
      }
      // eslint-disable-next-line class-methods-use-this
      get name() {
        return "InvalidStateError";
      }
    };
    Object.defineProperties(DOMException.prototype, {
      code: {
        enumerable: true
      },
      name: {
        enumerable: true
      }
    });
    defineErrorCodeProperties(DOMException);
    defineErrorCodeProperties(DOMException.prototype);
  }
  return new DOMException(message);
}
//------------------------------------------------------------------------------
// Helpers
//------------------------------------------------------------------------------
let DOMException;
const ErrorCodeMap = {
  INDEX_SIZE_ERR: 1,
  DOMSTRING_SIZE_ERR: 2,
  HIERARCHY_REQUEST_ERR: 3,
  WRONG_DOCUMENT_ERR: 4,
  INVALID_CHARACTER_ERR: 5,
  NO_DATA_ALLOWED_ERR: 6,
  NO_MODIFICATION_ALLOWED_ERR: 7,
  NOT_FOUND_ERR: 8,
  NOT_SUPPORTED_ERR: 9,
  INUSE_ATTRIBUTE_ERR: 10,
  INVALID_STATE_ERR: 11,
  SYNTAX_ERR: 12,
  INVALID_MODIFICATION_ERR: 13,
  NAMESPACE_ERR: 14,
  INVALID_ACCESS_ERR: 15,
  VALIDATION_ERR: 16,
  TYPE_MISMATCH_ERR: 17,
  SECURITY_ERR: 18,
  NETWORK_ERR: 19,
  ABORT_ERR: 20,
  URL_MISMATCH_ERR: 21,
  QUOTA_EXCEEDED_ERR: 22,
  TIMEOUT_ERR: 23,
  INVALID_NODE_TYPE_ERR: 24,
  DATA_CLONE_ERR: 25
};
function defineErrorCodeProperties(obj) {
  const keys = Object.keys(ErrorCodeMap);
  for (let i = 0; i < keys.length; ++i) {
    const key = keys[i];
    const value = ErrorCodeMap[key];
    Object.defineProperty(obj, key, {
      get() {
        return value;
      },
      configurable: true,
      enumerable: true
    });
  }
}

/**
 * An implementation of `Event` interface, that wraps a given event object.
 * This class controls the internal state of `Event`.
 * @see https://dom.spec.whatwg.org/#interface-event
 */
class EventWrapper extends Event$1 {
  /**
   * Wrap a given event object to control states.
   * @param event The event-like object to wrap.
   */
  static wrap(event) {
    return new (getWrapperClassOf(event))(event);
  }
  constructor(event) {
    super(event.type, {
      bubbles: event.bubbles,
      cancelable: event.cancelable,
      composed: event.composed
    });
    if (event.cancelBubble) {
      super.stopPropagation();
    }
    if (event.defaultPrevented) {
      super.preventDefault();
    }
    internalDataMap$1.set(this, {
      original: event
    });
    // Define accessors
    const keys = Object.keys(event);
    for (let i = 0; i < keys.length; ++i) {
      const key = keys[i];
      if (!(key in this)) {
        Object.defineProperty(this, key, defineRedirectDescriptor(event, key));
      }
    }
  }
  stopPropagation() {
    super.stopPropagation();
    const {
      original
    } = $$1(this);
    if ("stopPropagation" in original) {
      original.stopPropagation();
    }
  }
  get cancelBubble() {
    return super.cancelBubble;
  }
  set cancelBubble(value) {
    super.cancelBubble = value;
    const {
      original
    } = $$1(this);
    if ("cancelBubble" in original) {
      original.cancelBubble = value;
    }
  }
  stopImmediatePropagation() {
    super.stopImmediatePropagation();
    const {
      original
    } = $$1(this);
    if ("stopImmediatePropagation" in original) {
      original.stopImmediatePropagation();
    }
  }
  get returnValue() {
    return super.returnValue;
  }
  set returnValue(value) {
    super.returnValue = value;
    const {
      original
    } = $$1(this);
    if ("returnValue" in original) {
      original.returnValue = value;
    }
  }
  preventDefault() {
    super.preventDefault();
    const {
      original
    } = $$1(this);
    if ("preventDefault" in original) {
      original.preventDefault();
    }
  }
  get timeStamp() {
    const {
      original
    } = $$1(this);
    if ("timeStamp" in original) {
      return original.timeStamp;
    }
    return super.timeStamp;
  }
}
/**
 * Private data for event wrappers.
 */
const internalDataMap$1 = new WeakMap();
/**
 * Get private data.
 * @param event The event object to get private data.
 * @returns The private data of the event.
 */
function $$1(event) {
  const retv = internalDataMap$1.get(event);
  assertType(retv != null, "'this' is expected an Event object, but got", event);
  return retv;
}
/**
 * Cache for wrapper classes.
 * @type {WeakMap<Object, Function>}
 * @private
 */
const wrapperClassCache = new WeakMap();
// Make association for wrappers.
wrapperClassCache.set(Object.prototype, EventWrapper);
if (typeof Global !== "undefined" && typeof Global.Event !== "undefined") {
  wrapperClassCache.set(Global.Event.prototype, EventWrapper);
}
/**
 * Get the wrapper class of a given prototype.
 * @param originalEvent The event object to wrap.
 */
function getWrapperClassOf(originalEvent) {
  const prototype = Object.getPrototypeOf(originalEvent);
  if (prototype == null) {
    return EventWrapper;
  }
  let wrapper = wrapperClassCache.get(prototype);
  if (wrapper == null) {
    wrapper = defineWrapper(getWrapperClassOf(prototype), prototype);
    wrapperClassCache.set(prototype, wrapper);
  }
  return wrapper;
}
/**
 * Define new wrapper class.
 * @param BaseEventWrapper The base wrapper class.
 * @param originalPrototype The prototype of the original event.
 */
function defineWrapper(BaseEventWrapper, originalPrototype) {
  class CustomEventWrapper extends BaseEventWrapper {}
  const keys = Object.keys(originalPrototype);
  for (let i = 0; i < keys.length; ++i) {
    Object.defineProperty(CustomEventWrapper.prototype, keys[i], defineRedirectDescriptor(originalPrototype, keys[i]));
  }
  return CustomEventWrapper;
}
/**
 * Get the property descriptor to redirect a given property.
 */
function defineRedirectDescriptor(obj, key) {
  const d = Object.getOwnPropertyDescriptor(obj, key);
  return {
    get() {
      const original = $$1(this).original;
      const value = original[key];
      if (typeof value === "function") {
        return value.bind(original);
      }
      return value;
    },
    set(value) {
      const original = $$1(this).original;
      original[key] = value;
    },
    configurable: d.configurable,
    enumerable: d.enumerable
  };
}

/**
 * Create a new listener.
 * @param callback The callback function.
 * @param capture The capture flag.
 * @param passive The passive flag.
 * @param once The once flag.
 * @param signal The abort signal.
 * @param signalListener The abort event listener for the abort signal.
 */
function createListener(callback, capture, passive, once, signal, signalListener) {
  return {
    callback,
    flags: (capture ? 1 /* Capture */ : 0) | (passive ? 2 /* Passive */ : 0) | (once ? 4 /* Once */ : 0),
    signal,
    signalListener
  };
}
/**
 * Set the `removed` flag to the given listener.
 * @param listener The listener to check.
 */
function setRemoved(listener) {
  listener.flags |= 8 /* Removed */;
}
/**
 * Check if the given listener has the `capture` flag or not.
 * @param listener The listener to check.
 */
function isCapture(listener) {
  return (listener.flags & 1 /* Capture */) === 1 /* Capture */;
}
/**
 * Check if the given listener has the `passive` flag or not.
 * @param listener The listener to check.
 */
function isPassive(listener) {
  return (listener.flags & 2 /* Passive */) === 2 /* Passive */;
}
/**
 * Check if the given listener has the `once` flag or not.
 * @param listener The listener to check.
 */
function isOnce(listener) {
  return (listener.flags & 4 /* Once */) === 4 /* Once */;
}
/**
 * Check if the given listener has the `removed` flag or not.
 * @param listener The listener to check.
 */
function isRemoved(listener) {
  return (listener.flags & 8 /* Removed */) === 8 /* Removed */;
}
/**
 * Call an event listener.
 * @param listener The listener to call.
 * @param target The event target object for `thisArg`.
 * @param event The event object for the first argument.
 * @param attribute `true` if this callback is an event attribute handler.
 */
function invokeCallback({
  callback
}, target, event) {
  try {
    if (typeof callback === "function") {
      callback.call(target, event);
    } else if (typeof callback.handleEvent === "function") {
      callback.handleEvent(event);
    }
  } catch (thrownError) {
    reportError(thrownError);
  }
}

/**
 * Find the index of given listener.
 * This returns `-1` if not found.
 * @param list The listener list.
 * @param callback The callback function to find.
 * @param capture The capture flag to find.
 */
function findIndexOfListener({
  listeners
}, callback, capture) {
  for (let i = 0; i < listeners.length; ++i) {
    if (listeners[i].callback === callback && isCapture(listeners[i]) === capture) {
      return i;
    }
  }
  return -1;
}
/**
 * Add the given listener.
 * Does copy-on-write if needed.
 * @param list The listener list.
 * @param callback The callback function.
 * @param capture The capture flag.
 * @param passive The passive flag.
 * @param once The once flag.
 * @param signal The abort signal.
 */
function addListener(list, callback, capture, passive, once, signal) {
  let signalListener;
  if (signal) {
    signalListener = removeListener.bind(null, list, callback, capture);
    signal.addEventListener("abort", signalListener);
  }
  const listener = createListener(callback, capture, passive, once, signal, signalListener);
  if (list.cow) {
    list.cow = false;
    list.listeners = [...list.listeners, listener];
  } else {
    list.listeners.push(listener);
  }
  return listener;
}
/**
 * Remove a listener.
 * @param list The listener list.
 * @param callback The callback function to find.
 * @param capture The capture flag to find.
 * @returns `true` if it mutated the list directly.
 */
function removeListener(list, callback, capture) {
  const index = findIndexOfListener(list, callback, capture);
  if (index !== -1) {
    return removeListenerAt(list, index);
  }
  return false;
}
/**
 * Remove a listener.
 * @param list The listener list.
 * @param index The index of the target listener.
 * @param disableCow Disable copy-on-write if true.
 * @returns `true` if it mutated the `listeners` array directly.
 */
function removeListenerAt(list, index, disableCow = false) {
  const listener = list.listeners[index];
  // Set the removed flag.
  setRemoved(listener);
  // Dispose the abort signal listener if exists.
  if (listener.signal) {
    listener.signal.removeEventListener("abort", listener.signalListener);
  }
  // Remove it from the array.
  if (list.cow && !disableCow) {
    list.cow = false;
    list.listeners = list.listeners.filter((_, i) => i !== index);
    return false;
  }
  list.listeners.splice(index, 1);
  return true;
}

/**
 * Create a new `ListenerListMap` object.
 */
function createListenerListMap() {
  return Object.create(null);
}
/**
 * Get the listener list of the given type.
 * If the listener list has not been initialized, initialize and return it.
 * @param listenerMap The listener list map.
 * @param type The event type to get.
 */
function ensureListenerList(listenerMap, type) {
  var _a;
  return (_a = listenerMap[type]) !== null && _a !== void 0 ? _a : listenerMap[type] = {
    attrCallback: undefined,
    attrListener: undefined,
    cow: false,
    listeners: []
  };
}

/**
 * An implementation of the `EventTarget` interface.
 * @see https://dom.spec.whatwg.org/#eventtarget
 */
class EventTarget {
  /**
   * Initialize this instance.
   */
  constructor() {
    internalDataMap$2.set(this, createListenerListMap());
  }
  // Implementation
  addEventListener(type0, callback0, options0) {
    const listenerMap = $$2(this);
    const {
      callback,
      capture,
      once,
      passive,
      signal,
      type
    } = normalizeAddOptions(type0, callback0, options0);
    if (callback == null || (signal === null || signal === void 0 ? void 0 : signal.aborted)) {
      return;
    }
    const list = ensureListenerList(listenerMap, type);
    // Find existing listener.
    const i = findIndexOfListener(list, callback, capture);
    if (i !== -1) {
      warnDuplicate(list.listeners[i], passive, once, signal);
      return;
    }
    // Add the new listener.
    addListener(list, callback, capture, passive, once, signal);
  }
  // Implementation
  removeEventListener(type0, callback0, options0) {
    const listenerMap = $$2(this);
    const {
      callback,
      capture,
      type
    } = normalizeOptions(type0, callback0, options0);
    const list = listenerMap[type];
    if (callback != null && list) {
      removeListener(list, callback, capture);
    }
  }
  // Implementation
  dispatchEvent(e) {
    const list = $$2(this)[String(e.type)];
    if (list == null) {
      return true;
    }
    const event = e instanceof Event$1 ? e : EventWrapper.wrap(e);
    const eventData = $(event, "event");
    if (eventData.dispatchFlag) {
      throw createInvalidStateError("This event has been in dispatching.");
    }
    eventData.dispatchFlag = true;
    eventData.target = eventData.currentTarget = this;
    if (!eventData.stopPropagationFlag) {
      const {
        cow,
        listeners
      } = list;
      // Set copy-on-write flag.
      list.cow = true;
      // Call listeners.
      for (let i = 0; i < listeners.length; ++i) {
        const listener = listeners[i];
        // Skip if removed.
        if (isRemoved(listener)) {
          continue;
        }
        // Remove this listener if has the `once` flag.
        if (isOnce(listener) && removeListenerAt(list, i, !cow)) {
          // Because this listener was removed, the next index is the
          // same as the current value.
          i -= 1;
        }
        // Call this listener with the `passive` flag.
        eventData.inPassiveListenerFlag = isPassive(listener);
        invokeCallback(listener, this, event);
        eventData.inPassiveListenerFlag = false;
        // Stop if the `event.stopImmediatePropagation()` method was called.
        if (eventData.stopImmediatePropagationFlag) {
          break;
        }
      }
      // Restore copy-on-write flag.
      if (!cow) {
        list.cow = false;
      }
    }
    eventData.target = null;
    eventData.currentTarget = null;
    eventData.stopImmediatePropagationFlag = false;
    eventData.stopPropagationFlag = false;
    eventData.dispatchFlag = false;
    return !eventData.canceledFlag;
  }
}
/**
 * Internal data.
 */
const internalDataMap$2 = new WeakMap();
/**
 * Get private data.
 * @param target The event target object to get private data.
 * @param name The variable name to report.
 * @returns The private data of the event.
 */
function $$2(target, name = "this") {
  const retv = internalDataMap$2.get(target);
  assertType(retv != null, "'%s' must be an object that EventTarget constructor created, but got another one: %o", name, target);
  return retv;
}
/**
 * Normalize options.
 * @param options The options to normalize.
 */
function normalizeAddOptions(type, callback, options) {
  var _a;
  assertCallback(callback);
  if (typeof options === "object" && options !== null) {
    return {
      type: String(type),
      callback: callback !== null && callback !== void 0 ? callback : undefined,
      capture: Boolean(options.capture),
      passive: Boolean(options.passive),
      once: Boolean(options.once),
      signal: (_a = options.signal) !== null && _a !== void 0 ? _a : undefined
    };
  }
  return {
    type: String(type),
    callback: callback !== null && callback !== void 0 ? callback : undefined,
    capture: Boolean(options),
    passive: false,
    once: false,
    signal: undefined
  };
}
/**
 * Normalize options.
 * @param options The options to normalize.
 */
function normalizeOptions(type, callback, options) {
  assertCallback(callback);
  if (typeof options === "object" && options !== null) {
    return {
      type: String(type),
      callback: callback !== null && callback !== void 0 ? callback : undefined,
      capture: Boolean(options.capture)
    };
  }
  return {
    type: String(type),
    callback: callback !== null && callback !== void 0 ? callback : undefined,
    capture: Boolean(options)
  };
}
/**
 * Assert the type of 'callback' argument.
 * @param callback The callback to check.
 */
function assertCallback(callback) {
  if (typeof callback === "function" || typeof callback === "object" && callback !== null && typeof callback.handleEvent === "function") {
    return;
  }
  if (callback == null || typeof callback === "object") {
    InvalidEventListener.warn(callback);
    return;
  }
  throw new TypeError(format(InvalidEventListener.message, [callback]));
}
/**
 * Print warning for duplicated.
 * @param listener The current listener that is duplicated.
 * @param passive The passive flag of the new duplicated listener.
 * @param once The once flag of the new duplicated listener.
 * @param signal The signal object of the new duplicated listener.
 */
function warnDuplicate(listener, passive, once, signal) {
  EventListenerWasDuplicated.warn(isCapture(listener) ? "capture" : "bubble", listener.callback);
  if (isPassive(listener) !== passive) {
    OptionWasIgnored.warn("passive");
  }
  if (isOnce(listener) !== once) {
    OptionWasIgnored.warn("once");
  }
  if (listener.signal !== signal) {
    OptionWasIgnored.warn("signal");
  }
}
// Set enumerable
const keys$1 = Object.getOwnPropertyNames(EventTarget.prototype);
for (let i = 0; i < keys$1.length; ++i) {
  if (keys$1[i] === "constructor") {
    continue;
  }
  Object.defineProperty(EventTarget.prototype, keys$1[i], {
    enumerable: true
  });
}
// Ensure `eventTarget instanceof window.EventTarget` is `true`.
if (typeof Global !== "undefined" && typeof Global.EventTarget !== "undefined") {
  Object.setPrototypeOf(EventTarget.prototype, Global.EventTarget.prototype);
}

/**
 * Get the current value of a given event attribute.
 * @param target The `EventTarget` object to get.
 * @param type The event type.
 */
function getEventAttributeValue(target, type) {
  var _a, _b;
  const listMap = $$2(target, "target");
  return (_b = (_a = listMap[type]) === null || _a === void 0 ? void 0 : _a.attrCallback) !== null && _b !== void 0 ? _b : null;
}
/**
 * Set an event listener to a given event attribute.
 * @param target The `EventTarget` object to set.
 * @param type The event type.
 * @param callback The event listener.
 */
function setEventAttributeValue(target, type, callback) {
  if (callback != null && typeof callback !== "function") {
    InvalidAttributeHandler.warn(callback);
  }
  if (typeof callback === "function" || typeof callback === "object" && callback !== null) {
    upsertEventAttributeListener(target, type, callback);
  } else {
    removeEventAttributeListener(target, type);
  }
}
//------------------------------------------------------------------------------
// Helpers
//------------------------------------------------------------------------------
/**
 * Update or insert the given event attribute handler.
 * @param target The `EventTarget` object to set.
 * @param type The event type.
 * @param callback The event listener.
 */
function upsertEventAttributeListener(target, type, callback) {
  const list = ensureListenerList($$2(target, "target"), String(type));
  list.attrCallback = callback;
  if (list.attrListener == null) {
    list.attrListener = addListener(list, defineEventAttributeCallback(list), false, false, false, undefined);
  }
}
/**
 * Remove the given event attribute handler.
 * @param target The `EventTarget` object to remove.
 * @param type The event type.
 * @param callback The event listener.
 */
function removeEventAttributeListener(target, type) {
  const listMap = $$2(target, "target");
  const list = listMap[String(type)];
  if (list && list.attrListener) {
    removeListener(list, list.attrListener.callback, false);
    list.attrCallback = list.attrListener = undefined;
  }
}
/**
 * Define the callback function for the given listener list object.
 * It calls `attrCallback` property if the property value is a function.
 * @param list The `ListenerList` object.
 */
function defineEventAttributeCallback(list) {
  return function (event) {
    const callback = list.attrCallback;
    if (typeof callback === "function") {
      callback.call(this, event);
    }
  };
}
/**
 * Define an event attribute.
 * @param target The `EventTarget` object to define an event attribute.
 * @param type The event type to define.
 * @param _eventClass Unused, but to infer `Event` class type.
 * @deprecated Use `getEventAttributeValue`/`setEventAttributeValue` pair on your derived class instead because of static analysis friendly.
 */
function defineEventAttribute(target, type, _eventClass) {
  Object.defineProperty(target, `on${type}`, {
    get() {
      return getEventAttributeValue(this, type);
    },
    set(value) {
      setEventAttributeValue(this, type, value);
    },
    configurable: true,
    enumerable: true
  });
}
var PostMessageType;
(function (PostMessageType) {
  PostMessageType["DATA_AVAILABLE"] = "DATA_AVAILABLE";
  PostMessageType["START_RECORDING"] = "START_RECORDING";
  PostMessageType["STOP_RECORDING"] = "STOP_RECORDING";
  PostMessageType["ERROR"] = "ERROR";
  PostMessageType["BLOB_READY"] = "BLOB_READY";
  PostMessageType["WORKER_RECORDING"] = "WORKER_RECORDING";
})(PostMessageType || (PostMessageType = {}));
const startRecordingMessage = config => ({
  type: PostMessageType.START_RECORDING,
  config
});
const dataAvailableMessage = data => ({
  type: PostMessageType.DATA_AVAILABLE,
  data
});
const stopRecordingMessage = () => ({
  type: PostMessageType.STOP_RECORDING
});
const MP3_MIME_TYPE = 'audio/mpeg';
const SafeAudioContext = window.AudioContext || window.webkitAudioContext;
const createGain = ctx => (ctx.createGain || ctx.createGainNode).call(ctx);
const createScriptProcessor = ctx => (ctx.createScriptProcessor || ctx.createJavaScriptNode).call(ctx, 4096, 1, 1);
class Mp3MediaRecorder extends EventTarget {
  constructor(stream, {
    audioContext,
    worker
  }) {
    super();
    this.mimeType = MP3_MIME_TYPE;
    this.state = 'inactive';
    this.audioBitsPerSecond = 0;
    this.videoBitsPerSecond = 0;
    this.isInternalAudioContext = false;
    this.onWorkerMessage = event => {
      const message = event.data;
      switch (message.type) {
        case PostMessageType.WORKER_RECORDING:
          {
            const event = new Event('start');
            this.dispatchEvent(event);
            this.state = 'recording';
            break;
          }
        case PostMessageType.ERROR:
          {
            const error = new Error(message.error);
            const errEvent = new Event('error');
            errEvent.error = error;
            this.dispatchEvent(errEvent);
            this.state = 'inactive';
            break;
          }
        case PostMessageType.BLOB_READY:
          {
            const stopEvent = new Event('stop');
            const fallbackDataEvent = new Event('dataavailable');
            fallbackDataEvent.data = message.blob;
            fallbackDataEvent.timecode = Date.now();
            const dataEvent = window.BlobEvent ? new BlobEvent('dataavailable', {
              data: message.blob,
              timecode: Date.now()
            }) : fallbackDataEvent;
            this.dispatchEvent(dataEvent);
            this.dispatchEvent(stopEvent);
            this.state = 'inactive';
            break;
          }
        case PostMessageType.ERROR:
          {
            throw new Error(message.error);
          }
      }
    };
    if (!worker) {
      throw new Error('No worker provided in Mp3MediaRecorder constructor.');
    }
    this.stream = stream;
    this.isInternalAudioContext = !audioContext;
    this.audioContext = audioContext || new SafeAudioContext();
    this.worker = worker;
    this.sourceNode = this.audioContext.createMediaStreamSource(stream);
    this.gainNode = createGain(this.audioContext);
    this.gainNode.gain.value = 1;
    this.processorNode = createScriptProcessor(this.audioContext);
    this.sourceNode.connect(this.gainNode);
    this.gainNode.connect(this.processorNode);
    this.worker.onmessage = this.onWorkerMessage;
  }
  start() {
    if (this.state !== 'inactive') {
      throw this.getStateError('start');
    }
    this.processorNode.onaudioprocess = event => {
      this.worker.postMessage(dataAvailableMessage(event.inputBuffer.getChannelData(0)));
    };
    this.processorNode.connect(this.audioContext.destination);
    if (this.audioContext.state === 'closed') {
      this.audioContext = new AudioContext();
    } else if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    this.worker.postMessage(startRecordingMessage({
      sampleRate: this.audioContext.sampleRate
    }));
  }
  stop() {
    if (this.state === 'inactive') {
      throw this.getStateError('stop');
    }
    this.processorNode.disconnect();
    if (this.isInternalAudioContext) {
      this.audioContext.close();
    }
    this.worker.postMessage(stopRecordingMessage());
  }
  pause() {
    if (this.state === 'inactive') {
      throw this.getStateError('pause');
    }
    this.audioContext.suspend().then(() => {
      this.state = 'paused';
      this.dispatchEvent(new Event('pause'));
    });
  }
  resume() {
    if (this.state === 'inactive') {
      throw this.getStateError('resume');
    }
    this.audioContext.resume().then(() => {
      this.state = 'recording';
      this.dispatchEvent(new Event('resume'));
    });
  }
  requestData() {
    // not implemented, dataavailable event only fires when encoding is finished
  }
  getStateError(method) {
    return new Error(`Failed to execute '${method}' on 'MediaRecorder': The MediaRecorder's state is '${this.state}'.`);
  }
}
Mp3MediaRecorder.isTypeSupported = mimeType => mimeType === MP3_MIME_TYPE;
defineEventAttribute(Mp3MediaRecorder.prototype, 'start');
defineEventAttribute(Mp3MediaRecorder.prototype, 'stop');
defineEventAttribute(Mp3MediaRecorder.prototype, 'pause');
defineEventAttribute(Mp3MediaRecorder.prototype, 'resume');
defineEventAttribute(Mp3MediaRecorder.prototype, 'dataavailable');
defineEventAttribute(Mp3MediaRecorder.prototype, 'error');


/***/ }

}]);
//# sourceMappingURL=src_core_features_fileuploader_components_audio-recorder_audio-recorder_component_ts.js.map