"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_qtype_ddmarker_component_ddmarker_ts"],{

/***/ 43932
/*!*******************************************************!*\
  !*** ./src/addons/qtype/ddmarker/classes/ddmarker.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeDdMarkerQuestion: () => (/* binding */ AddonQtypeDdMarkerQuestion),
/* harmony export */   AddonQtypeDdMarkerQuestionDocStructure: () => (/* binding */ AddonQtypeDdMarkerQuestionDocStructure)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _graphics_api__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./graphics_api */ 77748);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_directives_registry__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/directives-registry */ 52057);
/* harmony import */ var _directives_external_content__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @directives/external-content */ 10892);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @directives/link */ 23007);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);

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
 * Class to make a question of ddmarker type work.
 */
class AddonQtypeDdMarkerQuestion {
  /**
   * Create the instance.
   *
   * @param container The container HTMLElement of the question.
   * @param question The question instance.
   * @param readOnly Whether it's read only.
   * @param dropZones The drop zones received in the init object of the question.
   * @param imgSrc Background image source (3.6+ sites).
   */
  constructor(container, question, readOnly, dropZones,
  // eslint-disable-line @typescript-eslint/no-explicit-any
  imgSrc) {
    this.container = container;
    this.question = question;
    this.readOnly = readOnly;
    this.dropZones = dropZones;
    this.imgSrc = imgSrc;
    this.afterImageLoadDone = false;
    this.nextColourIndex = 0;
    this.proportion = 1;
    this.shapes = [];
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_3__.CoreLogger.getInstance('AddonQtypeDdMarkerQuestion');
    this.graphics = new _graphics_api__WEBPACK_IMPORTED_MODULE_4__.AddonQtypeDdMarkerGraphicsApi(this);
    this.initializer();
  }
  /**
   * Calculate image proportion to make easy conversions.
   */
  calculateImgProportion() {
    const bgImg = this.doc.bgImg();
    if (!bgImg) {
      return;
    }
    // Render the position related to the current image dimensions.
    this.proportion = 1;
    if (bgImg.width != bgImg.naturalWidth) {
      this.proportion = bgImg.width / bgImg.naturalWidth;
    }
  }
  /**
   * Create a new draggable element cloning a certain element.
   *
   * @param dragHome The element to clone.
   * @param itemNo The number of the new item.
   * @returns The new element.
   */
  cloneNewDragItem(dragHome, itemNo) {
    // Clone the element and add the right classes.
    const drag = dragHome.cloneNode(true);
    drag.classList.remove('draghome');
    drag.classList.add('dragitem');
    drag.classList.add(`item${itemNo}`);
    drag.classList.remove('dragplaceholder'); // In case it has it.
    dragHome.classList.add('dragplaceholder');
    this.treatAnchors(drag);
    // Insert the new drag after the dragHome.
    dragHome.parentElement?.insertBefore(drag, dragHome.nextSibling);
    if (!this.readOnly) {
      this.draggable(drag);
    }
    return drag;
  }
  /**
   * Convert the X and Y position of the BG IMG to a position relative to the window.
   *
   * @param bgImgXY X and Y of the BG IMG relative position.
   * @returns Position relative to the window.
   */
  convertToWindowXY(bgImgXY) {
    const bgImg = this.doc.bgImg();
    if (!bgImg) {
      return [];
    }
    const position = this.getElementCoordinates(bgImg);
    let coordsNumbers = this.parsePoint(bgImgXY);
    coordsNumbers = this.makePointProportional(coordsNumbers);
    return [coordsNumbers.x + position[0], coordsNumbers.y + position[1]];
  }
  /**
   * Returns elements coordinates relative to ddarea container.
   *
   * @param element Element.
   * @returns Array of X and Y coordinates.
   */
  getElementCoordinates(element) {
    const ddArea = this.container.querySelector('.ddarea');
    if (!ddArea) {
      return [];
    }
    const position = _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getRelativeElementPosition(element, ddArea);
    return [position.x, position.y];
  }
  /**
   * Check if some coordinates (X, Y) are inside the background image.
   *
   * @param coords Coordinates to check.
   * @returns Whether they're inside the background image.
   */
  coordsInImg(coords) {
    const bgImg = this.doc.bgImg();
    if (!bgImg) {
      return false;
    }
    return coords.x * this.proportion <= bgImg.width + 1 && coords.y * this.proportion <= bgImg.height + 1;
  }
  /**
   * Deselect all draggable items.
   */
  deselectDrags() {
    const drags = this.doc.dragItems();
    drags.forEach(drag => {
      drag.classList.remove('beingdragged');
    });
    this.selected = undefined;
  }
  /**
   * Function to call when the instance is no longer needed.
   */
  destroy() {
    this.resizeListener?.off();
  }
  /**
   * Make an element "draggable". In the mobile app, items are "dragged" using tap and drop.
   *
   * @param drag Element.
   */
  draggable(drag) {
    drag.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const dragging = this.selected;
      if (dragging && !drag.classList.contains('unplaced')) {
        const position = this.getElementCoordinates(drag);
        const bgImg = this.doc.bgImg();
        if (!bgImg) {
          return;
        }
        const bgImgPos = this.getElementCoordinates(bgImg);
        position[0] = position[0] - bgImgPos[0] + e.offsetX;
        position[1] = position[1] - bgImgPos[1] + e.offsetY;
        // Ensure the we click on a placed dragitem.
        if (position[0] <= bgImg.width && position[1] <= bgImg.height) {
          this.deselectDrags();
          this.dropDrag(dragging, position);
          return;
        }
      }
      if (drag.classList.contains('beingdragged')) {
        this.deselectDrags();
      } else {
        this.selectDrag(drag);
      }
    });
  }
  /**
   * Get the coordinates of the drag home of a certain choice.
   *
   * @param choiceNo Choice number.
   * @returns Coordinates.
   */
  dragHomeXY(choiceNo) {
    const dragItemHome = this.doc.dragItemHome(choiceNo);
    if (!dragItemHome) {
      return [];
    }
    const position = this.getElementCoordinates(dragItemHome);
    return [position[0], position[1]];
  }
  /**
   * Draw a drop zone.
   *
   * @param dropZoneNo Number of the drop zone.
   * @param markerText The marker text to set.
   * @param shape Name of the shape of the drop zone (circle, rectangle, polygon).
   * @param coords Coordinates of the shape.
   * @param colour Colour of the shape.
   */
  drawDropZone(dropZoneNo, markerText, shape, coords, colour) {
    const markerTexts = this.doc.markerTexts();
    // Check if there is already a marker text for this drop zone.
    const existingMarkerText = markerTexts?.querySelector(`span.markertext${dropZoneNo}`);
    if (existingMarkerText) {
      // Marker text already exists. Update it or remove it if empty.
      if (markerText !== '') {
        existingMarkerText.innerHTML = markerText;
        this.treatAnchors(existingMarkerText);
      } else {
        existingMarkerText.remove();
      }
    } else if (markerText !== '' && markerTexts) {
      // Create and add the marker text.
      const classNames = `markertext markertext${dropZoneNo}`;
      const span = document.createElement('span');
      span.className = classNames;
      span.innerHTML = markerText;
      this.treatAnchors(span);
      markerTexts.appendChild(span);
    }
    // Check that a function to draw this shape exists.
    const drawFunc = `drawShape${_static_text__WEBPACK_IMPORTED_MODULE_1__.CoreText.capitalize(shape)}`;
    if (!(this[drawFunc] instanceof Function)) {
      return;
    }
    // Call the function.
    const xyForText = this[drawFunc](dropZoneNo, coords, colour);
    if (xyForText === null || xyForText === undefined) {
      return;
    }
    // Search the marker for the drop zone.
    const markerSpan = this.doc.topNode?.querySelector(`div.ddarea div.markertexts span.markertext${dropZoneNo}`);
    if (!markerSpan) {
      return;
    }
    const computedStyle = getComputedStyle(markerSpan);
    const width = markerSpan.getBoundingClientRect().width + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'borderLeftWidth') + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'borderRightWidth') + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'paddingLeft') + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'paddingRight');
    const height = markerSpan.getBoundingClientRect().height + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'borderTopWidth') + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'borderBottomWidth') + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'paddingTop') + _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'paddingBottom');
    markerSpan.style.opacity = '0.6';
    markerSpan.style.left = `${xyForText.x - width / 2}px`;
    markerSpan.style.top = `${xyForText.y - height / 2}px`;
    const markerSpanAnchor = markerSpan.querySelector('a');
    if (markerSpanAnchor !== null) {
      markerSpanAnchor.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        this.shapes.forEach(elem => {
          elem.style.fillOpacity = '0.5';
        });
        this.shapes[dropZoneNo].style.fillOpacity = '1';
        setTimeout(() => {
          this.shapes[dropZoneNo].style.fillOpacity = '0.5';
        }, 2000);
      });
      markerSpanAnchor.setAttribute('tabIndex', '0');
    }
  }
  /**
   * Draw a circle in a drop zone.
   *
   * @param dropZoneNo Number of the drop zone.
   * @param coordinates Coordinates of the circle.
   * @param colour Colour of the circle.
   * @returns X and Y position of the center of the circle.
   */
  drawShapeCircle(dropZoneNo, coordinates, colour) {
    if (!coordinates.match(/^\d+(\.\d+)?,\d+(\.\d+)?;\d+(\.\d+)?$/)) {
      return null;
    }
    const bits = coordinates.split(';');
    let centre = this.parsePoint(bits[0]);
    const radius = Number(bits[1]);
    // Calculate circle limits and check it's inside the background image.
    const circleLimit = {
      x: centre.x - radius,
      y: centre.y - radius
    };
    if (this.coordsInImg(circleLimit)) {
      centre = this.makePointProportional(centre);
      // All good, create the shape.
      this.shapes[dropZoneNo] = this.graphics.addShape({
        type: 'circle',
        color: colour
      }, {
        cx: centre.x,
        cy: centre.y,
        r: Math.round(radius * this.proportion)
      });
      // Return the centre.
      return centre;
    }
    return null;
  }
  /**
   * Draw a rectangle in a drop zone.
   *
   * @param dropZoneNo Number of the drop zone.
   * @param coordinates Coordinates of the rectangle.
   * @param colour Colour of the rectangle.
   * @returns X and Y position of the center of the rectangle.
   */
  drawShapeRectangle(dropZoneNo, coordinates, colour) {
    if (!coordinates.match(/^\d+(\.\d+)?,\d+(\.\d+)?;\d+(\.\d+)?,\d+(\.\d+)?$/)) {
      return null;
    }
    const bits = coordinates.split(';');
    const startPoint = this.parsePoint(bits[0]);
    const size = this.parsePoint(bits[1]);
    // Calculate rectangle limits and check it's inside the background image.
    const rectLimits = {
      x: startPoint.x + size.x,
      y: startPoint.y + size.y
    };
    if (this.coordsInImg(rectLimits)) {
      const startPointProp = this.makePointProportional(startPoint);
      const sizeProp = this.makePointProportional(size);
      // All good, create the shape.
      this.shapes[dropZoneNo] = this.graphics.addShape({
        type: 'rect',
        color: colour
      }, {
        x: startPointProp.x,
        y: startPointProp.y,
        width: sizeProp.x,
        height: sizeProp.y
      });
      const centre = {
        x: startPoint.x + size.x / 2,
        y: startPoint.y + size.y / 2
      };
      // Return the centre.
      return this.makePointProportional(centre);
    }
    return null;
  }
  /**
   * Draw a polygon in a drop zone.
   *
   * @param dropZoneNo Number of the drop zone.
   * @param coordinates Coordinates of the polygon.
   * @param colour Colour of the polygon.
   * @returns X and Y position of the center of the polygon.
   */
  drawShapePolygon(dropZoneNo, coordinates, colour) {
    if (!coordinates.match(/^\d+(\.\d+)?,\d+(\.\d+)?(?:;\d+(\.\d+)?,\d+(\.\d+)?)*$/)) {
      return null;
    }
    const bits = coordinates.split(';');
    const centre = {
      x: 0,
      y: 0
    };
    const points = bits.map(bit => {
      const point = this.parsePoint(bit);
      centre.x += point.x;
      centre.y += point.y;
      return point;
    });
    if (points.length > 0) {
      centre.x = Math.round(centre.x / points.length);
      centre.y = Math.round(centre.y / points.length);
    }
    const pointsOnImg = [];
    points.forEach(point => {
      if (this.coordsInImg(point)) {
        point = this.makePointProportional(point);
        pointsOnImg.push(`${point.x},${point.y}`);
      }
    });
    if (pointsOnImg.length > 2) {
      this.shapes[dropZoneNo] = this.graphics.addShape({
        type: 'polygon',
        color: colour
      }, {
        points: pointsOnImg.join(' ')
      });
      // Return the centre.
      return this.makePointProportional(centre);
    }
    return null;
  }
  /**
   * Make a point from the string representation.
   *
   * @param coordinates "x,y".
   * @returns Coordinates to the point.
   */
  parsePoint(coordinates) {
    const bits = coordinates.split(',');
    if (bits.length !== 2) {
      throw `${coordinates} is not a valid point`;
    }
    return {
      x: Number(bits[0]),
      y: Number(bits[1])
    };
  }
  /**
   * Make proportional position of the point.
   *
   * @param point Point coordinates.
   * @returns Converted point.
   */
  makePointProportional(point) {
    return {
      x: Math.round(point.x * this.proportion),
      y: Math.round(point.y * this.proportion)
    };
  }
  /**
   * Drop a drag element into a certain position.
   *
   * @param drag The element to drop.
   * @param position Position to drop to (X, Y).
   */
  dropDrag(drag, position) {
    const choiceNo = this.getChoiceNoForNode(drag);
    if (position) {
      // Set the position related to the natural image dimensions.
      if (this.proportion < 1) {
        position[0] = Math.round(position[0] / this.proportion);
        position[1] = Math.round(position[1] / this.proportion);
      }
    }
    this.saveAllXYForChoice(choiceNo, drag, position);
    this.redrawDragsAndDrops();
  }
  /**
   * Determine which drag items need to be shown and return coords of all drag items except any that are currently being
   * dragged based on contents of hidden inputs and whether drags are 'infinite' or how many drags should be shown.
   *
   * @param input The input element.
   * @returns List of coordinates.
   */
  getCoords(input) {
    const choiceNo = this.getChoiceNoForNode(input);
    const fv = input.getAttribute('value');
    const infinite = input.classList.contains('infinite');
    const noOfDrags = this.getNoOfDragsForNode(input);
    const dragging = !!this.doc.dragItemBeingDragged(choiceNo);
    const coords = [];
    if (fv !== '' && fv !== undefined && fv !== null) {
      // Get all the coordinates in the input and add them to the coords list.
      const coordsStrings = fv.split(';');
      for (let i = 0; i < coordsStrings.length; i++) {
        coords[coords.length] = this.convertToWindowXY(coordsStrings[i]);
      }
    }
    const displayedDrags = coords.length + (dragging ? 1 : 0);
    if (infinite || displayedDrags < noOfDrags) {
      coords[coords.length] = this.dragHomeXY(choiceNo);
    }
    return coords;
  }
  /**
   * Get the choice number from an HTML element.
   *
   * @param node Element to check.
   * @returns Choice number.
   */
  getChoiceNoForNode(node) {
    return Number(this.doc.getClassnameNumericSuffix(node, 'choice'));
  }
  /**
   * Get the coordinates (X, Y) of a draggable element.
   *
   * @param dragItem The draggable item.
   * @returns Coordinates.
   */
  getDragXY(dragItem) {
    const position = this.getElementCoordinates(dragItem);
    const bgImg = this.doc.bgImg();
    if (bgImg) {
      const bgImgXY = this.getElementCoordinates(bgImg);
      position[0] -= bgImgXY[0];
      position[1] -= bgImgXY[1];
    }
    // Set the position related to the natural image dimensions.
    if (this.proportion < 1) {
      position[0] = Math.round(position[0] / this.proportion);
      position[1] = Math.round(position[1] / this.proportion);
    }
    return position;
  }
  /**
   * Get the item number from an HTML element.
   *
   * @param node Element to check.
   * @returns Choice number.
   */
  getItemNoForNode(node) {
    return Number(this.doc.getClassnameNumericSuffix(node, 'item'));
  }
  /**
   * Get the next colour.
   *
   * @returns Colour.
   */
  getNextColour() {
    const colour = AddonQtypeDdMarkerQuestion.COLOURS[this.nextColourIndex];
    this.nextColourIndex++;
    // If we reached the end of the list, start again.
    if (this.nextColourIndex === AddonQtypeDdMarkerQuestion.COLOURS.length) {
      this.nextColourIndex = 0;
    }
    return colour;
  }
  /**
   * Get the number of drags from an HTML element.
   *
   * @param node Element to check.
   * @returns Choice number.
   */
  getNoOfDragsForNode(node) {
    return Number(this.doc.getClassnameNumericSuffix(node, 'noofdrags'));
  }
  /**
   * Initialize the question.
   */
  initializer() {
    this.doc = new AddonQtypeDdMarkerQuestionDocStructure(this.container);
    // Wait the DOM to be rendered.
    setTimeout(() => {
      this.pollForImageLoad();
    });
    this.resizeListener = _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.onWindowResize(() => {
      this.redrawDragsAndDrops();
    });
  }
  /**
   * Make background image and home zone dropable.
   */
  makeImageDropable() {
    if (this.readOnly) {
      return;
    }
    // Listen for click events in the background image to make it dropable.
    const bgImg = this.doc.bgImg();
    bgImg?.addEventListener('click', e => {
      const drag = this.selected;
      if (!drag) {
        // No draggable element selected, nothing to do.
        return false;
      }
      // There's an element being dragged. Deselect it and drop it in the position.
      const position = [e.offsetX, e.offsetY];
      this.deselectDrags();
      this.dropDrag(drag, position);
      e.preventDefault();
      e.stopPropagation();
    });
    const home = this.doc.dragItemsArea;
    home?.addEventListener('click', e => {
      const drag = this.selected;
      if (!drag) {
        // No draggable element selected, nothing to do.
        return false;
      }
      // There's an element being dragged but it's not placed yet, deselect.
      if (drag.classList.contains('unplaced')) {
        this.deselectDrags();
        return false;
      }
      // There's an element being dragged and it's placed somewhere. Move it back to the home area.
      this.deselectDrags();
      this.dropDrag(drag, null);
      e.preventDefault();
      e.stopPropagation();
    });
  }
  /**
   * Wait for the background image to be loaded.
   */
  pollForImageLoad() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.afterImageLoadDone) {
        // Already treated.
        return;
      }
      const bgImg = _this.doc.bgImg();
      if (!bgImg) {
        return;
      }
      // Wait for external-content to finish, otherwise the image doesn't have a src and the calculations are wrong.
      yield _static_directives_registry__WEBPACK_IMPORTED_MODULE_6__.CoreDirectivesRegistry.waitDirectivesReady(bgImg, undefined, _directives_external_content__WEBPACK_IMPORTED_MODULE_7__.CoreExternalContentDirective);
      if (!bgImg.src && _this.imgSrc) {
        bgImg.src = _this.imgSrc;
      }
      const _imgLoaded = /*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          bgImg.removeEventListener('load', _imgLoaded);
          _this.makeImageDropable();
          _this.afterImageLoadDone = true;
          _this.question.loaded = true;
          // Wait for image to be visible, otherwise the calculated positions are wrong.
          const visiblePromise = _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.waitToBeVisible(bgImg);
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.timeoutPromise(visiblePromise, 500));
          visiblePromise.cancel(); // In case of timeout, cancel the promise.
          _this.redrawDragsAndDrops();
        });
        return function imgLoaded() {
          return _ref.apply(this, arguments);
        };
      }();
      if (!bgImg.src || bgImg.complete && bgImg.naturalWidth) {
        _imgLoaded();
        return;
      }
      bgImg.addEventListener('load', _imgLoaded);
      // Try again after a while.
      setTimeout(() => {
        _this.pollForImageLoad();
      }, 500);
    })();
  }
  /**
   * Redraw all draggables and drop zones.
   */
  redrawDragsAndDrops() {
    // Mark all the draggable items as not placed.
    const drags = this.doc.dragItems();
    drags.forEach(drag => {
      drag.classList.add('unneeded', 'unplaced');
    });
    // Re-calculate the image proportion.
    this.calculateImgProportion();
    // Get all the inputs.
    const inputs = this.doc.inputsForChoices();
    for (let x = 0; x < inputs.length; x++) {
      // Get all the drag items for the choice.
      const input = inputs[x];
      const choiceNo = this.getChoiceNoForNode(input);
      const coords = this.getCoords(input);
      const dragItemHome = this.doc.dragItemHome(choiceNo);
      const homePosition = this.dragHomeXY(choiceNo);
      if (!dragItemHome) {
        continue;
      }
      for (let i = 0; i < coords.length; i++) {
        let dragItem = this.doc.dragItemForChoice(choiceNo, i);
        if (!dragItem || dragItem.classList.contains('beingdragged')) {
          dragItem = this.cloneNewDragItem(dragItemHome, i);
        } else {
          dragItem.classList.remove('unneeded');
        }
        const placeholder = this.doc.dragItemPlaceholder(choiceNo);
        // Remove the class only if is placed on the image.
        if (homePosition[0] != coords[i][0] || homePosition[1] != coords[i][1]) {
          dragItem.classList.remove('unplaced');
          dragItem.classList.add('placed');
          const computedStyle = getComputedStyle(dragItem);
          const left = coords[i][0] - _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'marginLeft');
          const top = coords[i][1] - _static_dom__WEBPACK_IMPORTED_MODULE_2__.CoreDom.getComputedStyleMeasure(computedStyle, 'marginTop');
          dragItem.style.left = `${left}px`;
          dragItem.style.top = `${top}px`;
          placeholder?.classList.add('active');
        } else {
          dragItem.classList.remove('placed');
          dragItem.classList.add('unplaced');
          placeholder?.classList.remove('active');
        }
      }
    }
    // Remove unneeded draggable items.
    for (let y = 0; y < drags.length; y++) {
      const item = drags[y];
      if (item.classList.contains('unneeded') && !item.classList.contains('beingdragged')) {
        item.remove();
      }
    }
    // Re-draw drop zones.
    if (this.dropZones && this.dropZones.length !== 0) {
      this.graphics.clear();
      this.restartColours();
      for (const dropZoneNo in this.dropZones) {
        const colourForDropZone = this.getNextColour();
        const dropZone = this.dropZones[dropZoneNo];
        const dzNo = Number(dropZoneNo);
        this.drawDropZone(dzNo, dropZone.markertext, dropZone.shape, dropZone.coords, colourForDropZone);
      }
    }
  }
  /**
   * Reset the coordinates stored for a choice.
   *
   * @param choiceNo Choice number.
   */
  resetDragXY(choiceNo) {
    this.setFormValue(choiceNo, '');
  }
  /**
   * Restart the colour index.
   */
  restartColours() {
    this.nextColourIndex = 0;
  }
  /**
   * Save all the coordinates of a choice into the right input.
   *
   * @param choiceNo Number of the choice.
   * @param dropped Element being dropped.
   * @param position Position where the element is dropped.
   */
  saveAllXYForChoice(choiceNo, dropped, position) {
    const coords = [];
    // Calculate the coords for the choice.
    const dragItemsChoice = this.doc.dragItemsForChoice(choiceNo);
    for (let i = 0; i < dragItemsChoice.length; i++) {
      const dragItem = this.doc.dragItemForChoice(choiceNo, i);
      if (dragItem) {
        const bgImgXY = this.getDragXY(dragItem);
        dragItem.classList.remove(`item${i}`);
        dragItem.classList.add(`item${coords.length}`);
        coords.push(bgImgXY);
      }
    }
    if (position !== null) {
      // Element dropped into a certain position. Mark it as placed and save the position.
      dropped.classList.remove('unplaced');
      dropped.classList.add(`item${coords.length}`);
      coords.push(position);
    } else {
      // Element back at home, mark it as unplaced.
      dropped.classList.add('unplaced');
    }
    if (coords.length > 0) {
      // Save the coordinates in the input.
      this.setFormValue(choiceNo, coords.join(';'));
    } else {
      // Empty the input.
      this.resetDragXY(choiceNo);
    }
  }
  /**
   * Save a certain value in the input of a choice.
   *
   * @param choiceNo Choice number.
   * @param value The value to set.
   */
  setFormValue(choiceNo, value) {
    this.doc.inputForChoice(choiceNo)?.setAttribute('value', value);
  }
  /**
   * Select a draggable element.
   *
   * @param drag Element.
   */
  selectDrag(drag) {
    // Deselect previous drags.
    this.deselectDrags();
    this.selected = drag;
    drag.classList.add('beingdragged');
    const itemNo = this.getItemNoForNode(drag);
    if (itemNo !== null) {
      drag.classList.remove(`item${itemNo}`);
    }
  }
  /**
   * Treat anchors inside an element, adding the core-link directive.
   *
   * @param el Element to treat.
   */
  treatAnchors(el) {
    Array.from(el.querySelectorAll('a')).forEach(anchor => {
      const linkDir = new _directives_link__WEBPACK_IMPORTED_MODULE_8__.CoreLinkDirective(new _angular_core__WEBPACK_IMPORTED_MODULE_9__.ElementRef(anchor));
      linkDir.capture = true;
      linkDir.ngOnInit();
    });
  }
  static #_ = (() => _staticBlock = () => this.COLOURS = ['#FFFFFF', '#B0C4DE', '#DCDCDC', '#D8BFD8', '#87CEFA', '#DAA520', '#FFD700', '#F0E68C'])();
}
/**
 * Encapsulates operations on dd area.
 */
_staticBlock();
class AddonQtypeDdMarkerQuestionDocStructure {
  constructor(container) {
    this.container = container;
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_3__.CoreLogger.getInstance('AddonQtypeDdMarkerQuestionDocStructure');
    this.topNode = this.container.querySelector('.addon-qtype-ddmarker-container');
    this.dragItemsArea = this.topNode?.querySelector('div.dragitems, div.draghomes') || null;
  }
  querySelector(element, selector) {
    if (!element) {
      return null;
    }
    return element.querySelector(selector);
  }
  querySelectorAll(element, selector) {
    if (!element) {
      return [];
    }
    return Array.from(element.querySelectorAll(selector));
  }
  bgImg() {
    return this.querySelector(this.topNode, '.dropbackground');
  }
  dragItems() {
    return this.querySelectorAll(this.dragItemsArea, '.dragitem');
  }
  dragItemsForChoice(choiceNo) {
    return this.querySelectorAll(this.dragItemsArea, `span.dragitem.choice${choiceNo}`);
  }
  dragItemForChoice(choiceNo, itemNo) {
    return this.querySelector(this.dragItemsArea, `span.dragitem.choice${choiceNo}.item${itemNo}`);
  }
  dragItemPlaceholder(choiceNo) {
    return this.querySelector(this.dragItemsArea, `span.dragplaceholder.choice${choiceNo}`);
  }
  dragItemBeingDragged(choiceNo) {
    return this.querySelector(this.dragItemsArea, `span.dragitem.beingdragged.choice${choiceNo}`);
  }
  dragItemHome(choiceNo) {
    return this.querySelector(this.dragItemsArea, `span.draghome.choice${choiceNo}, span.marker.choice${choiceNo}`);
  }
  dragItemHomes() {
    return this.querySelectorAll(this.dragItemsArea, 'span.draghome, span.marker');
  }
  getClassnameNumericSuffix(node, prefix) {
    if (node.classList.length) {
      const patt1 = new RegExp(`^${prefix}([0-9])+$`);
      const patt2 = new RegExp('([0-9])+$');
      for (let index = 0; index < node.classList.length; index++) {
        if (patt1.test(node.classList[index])) {
          const match = patt2.exec(node.classList[index]);
          return Number(match?.[0]);
        }
      }
    }
    this.logger.warn(`Prefix "${prefix}" not found in class names.`);
  }
  inputsForChoices() {
    return this.querySelectorAll(this.topNode, 'input.choices');
  }
  inputForChoice(choiceNo) {
    return this.querySelector(this.topNode, `input.choice${choiceNo}`);
  }
  markerTexts() {
    return this.querySelector(this.topNode, 'div.markertexts');
  }
}

/***/ },

/***/ 77748
/*!***********************************************************!*\
  !*** ./src/addons/qtype/ddmarker/classes/graphics_api.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeDdMarkerGraphicsApi: () => (/* binding */ AddonQtypeDdMarkerGraphicsApi)
/* harmony export */ });
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @static/dom */ 46171);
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
 * Graphics API for drag-and-drop markers question type.
 */
class AddonQtypeDdMarkerGraphicsApi {
  constructor(instance) {
    this.instance = instance;
  }
  /**
   * Add a shape.
   *
   * @param shapeAttribs Attributes for the shape: type and color.
   * @param shapeAttribs.type Shape type (rect, circle, etc.).
   * @param shapeAttribs.color Shape color.
   * @param styles Object with the styles for the shape (name -> value).
   * @returns The new shape.
   */
  addShape(shapeAttribs, styles) {
    const shape = document.createElementNS(AddonQtypeDdMarkerGraphicsApi.NS, shapeAttribs.type);
    shape.setAttribute('fill', shapeAttribs.color);
    shape.setAttribute('fill-opacity', '0.5');
    shape.setAttribute('stroke', 'black');
    for (const x in styles) {
      shape.setAttribute(x, String(styles[x]));
    }
    this.dropZone?.appendChild(shape);
    return shape;
  }
  /**
   * Clear the shapes.
   */
  clear() {
    const bgImg = this.instance.doc?.bgImg();
    const dropZones = this.instance.doc?.topNode?.querySelector('div.ddarea div.dropzones');
    const markerTexts = this.instance.doc?.markerTexts();
    const ddArea = this.instance.doc?.topNode?.querySelector('.ddarea');
    if (!bgImg || !dropZones || !markerTexts || !ddArea) {
      return;
    }
    const position = _static_dom__WEBPACK_IMPORTED_MODULE_0__.CoreDom.getRelativeElementPosition(bgImg, ddArea);
    dropZones.style.left = `${position.x}px`;
    dropZones.style.top = `${position.y}px`;
    dropZones.style.width = `${bgImg.width}px`;
    dropZones.style.height = `${bgImg.height}px`;
    markerTexts.style.left = `${position.x}px`;
    markerTexts.style.top = `${position.y}px`;
    markerTexts.style.width = `${bgImg.width}px`;
    markerTexts.style.height = `${bgImg.height}px`;
    if (!this.dropZone) {
      this.dropZone = document.createElementNS(AddonQtypeDdMarkerGraphicsApi.NS, 'svg');
      dropZones.appendChild(this.dropZone);
    } else {
      // Remove all children.
      while (this.dropZone.firstChild) {
        this.dropZone.removeChild(this.dropZone.firstChild);
      }
    }
    this.dropZone.style.width = `${bgImg.width}px`;
    this.dropZone.style.height = `${bgImg.height}px`;
    this.instance.shapes = [];
  }
  static #_ = (() => _staticBlock = () => this.NS = 'http://www.w3.org/2000/svg')();
}
_staticBlock();

/***/ },

/***/ 95329
/*!*********************************************************!*\
  !*** ./src/addons/qtype/ddmarker/component/ddmarker.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeDdMarkerComponent: () => (/* binding */ AddonQtypeDdMarkerComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/question/classes/base-question-component */ 1762);
/* harmony import */ var _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/question/services/question-helper */ 69319);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _classes_ddmarker__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../classes/ddmarker */ 43932);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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















const _c0 = ["questiontext"];
function AddonQtypeDdMarkerComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "core-alert-card", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 1, "core.question.howtodraganddrop"));
  }
}
function AddonQtypeDdMarkerComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "core-format-text", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("filterContentRenderingComplete", function AddonQtypeDdMarkerComponent_Conditional_0_Conditional_8_Template_core_format_text_filterContentRenderingComplete_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.ddAreaRendered());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("adaptImg", false)("component", ctx_r1.component)("componentId", ctx_r1.componentId)("text", ctx_r1.question.ddArea)("contextLevel", ctx_r1.contextLevel)("contextInstanceId", ctx_r1.contextInstanceId)("courseId", ctx_r1.courseId);
  }
}
function AddonQtypeDdMarkerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "core-loading", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "ion-item", 3)(3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](4, AddonQtypeDdMarkerComponent_Conditional_0_Conditional_4_Template, 2, 3, "core-alert-card", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "core-format-text", 5, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("afterRender", function AddonQtypeDdMarkerComponent_Conditional_0_Template_core_format_text_afterRender_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.textRendered());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](8, AddonQtypeDdMarkerComponent_Conditional_0_Conditional_8_Template, 1, 7, "core-format-text", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hideUntil", ctx_r1.question.loaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hidden", !ctx_r1.question.loaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx_r1.question.readOnly ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.componentId)("text", ctx_r1.question.text)("contextLevel", ctx_r1.contextLevel)("contextInstanceId", ctx_r1.contextInstanceId)("courseId", ctx_r1.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hidden", !ctx_r1.question.loaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx_r1.question.ddArea ? 8 : -1);
  }
}
/**
 * Component to render a drag-and-drop markers question.
 */
class AddonQtypeDdMarkerComponent extends _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_2__.CoreQuestionBaseComponent {
  constructor() {
    super(...arguments);
    this.questionTextEl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('questiontext', ...(ngDevMode ? [{
      debugName: "questionTextEl"
    }] : []));
    this.dropZones = []; // The drop zones received in the init object of the question.
    this.destroyed = false;
    this.textIsRendered = false;
    this.ddAreaisRendered = false;
  }
  /**
   * @inheritdoc
   */
  init() {
    if (!this.question) {
      this.onReadyPromise.resolve();
      return;
    }
    const questionElement = this.initComponent();
    if (!questionElement) {
      this.onReadyPromise.resolve();
      return;
    }
    // Get D&D area, form and question text.
    const ddArea = questionElement.querySelector('.ddarea');
    const ddForm = questionElement.querySelector('.ddform');
    if (!ddArea || !ddForm) {
      this.logger.warn('Aborting because of an error parsing question.', this.question.slot);
      this.onReadyPromise.resolve();
      return _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_3__.CoreQuestionHelper.showComponentError(this.onAbort);
    }
    // Build the D&D area HTML.
    this.question.ddArea = ddArea.outerHTML;
    const wrongParts = questionElement.querySelector('.wrongparts');
    if (wrongParts) {
      this.question.ddArea += wrongParts.outerHTML;
    }
    this.question.ddArea += ddForm.outerHTML;
    this.question.readOnly = false;
    if (this.question.initObjects) {
      // Moodle version = 3.5.
      if (this.question.initObjects.dropzones !== undefined) {
        this.dropZones = this.question.initObjects.dropzones;
      }
      if (this.question.initObjects.readonly !== undefined) {
        this.question.readOnly = !!this.question.initObjects.readonly;
      }
    } else if (this.question.amdArgs) {
      // Moodle version >= 3.6.
      let nextIndex = 1;
      // Moodle version >= 3.9, imgSrc is not specified, do not advance index.
      if (this.question.amdArgs[nextIndex] !== undefined && typeof this.question.amdArgs[nextIndex] !== 'boolean') {
        this.imgSrc = this.question.amdArgs[nextIndex];
        nextIndex++;
      }
      if (this.question.amdArgs[nextIndex] !== undefined) {
        this.question.readOnly = !!this.question.amdArgs[nextIndex];
      }
      nextIndex++;
      // Try to get drop zones from data attribute (Moodle 5.1+). If not found, fallback to old way of retrieving it.
      const dropZones = ddArea.querySelector('.dropzones');
      const visibleDropZones = dropZones?.dataset.visibledDropzones ? _static_text__WEBPACK_IMPORTED_MODULE_9__.CoreText.parseJSON(dropZones.dataset.visibledDropzones, null) : this.question.amdArgs[nextIndex];
      if (visibleDropZones) {
        this.dropZones = visibleDropZones;
      }
    }
    this.question.loaded = false;
    this.onReadyPromise.resolve();
  }
  /**
   * The question ddArea has been rendered.
   */
  ddAreaRendered() {
    this.ddAreaisRendered = true;
    if (this.textIsRendered) {
      this.questionRendered();
    }
  }
  /**
   * The question text has been rendered.
   */
  textRendered() {
    this.textIsRendered = true;
    if (this.ddAreaisRendered) {
      this.questionRendered();
    }
  }
  /**
   * The question has been rendered.
   */
  questionRendered() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.destroyed || !_this.question) {
        return;
      }
      // Download background image (3.6+ sites).
      let imgSrc = _this.imgSrc;
      const site = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSite();
      if (_this.imgSrc && site?.canDownloadFiles() && site.isSitePluginFileUrl(_this.imgSrc)) {
        imgSrc = yield _services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.getSrcByUrl(site.getId(), _this.imgSrc, _this.component, _this.componentId, 0, true, true);
      }
      const questionTextEl = _this.questionTextEl();
      if (questionTextEl) {
        yield _static_wait__WEBPACK_IMPORTED_MODULE_8__.CoreWait.waitForImages(questionTextEl.nativeElement);
      }
      // Should not happen, but just in case we avoid creating duplicated instances.
      _this.questionInstance?.destroy();
      // Create the instance.
      _this.questionInstance = new _classes_ddmarker__WEBPACK_IMPORTED_MODULE_6__.AddonQtypeDdMarkerQuestion(_this.hostElement, _this.question, !!_this.question.readOnly, _this.dropZones, imgSrc);
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.destroyed = true;
    this.questionInstance?.destroy();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonQtypeDdMarkerComponent_BaseFactory;
    return function AddonQtypeDdMarkerComponent_Factory(__ngFactoryType__) {
      return (ɵAddonQtypeDdMarkerComponent_BaseFactory || (ɵAddonQtypeDdMarkerComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](AddonQtypeDdMarkerComponent)))(__ngFactoryType__ || AddonQtypeDdMarkerComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: AddonQtypeDdMarkerComponent,
    selectors: [["addon-qtype-ddmarker"]],
    viewQuery: function AddonQtypeDdMarkerComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuerySignal"](ctx.questionTextEl, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [["questiontext", ""], [1, "addon-qtype-ddmarker-container"], [3, "hideUntil"], [1, "ion-text-wrap", 3, "hidden"], ["type", "info", 3, "message"], [3, "afterRender", "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"], [1, "fake-ion-item", "ion-text-wrap", 3, "hidden"], [3, "adaptImg", "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"], [3, "filterContentRenderingComplete", "adaptImg", "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"]],
    template: function AddonQtypeDdMarkerComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](0, AddonQtypeDdMarkerComponent_Conditional_0_Template, 9, 11, "div", 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.question && (ctx.question.text || ctx.question.text === "") ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonLabel, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_13__.CoreAlertCardComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_14__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_15__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  --cursor: pointer;\n}\n[_nghost-%COMP%]   .readonly[_ngcontent-%COMP%], \n[_nghost-%COMP%]   core-format-text[_ngcontent-%COMP%]     .readonly {\n  --cursor: auto;\n}\n\n.addon-qtype-ddmarker-container[_ngcontent-%COMP%] {\n  min-height: 80px;\n}\n\ncore-format-text[_ngcontent-%COMP%]     .ddarea, core-format-text[_ngcontent-%COMP%]     .ddform {\n  -webkit-user-select: none;\n          user-select: none;\n}\ncore-format-text[_ngcontent-%COMP%]     .d-none {\n  display: none;\n}\ncore-format-text[_ngcontent-%COMP%]     .qtext {\n  margin-bottom: 0.5em;\n  display: block;\n}\ncore-format-text[_ngcontent-%COMP%]     .droparea {\n  display: inline-block;\n}\ncore-format-text[_ngcontent-%COMP%]     div.droparea img {\n  border: 1px solid var(--core-dd-question-border);\n  max-width: 100%;\n}\ncore-format-text[_ngcontent-%COMP%]     .dropzones svg {\n  z-index: 3;\n}\ncore-format-text[_ngcontent-%COMP%]     .dragitem.beingdragged .markertext {\n  z-index: 5;\n  box-shadow: var(--core-dd-question-selected-shadow);\n}\ncore-format-text[_ngcontent-%COMP%]     .dragitems .dragitem, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .draghome, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .marker, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .dragitem, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .draghome, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .marker {\n  vertical-align: top;\n  cursor: var(--cursor);\n  position: relative;\n  margin: 10px;\n  display: inline-block;\n}\ncore-format-text[_ngcontent-%COMP%]     .dragitems .dragitem.dragplaceholder, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .draghome.dragplaceholder, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .marker.dragplaceholder, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .dragitem.dragplaceholder, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .draghome.dragplaceholder, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .marker.dragplaceholder {\n  display: none;\n  visibility: hidden;\n}\ncore-format-text[_ngcontent-%COMP%]     .dragitems .dragitem.dragplaceholder.active, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .draghome.dragplaceholder.active, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .marker.dragplaceholder.active, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .dragitem.dragplaceholder.active, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .draghome.dragplaceholder.active, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .marker.dragplaceholder.active {\n  display: inline-block;\n}\ncore-format-text[_ngcontent-%COMP%]     .dragitems .dragitem.unplaced, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .draghome.unplaced, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .marker.unplaced, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .dragitem.unplaced, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .draghome.unplaced, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .marker.unplaced {\n  position: relative;\n}\ncore-format-text[_ngcontent-%COMP%]     .dragitems .dragitem.placed, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .draghome.placed, \ncore-format-text[_ngcontent-%COMP%]     .dragitems .marker.placed, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .dragitem.placed, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .draghome.placed, \ncore-format-text[_ngcontent-%COMP%]     .draghomes .marker.placed {\n  position: absolute;\n  opacity: 0.6;\n}\ncore-format-text[_ngcontent-%COMP%]     .droparea .dragitem, \ncore-format-text[_ngcontent-%COMP%]     .droparea .marker {\n  cursor: var(--cursor);\n  position: absolute;\n  vertical-align: top;\n  z-index: 2;\n}\ncore-format-text[_ngcontent-%COMP%]     div.ddarea {\n  text-align: center;\n  position: relative;\n}\ncore-format-text[_ngcontent-%COMP%]     div.ddarea .dropzones, \ncore-format-text[_ngcontent-%COMP%]     div.ddarea .markertexts {\n  top: 0;\n  left: 0;\n  min-height: 80px;\n  position: absolute;\n  text-align: start;\n}\ncore-format-text[_ngcontent-%COMP%]     .dropbackground {\n  margin: 0 auto;\n}\ncore-format-text[_ngcontent-%COMP%]     div.dragitems div.draghome, \ncore-format-text[_ngcontent-%COMP%]     div.dragitems div.dragitem, \ncore-format-text[_ngcontent-%COMP%]     div.draghome, \ncore-format-text[_ngcontent-%COMP%]     div.drag, \ncore-format-text[_ngcontent-%COMP%]     div.draghomes div.marker, \ncore-format-text[_ngcontent-%COMP%]     div.marker, \ncore-format-text[_ngcontent-%COMP%]     div.drag {\n  font: 13px/1.231 arial, helvetica, clean, sans-serif;\n}\ncore-format-text[_ngcontent-%COMP%]     div.dragitems span.markertext, \ncore-format-text[_ngcontent-%COMP%]     div.draghomes span.markertext, \ncore-format-text[_ngcontent-%COMP%]     div.markertexts span.markertext {\n  margin: 0 5px;\n  z-index: 2;\n  background-color: var(--ion-item-background);\n  border: 2px solid var(--core-dd-question-border);\n  padding: 5px;\n  display: inline-block;\n  zoom: 1;\n  border-radius: 10px;\n  color: var(--ion-text-color);\n}\ncore-format-text[_ngcontent-%COMP%]     div.markertexts span.markertext {\n  z-index: 3;\n  background-color: var(--warning-tint);\n  border-style: solid;\n  border-width: 2px;\n  border-color: var(--warning);\n  position: absolute;\n  color: var(--gray-900);\n}\ncore-format-text[_ngcontent-%COMP%]     span.wrongpart {\n  background-color: var(--warning-tint);\n  border-style: solid;\n  border-width: 2px;\n  border-color: var(--warning);\n  padding: 5px;\n  border-radius: 10px;\n  opacity: 0.6;\n  margin: 5px;\n  display: inline-block;\n  color: var(--gray-900);\n}\ncore-format-text[_ngcontent-%COMP%]     div.dragitems img.target, \ncore-format-text[_ngcontent-%COMP%]     div.draghomes img.target {\n  position: absolute;\n  left: -7px; \n\n  top: -7px; \n\n}\ncore-format-text[_ngcontent-%COMP%]     div.dragitems div.draghome img.target, \ncore-format-text[_ngcontent-%COMP%]     div.draghomes div.marker img.target {\n  display: none;\n}\n\n:root.dark[_nghost-%COMP%]   core-format-text[_ngcontent-%COMP%]     div.dragitems img.target, :root.dark   [_nghost-%COMP%]   core-format-text[_ngcontent-%COMP%]     div.dragitems img.target, \n:root.dark[_nghost-%COMP%]   core-format-text[_ngcontent-%COMP%]     div.draghomes img.target, :root.dark   [_nghost-%COMP%]   core-format-text[_ngcontent-%COMP%]     div.draghomes img.target {\n  filter: brightness(0) invert(1);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvcXR5cGUvZGRtYXJrZXIvY29tcG9uZW50L2RkbWFya2VyLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0E7RUFDSSxpQkFBQTtBQUFKO0FBRUk7O0VBRUksY0FBQTtBQUFSOztBQUlBO0VBQ0ksZ0JBQUE7QUFESjs7QUFLSTtFQUNJLHlCQUFBO1VBQUEsaUJBQUE7QUFGUjtBQUtJO0VBQ0ksYUFBQTtBQUhSO0FBTUk7RUFDSSxvQkFBQTtFQUNBLGNBQUE7QUFKUjtBQU9JO0VBQ0kscUJBQUE7QUFMUjtBQVFJO0VBQ0ksZ0RBQUE7RUFDQSxlQUFBO0FBTlI7QUFTSTtFQUNJLFVBQUE7QUFQUjtBQVVJO0VBQ0ksVUFBQTtFQUNBLG1EQUFBO0FBUlI7QUFhUTs7Ozs7O0VBR0ksbUJBQUE7RUFDQSxxQkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLHFCQUFBO0FBUlo7QUFTWTs7Ozs7O0VBQ0ksYUFBQTtFQUNBLGtCQUFBO0FBRmhCO0FBSWdCOzs7Ozs7RUFDSSxxQkFBQTtBQUdwQjtBQUNZOzs7Ozs7RUFDSSxrQkFBQTtBQU1oQjtBQUpZOzs7Ozs7RUFDSSxrQkFBQTtFQUNBLFlBQUE7QUFXaEI7QUFMUTs7RUFFSSxxQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxVQUFBO0FBT1o7QUFISTtFQUNJLGtCQUFBO0VBQ0Esa0JBQUE7QUFLUjtBQUhJOztFQUVJLE1BQUE7RUFDQSxPQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FBS1I7QUFGSTtFQUNJLGNBQUE7QUFJUjtBQURJOzs7Ozs7O0VBT0ksb0RBQUE7QUFHUjtBQURJOzs7RUFHSSxhQUFBO0VBQ0EsVUFBQTtFQUNBLDRDQUFBO0VBQ0EsZ0RBQUE7RUFDQSxZQUFBO0VBQ0EscUJBQUE7RUFDQSxPQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtBQUdSO0FBREk7RUFDSSxVQUFBO0VBQ0EscUNBQUE7RUFDQSxtQkFBQTtFQUNBLGlCQUFBO0VBQ0EsNEJBQUE7RUFDQSxrQkFBQTtFQUNBLHNCQUFBO0FBR1I7QUFESTtFQUNJLHFDQUFBO0VBQ0EsbUJBQUE7RUFDQSxpQkFBQTtFQUNBLDRCQUFBO0VBQ0EsWUFBQTtFQUNBLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7RUFDQSxxQkFBQTtFQUNBLHNCQUFBO0FBR1I7QUFESTs7RUFFSSxrQkFBQTtFQUNBLFVBQUEsRUFBQSwrREFBQTtFQUNBLFNBQUEsRUFBQSx1REFBQTtBQUdSO0FBREk7O0VBRUksYUFBQTtBQUdSOztBQUdROztFQUVJLCtCQUFBO0FBQVoiLCJzb3VyY2VzQ29udGVudCI6WyIvLyBTdHlsZSBkZG1hcmtlciBjb250ZW50IGEgYml0LiBBbG1vc3QgYWxsIHRoZXNlIHN0eWxlcyBhcmUgY29waWVkIGZyb20gTW9vZGxlLlxuOmhvc3Qge1xuICAgIC0tY3Vyc29yOiBwb2ludGVyO1xuXG4gICAgLnJlYWRvbmx5LFxuICAgIGNvcmUtZm9ybWF0LXRleHQgOjpuZy1kZWVwIC5yZWFkb25seSB7XG4gICAgICAgIC0tY3Vyc29yOiBhdXRvO1xuICAgIH1cbn1cblxuLmFkZG9uLXF0eXBlLWRkbWFya2VyLWNvbnRhaW5lciB7XG4gICAgbWluLWhlaWdodDogODBweDsgLy8gVG8gZGlzcGxheSB0aGUgbG9hZGluZy5cbn1cblxuY29yZS1mb3JtYXQtdGV4dCA6Om5nLWRlZXAge1xuICAgIC5kZGFyZWEsIC5kZGZvcm0ge1xuICAgICAgICB1c2VyLXNlbGVjdDogbm9uZTtcbiAgICB9XG5cbiAgICAuZC1ub25lIHtcbiAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICB9XG5cbiAgICAucXRleHQge1xuICAgICAgICBtYXJnaW4tYm90dG9tOiAwLjVlbTtcbiAgICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgfVxuXG4gICAgLmRyb3BhcmVhIHtcbiAgICAgICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICAgIH1cblxuICAgIGRpdi5kcm9wYXJlYSBpbWcge1xuICAgICAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1jb3JlLWRkLXF1ZXN0aW9uLWJvcmRlcik7XG4gICAgICAgIG1heC13aWR0aDogMTAwJTtcbiAgICB9XG5cbiAgICAuZHJvcHpvbmVzIHN2ZyB7XG4gICAgICAgIHotaW5kZXg6IDM7XG4gICAgfVxuXG4gICAgLmRyYWdpdGVtLmJlaW5nZHJhZ2dlZCAubWFya2VydGV4dCB7XG4gICAgICAgIHotaW5kZXg6IDU7XG4gICAgICAgIGJveC1zaGFkb3c6IHZhcigtLWNvcmUtZGQtcXVlc3Rpb24tc2VsZWN0ZWQtc2hhZG93KTtcbiAgICB9XG5cbiAgICAuZHJhZ2l0ZW1zLCAvLyBQcmV2aW91cyB0byAzLjkuXG4gICAgLmRyYWdob21lcyB7XG4gICAgICAgIC5kcmFnaXRlbSwgLy8gUHJldmlvdXMgdG8gMy45LlxuICAgICAgICAuZHJhZ2hvbWUsXG4gICAgICAgIC5tYXJrZXIge1xuICAgICAgICAgICAgdmVydGljYWwtYWxpZ246IHRvcDtcbiAgICAgICAgICAgIGN1cnNvcjogdmFyKC0tY3Vyc29yKTtcbiAgICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgICAgICAgIG1hcmdpbjogMTBweDtcbiAgICAgICAgICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICAgICAgICAgICYuZHJhZ3BsYWNlaG9sZGVyIHtcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgICAgICAgICAgIHZpc2liaWxpdHk6IGhpZGRlbjtcblxuICAgICAgICAgICAgICAgICYuYWN0aXZlIHtcbiAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgJi51bnBsYWNlZCB7XG4gICAgICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgJi5wbGFjZWQge1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLjY7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAuZHJvcGFyZWEge1xuICAgICAgICAuZHJhZ2l0ZW0sXG4gICAgICAgIC5tYXJrZXIge1xuICAgICAgICAgICAgY3Vyc29yOiB2YXIoLS1jdXJzb3IpO1xuICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgdmVydGljYWwtYWxpZ246IHRvcDtcbiAgICAgICAgICAgIHotaW5kZXg6IDI7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBkaXYuZGRhcmVhIHtcbiAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgfVxuICAgIGRpdi5kZGFyZWEgLmRyb3B6b25lcyxcbiAgICBkaXYuZGRhcmVhIC5tYXJrZXJ0ZXh0cyB7XG4gICAgICAgIHRvcDogMDtcbiAgICAgICAgbGVmdDogMDtcbiAgICAgICAgbWluLWhlaWdodDogODBweDtcbiAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICB0ZXh0LWFsaWduOiBzdGFydDtcbiAgICB9XG5cbiAgICAuZHJvcGJhY2tncm91bmQge1xuICAgICAgICBtYXJnaW46IDAgYXV0bztcbiAgICB9XG5cbiAgICBkaXYuZHJhZ2l0ZW1zIGRpdi5kcmFnaG9tZSxcbiAgICBkaXYuZHJhZ2l0ZW1zIGRpdi5kcmFnaXRlbSxcbiAgICBkaXYuZHJhZ2hvbWUsXG4gICAgZGl2LmRyYWcsXG4gICAgZGl2LmRyYWdob21lcyBkaXYubWFya2VyLFxuICAgIGRpdi5tYXJrZXIsXG4gICAgZGl2LmRyYWcge1xuICAgICAgICBmb250OiAxM3B4LzEuMjMxIGFyaWFsLCBoZWx2ZXRpY2EsIGNsZWFuLCBzYW5zLXNlcmlmO1xuICAgIH1cbiAgICBkaXYuZHJhZ2l0ZW1zIHNwYW4ubWFya2VydGV4dCxcbiAgICBkaXYuZHJhZ2hvbWVzIHNwYW4ubWFya2VydGV4dCxcbiAgICBkaXYubWFya2VydGV4dHMgc3Bhbi5tYXJrZXJ0ZXh0IHtcbiAgICAgICAgbWFyZ2luOiAwIDVweDtcbiAgICAgICAgei1pbmRleDogMjtcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taW9uLWl0ZW0tYmFja2dyb3VuZCk7XG4gICAgICAgIGJvcmRlcjogMnB4IHNvbGlkIHZhcigtLWNvcmUtZGQtcXVlc3Rpb24tYm9yZGVyKTtcbiAgICAgICAgcGFkZGluZzogNXB4O1xuICAgICAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgICAgIHpvb206IDE7XG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgICAgIGNvbG9yOiB2YXIoLS1pb24tdGV4dC1jb2xvcik7XG4gICAgfVxuICAgIGRpdi5tYXJrZXJ0ZXh0cyBzcGFuLm1hcmtlcnRleHQge1xuICAgICAgICB6LWluZGV4OiAzO1xuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS13YXJuaW5nLXRpbnQpO1xuICAgICAgICBib3JkZXItc3R5bGU6IHNvbGlkO1xuICAgICAgICBib3JkZXItd2lkdGg6IDJweDtcbiAgICAgICAgYm9yZGVyLWNvbG9yOiB2YXIoLS13YXJuaW5nKTtcbiAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICBjb2xvcjogdmFyKC0tZ3JheS05MDApO1xuICAgIH1cbiAgICBzcGFuLndyb25ncGFydCB7XG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXdhcm5pbmctdGludCk7XG4gICAgICAgIGJvcmRlci1zdHlsZTogc29saWQ7XG4gICAgICAgIGJvcmRlci13aWR0aDogMnB4O1xuICAgICAgICBib3JkZXItY29sb3I6IHZhcigtLXdhcm5pbmcpO1xuICAgICAgICBwYWRkaW5nOiA1cHg7XG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgICAgIG9wYWNpdHk6IDAuNjtcbiAgICAgICAgbWFyZ2luOiA1cHg7XG4gICAgICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICAgICAgY29sb3I6IHZhcigtLWdyYXktOTAwKTtcbiAgICB9XG4gICAgZGl2LmRyYWdpdGVtcyBpbWcudGFyZ2V0LFxuICAgIGRpdi5kcmFnaG9tZXMgaW1nLnRhcmdldCB7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgbGVmdDogLTdweDsgLyogVGhpcyBtdXN0IGJlIGhhbGYgdGhlIHNpemUgb2YgdGhlIHRhcmdldCBpbWFnZSwgbWludXMgMC41LiAqL1xuICAgICAgICB0b3A6IC03cHg7IC8qIEluIG90aGVyIHdvcmRzLCB0aGlzIHdvcmtzIGZvciBhIDE1eDE1IGNyb3NzLWhhaXIuICovXG4gICAgfVxuICAgIGRpdi5kcmFnaXRlbXMgZGl2LmRyYWdob21lIGltZy50YXJnZXQsXG4gICAgZGl2LmRyYWdob21lcyBkaXYubWFya2VyIGltZy50YXJnZXQge1xuICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgIH1cbn1cblxuOmhvc3QtY29udGV4dCg6cm9vdC5kYXJrKSB7XG4gICAgY29yZS1mb3JtYXQtdGV4dCA6Om5nLWRlZXAge1xuICAgICAgICBkaXYuZHJhZ2l0ZW1zIGltZy50YXJnZXQsXG4gICAgICAgIGRpdi5kcmFnaG9tZXMgaW1nLnRhcmdldCB7XG4gICAgICAgICAgICBmaWx0ZXI6IGJyaWdodG5lc3MoMCkgaW52ZXJ0KDEpO1xuICAgICAgICB9XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_qtype_ddmarker_component_ddmarker_ts.js.map