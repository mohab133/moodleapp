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

import { Injectable } from '@angular/core';

import { makeSingleton } from '@singletons';
import { CoreMainMenuHandler, CoreMainMenuPageNavHandlerData } from '../mainmenu-delegate';
import { CORE_MAIN_MENU_TASKS_COMPONENT_NAME, MAIN_MENU_TASKS_PAGE_NAME } from '../../constants';

/**
 * Handler to add the Tasks tab into the main menu.
 */
@Injectable({ providedIn: 'root' })
export class CoreMainMenuTasksHandlerService implements CoreMainMenuHandler {

    name = CORE_MAIN_MENU_TASKS_COMPONENT_NAME;
    priority = 800;

    /**
     * @inheritdoc
     */
    async isEnabled(): Promise<boolean> {
        return true;
    }

    /**
     * @inheritdoc
     */
    getDisplayData(): CoreMainMenuPageNavHandlerData {
        return {
            icon: 'fas-list-check',
            title: 'core.mainmenu.tasks',
            page: MAIN_MENU_TASKS_PAGE_NAME,
            class: 'core-mainmenu-tasks-handler',
        };
    }

}

export const CoreMainMenuTasksHandler = makeSingleton(CoreMainMenuTasksHandlerService);
