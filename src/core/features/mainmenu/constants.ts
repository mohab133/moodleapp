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

export const MAIN_MENU_NUM_MAIN_HANDLERS = 4;
export const MAIN_MENU_ITEM_MIN_WIDTH = 72; // Min with of every item, based on 5 items on a 360 pixel wide screen.
export const MAIN_MENU_HOME_PAGE_NAME = 'home';
export const MAIN_MENU_MORE_PAGE_NAME = 'more';

export const MAIN_MENU_HANDLER_BADGE_UPDATED_EVENT = 'main_menu_handler_badge_updated';
export const MAIN_MENU_VISIBILITY_UPDATED_EVENT = 'main_menu_visbility_updated';

export const MAIN_MENU_FEATURE_PREFIX = 'CoreMainMenuDelegate_';

export const CORE_HOME_COMPONENT_NAME = 'CoreHome';

/**
 * Pacement of the main menu in the app.
 */
export enum CoreMainMenuPlacement {
    SIDE = 'side',
    BOTTOM = 'bottom',
}

/**
 * Menoufia student UI: page name of the Tasks tab.
 */
export const MAIN_MENU_TASKS_PAGE_NAME = 'tasks';

/**
 * Menoufia student UI: page name of the Account tab.
 */
export const MAIN_MENU_ACCOUNT_PAGE_NAME = 'account';

/**
 * Menoufia student UI: maximum number of items displayed in the main menu.
 */
export const MAIN_MENU_MAX_ITEMS = 4;

/**
 * Menoufia student UI: whether the "More" tab is displayed in the main menu. The More page is reachable from the
 * Account tab, so the bottom bar only shows Home, Courses, Tasks and Account.
 */
export const MAIN_MENU_SHOW_MORE_TAB = false;

/**
 * Menoufia student UI: component name of the Tasks main menu handler.
 */
export const CORE_MAIN_MENU_TASKS_COMPONENT_NAME = 'CoreMainMenuTasks';

/**
 * Menoufia student UI: component name of the Account main menu handler.
 */
export const CORE_MAIN_MENU_ACCOUNT_COMPONENT_NAME = 'CoreMainMenuAccount';

/**
 * Menoufia student UI: number of days ahead used to calculate upcoming tasks.
 */
export const MAIN_MENU_TASKS_DAYS_AHEAD = 60;
