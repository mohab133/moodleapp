"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_sharedfiles_components_list_list_ts"],{

/***/ 87207
/*!***************************************************************!*\
  !*** ./src/core/features/sharedfiles/components/list/list.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSharedFilesListComponent: () => (/* binding */ CoreSharedFilesListComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _features_sharedfiles_services_sharedfiles__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/sharedfiles/services/sharedfiles */ 89854);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_path__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/path */ 340);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_local_file_local_file__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../components/local-file/local-file */ 50016);
/* harmony import */ var _components_site_picker_site_picker__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../components/site-picker/site-picker */ 7038);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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


















function CoreSharedFilesListComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "core-site-picker", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("siteSelected", function CoreSharedFilesListComponent_Conditional_3_Template_core_site_picker_siteSelected_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.changeSite($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("hidden", !ctx_r1.filesLoaded)("initialSite", ctx_r1.siteId);
  }
}
function CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "core-local-file", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_1_Template_core_local_file_onClick_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const file_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.filePicked(file_r4));
    })("onDelete", function CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_1_Template_core_local_file_onDelete_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const idx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.fileDeleted(idx_r5));
    })("onRename", function CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_1_Template_core_local_file_onRename_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const idx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.fileRenamed(idx_r5, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const file_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("file", file_r4)("manage", ctx_r1.manage)("overrideClick", ctx_r1.pick);
  }
}
function CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_2_Template_ion_item_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r6);
      const file_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.openFolder(file_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const file_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 3, "core.folder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](file_r4.name);
  }
}
function CoreSharedFilesListComponent_Conditional_5_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](1, CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_1_Template, 1, 3, "core-local-file", 7)(2, CoreSharedFilesListComponent_Conditional_5_ng_container_1_Conditional_2_Template, 6, 5, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const file_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](file_r4.isFile ? 1 : 2);
  }
}
function CoreSharedFilesListComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, CoreSharedFilesListComponent_Conditional_5_ng_container_1_Template, 3, 1, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r1.files);
  }
}
function CoreSharedFilesListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "core-empty-box", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](1, 1, "core.sharedfiles.nosharedfiles"));
  }
}
function CoreSharedFilesListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "core-empty-box", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](1, 1, "core.sharedfiles.nosharedfilestoupload"));
  }
}
/**
 * Component to display the list of shared files, either as a modal or inside a page.
 */
class CoreSharedFilesListComponent {
  constructor() {
    this.isModal = false; // Whether the component is loaded in a modal.
    this.manage = false;
    this.pick = false; // To pick a file you MUST use a modal.
    this.showSitePicker = false;
    this.onPathChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.onFilePicked = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.filesLoaded = false;
    this.files = [];
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.siteId = this.siteId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
    this.loadFiles();
    // Listen for new files shared with the app.
    this.shareObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.FILE_SHARED, data => {
      if (data.siteId === this.siteId) {
        // File was stored in current site, refresh the list.
        this.filesLoaded = false;
        this.loadFiles().finally(() => {
          this.filesLoaded = true;
        });
      }
    });
  }
  /**
   * Load the files.
   *
   * @returns Promise resolved when done.
   */
  loadFiles() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.files = yield _features_sharedfiles_services_sharedfiles__WEBPACK_IMPORTED_MODULE_3__.CoreSharedFiles.getSiteSharedFiles(_this.siteId, _this.path, _this.mimetypes);
      _this.filesLoaded = true;
    })();
  }
  /**
   * Refresh the list of files.
   *
   * @param refresher Refresher.
   */
  refreshFiles(refresher) {
    this.loadFiles().finally(() => {
      refresher.complete();
    });
  }
  /**
   * Called when a file is deleted. Remove the file from the list.
   *
   * @param index Position of the file.
   */
  fileDeleted(index) {
    this.files.splice(index, 1);
  }
  /**
   * Called when a file is renamed. Update the list.
   *
   * @param index Position of the file.
   * @param data Data containing the new FileEntry.
   * @param data.file Renamed file.
   */
  fileRenamed(index, data) {
    this.files[index] = data.file;
  }
  /**
   * Open a subfolder.
   *
   * @param folder The folder to open.
   */
  openFolder(folder) {
    const path = _static_path__WEBPACK_IMPORTED_MODULE_7__.CorePath.concatenatePaths(this.path || '', folder.name);
    if (this.isModal) {
      this.path = path;
      this.filesLoaded = false;
      this.loadFiles();
      this.onPathChanged.emit(path);
      return;
    }
    const hash = ts_md5__WEBPACK_IMPORTED_MODULE_2__.Md5.hashAsciiStr(path);
    _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.navigate(`../${hash}`, {
      params: {
        path,
        manage: this.manage,
        pick: this.pick,
        siteId: this.siteId,
        mimetypes: this.mimetypes,
        isModal: false
      }
    });
  }
  /**
   * Change site loaded.
   *
   * @param id Site to load.
   */
  changeSite(id) {
    this.siteId = id;
    this.path = '';
    this.filesLoaded = false;
    this.loadFiles();
    this.onPathChanged.emit('');
  }
  /**
   * A file was picked.
   *
   * @param file Picked file.
   */
  filePicked(file) {
    this.onFilePicked.emit(file);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.shareObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSharedFilesListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSharedFilesListComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: CoreSharedFilesListComponent,
    selectors: [["core-shared-files-list"]],
    inputs: {
      siteId: "siteId",
      mimetypes: "mimetypes",
      isModal: [2, "isModal", "isModal", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_8__.toBoolean],
      manage: [2, "manage", "manage", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_8__.toBoolean],
      pick: [2, "pick", "pick", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_8__.toBoolean],
      path: "path",
      showSitePicker: [2, "showSitePicker", "showSitePicker", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_8__.toBoolean]
    },
    outputs: {
      onPathChanged: "onPathChanged",
      onFilePicked: "onFilePicked"
    },
    decls: 8,
    vars: 9,
    consts: [["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hidden", "initialSite"], [3, "hideUntil", "fullscreen"], ["icon", "fas-folder", 3, "message"], [3, "siteSelected", "hidden", "initialSite"], [4, "ngFor", "ngForOf"], [3, "file", "manage", "overrideClick"], [3, "onClick", "onDelete", "onRename", "file", "manage", "overrideClick"], ["button", "", 1, "ion-text-wrap", "item-file", "item-directory", 3, "click", "detail"], ["name", "fas-folder", "slot", "start"]],
    template: function CoreSharedFilesListComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-refresher", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ionRefresh", function CoreSharedFilesListComponent_Template_ion_refresher_ionRefresh_0_listener($event) {
          return ctx.refreshFiles($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "ion-refresher-content", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](2, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](3, CoreSharedFilesListComponent_Conditional_3_Template, 1, 2, "core-site-picker", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "core-loading", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](5, CoreSharedFilesListComponent_Conditional_5_Template, 2, 1, "ion-list")(6, CoreSharedFilesListComponent_Conditional_6_Template, 2, 3, "core-empty-box", 4)(7, CoreSharedFilesListComponent_Conditional_7_Template, 2, 3, "core-empty-box", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx.filesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](2, 7, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.showSitePicker ? 3 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("hideUntil", ctx.filesLoaded)("fullscreen", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.files && ctx.files.length > 0 ? 5 : ctx.manage ? 6 : 7);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_9__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresherContent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_13__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__.CoreLoadingComponent, _components_local_file_local_file__WEBPACK_IMPORTED_MODULE_15__.CoreLocalFileComponent, _components_site_picker_site_picker__WEBPACK_IMPORTED_MODULE_16__.CoreSitePickerComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_17__.CoreFaIconDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_sharedfiles_components_list_list_ts.js.map