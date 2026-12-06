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

import { Component, OnInit } from '@angular/core';

import { CoreSharedModule } from '@/core/shared.module';
import { CoreCourseHelper } from '@features/course/services/course-helper';
import { CoreMainMenuNotificationsButtonComponent } from '../../components/notifications-button/notifications-button';
import {
    CoreMainMenuTaskItem,
    CoreMainMenuTasksHelper,
} from '../../services/tasks-helper';

/**
 * Page that lists the upcoming assignments and quizzes of the student.
 */
@Component({
    selector: 'page-core-mainmenu-tasks',
    templateUrl: 'tasks.html',
    styleUrl: 'tasks.scss',
    imports: [
        CoreSharedModule,
        CoreMainMenuNotificationsButtonComponent,
    ],
})
export default class CoreMainMenuTasksPage implements OnInit {

    assignments: CoreMainMenuTaskItem[] = [];
    quizzes: CoreMainMenuTaskItem[] = [];
    loaded = false;
    hasError = false;

    /**
     * @inheritdoc
     */
    async ngOnInit(): Promise<void> {
        await this.load();
    }

    /**
     * Load the upcoming tasks.
     *
     * @returns Promise resolved when done.
     */
    async load(): Promise<void> {
        this.hasError = false;

        try {
            const tasks = await CoreMainMenuTasksHelper.getUpcomingTasks();

            this.assignments = tasks.assignments;
            this.quizzes = tasks.quizzes;
        } catch {
            this.hasError = true;
        } finally {
            this.loaded = true;
        }
    }

    /**
     * Refresh the tasks.
     *
     * @param event Refresher event.
     * @returns Promise resolved when done.
     */
    async refresh(event?: CustomEvent): Promise<void> {
        await this.load();

        (event?.target as HTMLIonRefresherElement | undefined)?.complete();
    }

    /**
     * Open a task.
     *
     * @param task Task to open.
     * @returns Promise resolved when done.
     */
    async openTask(task: CoreMainMenuTaskItem): Promise<void> {
        if (!task.instance || !task.modName) {
            return;
        }

        await CoreCourseHelper.navigateToModuleByInstance(task.instance, task.modName);
    }

}
