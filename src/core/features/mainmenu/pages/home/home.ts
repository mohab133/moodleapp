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
import { CorePromiseUtils } from '@static/promise-utils';
import { CoreNavigator } from '@services/navigator';
import { CoreCourses, CoreEnrolledCourseData } from '@features/courses/services/courses';
import { CORE_COURSES_MYCOURSES_PAGE_NAME } from '@features/courses/constants';
import { CoreCourseHelper } from '@features/course/services/course-helper';
import { CORE_SITEHOME_PAGE_NAME } from '@features/sitehome/constants';
import {
    AddonNotifications,
    AddonNotificationsGetReadType,
    AddonNotificationsNotificationMessageFormatted,
} from '@addons/notifications/services/notifications';
import { ADDONS_NOTIFICATIONS_MAIN_PAGE_NAME } from '@addons/notifications/constants';
import { CoreSiteLogoComponent } from '../../../../components/site-logo/site-logo';
import { CoreMainMenuUserButtonComponent } from '../../components/user-menu-button/user-menu-button';
import { CoreMainMenuNotificationsButtonComponent } from '../../components/notifications-button/notifications-button';
import { CoreMainMenuHomeDelegate } from '../../services/home-delegate';
import { CoreMainMenuTaskItem, CoreMainMenuTasksHelper } from '../../services/tasks-helper';
import { MAIN_MENU_HOME_PAGE_NAME, MAIN_MENU_TASKS_PAGE_NAME } from '../../constants';

/**
 * Number of courses displayed in the Home screen.
 */
const HOME_MAX_COURSES = 8;

/**
 * Number of tasks and notifications displayed in each Home section.
 */
const HOME_MAX_ITEMS = 3;

/**
 * Page that displays the Home of a student: courses, upcoming assignments, upcoming quizzes and recent notifications.
 */
@Component({
    selector: 'page-core-mainmenu-home',
    templateUrl: 'home.html',
    styleUrl: 'home.scss',
    imports: [
        CoreSharedModule,
        CoreSiteLogoComponent,
        CoreMainMenuUserButtonComponent,
        CoreMainMenuNotificationsButtonComponent,
    ],
})
export default class CoreMainMenuHomePage implements OnInit {

    courses: CoreEnrolledCourseData[] = [];
    assignments: CoreMainMenuTaskItem[] = [];
    quizzes: CoreMainMenuTaskItem[] = [];
    notifications: AddonNotificationsNotificationMessageFormatted[] = [];
    siteHomePage?: string;
    loaded = false;

    /**
     * @inheritdoc
     */
    async ngOnInit(): Promise<void> {
        await this.load();
    }

    /**
     * Load all the sections of the Home screen.
     *
     * @returns Promise resolved when done.
     */
    async load(): Promise<void> {
        await CorePromiseUtils.allPromisesIgnoringErrors([
            this.loadCourses(),
            this.loadTasks(),
            this.loadNotifications(),
            this.loadSiteHomeLink(),
        ]);

        this.loaded = true;
    }

    /**
     * Refresh the Home screen.
     *
     * @param event Refresher event.
     * @returns Promise resolved when done.
     */
    async refresh(event?: CustomEvent): Promise<void> {
        await this.load();

        (event?.target as HTMLIonRefresherElement | undefined)?.complete();
    }

    /**
     * Load the courses of the user.
     *
     * @returns Promise resolved when done.
     */
    protected async loadCourses(): Promise<void> {
        const courses = await CoreCourses.getUserCourses();

        this.courses = courses.slice(0, HOME_MAX_COURSES);
    }

    /**
     * Load the upcoming assignments and quizzes.
     *
     * @returns Promise resolved when done.
     */
    protected async loadTasks(): Promise<void> {
        const tasks = await CoreMainMenuTasksHelper.getUpcomingTasks();

        this.assignments = tasks.assignments.slice(0, HOME_MAX_ITEMS);
        this.quizzes = tasks.quizzes.slice(0, HOME_MAX_ITEMS);
    }

    /**
     * Load the latest notifications.
     *
     * @returns Promise resolved when done.
     */
    protected async loadNotifications(): Promise<void> {
        const notifications = await AddonNotifications.getNotificationsWithStatus(
            AddonNotificationsGetReadType.BOTH,
            { limit: HOME_MAX_ITEMS },
        );

        this.notifications = notifications;
    }

    /**
     * Check whether the site home is available, so it can still be reached from the Home screen.
     *
     * @returns Promise resolved when done.
     */
    protected async loadSiteHomeLink(): Promise<void> {
        const handlers = await CoreMainMenuHomeDelegate.getHandlersWhenLoaded();
        const siteHome = handlers.find((handler) => handler.page === CORE_SITEHOME_PAGE_NAME);

        this.siteHomePage = siteHome ? siteHome.page : undefined;
    }

    /**
     * Open a course.
     *
     * @param course Course to open.
     * @returns Promise resolved when done.
     */
    async openCourse(course: CoreEnrolledCourseData): Promise<void> {
        await CoreCourseHelper.getAndOpenCourse(course.id);
    }

    /**
     * Open a task (assignment or quiz).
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

    /**
     * Open the site home page.
     *
     * @returns Promise resolved when done.
     */
    async openSiteHome(): Promise<void> {
        if (!this.siteHomePage) {
            return;
        }

        await CoreNavigator.navigateToSitePath(`${MAIN_MENU_HOME_PAGE_NAME}/${this.siteHomePage}`);
    }

    /**
     * Go to the list of courses.
     *
     * @returns Promise resolved when done.
     */
    async seeAllCourses(): Promise<void> {
        await CoreNavigator.navigateToSitePath(CORE_COURSES_MYCOURSES_PAGE_NAME);
    }

    /**
     * Go to the list of tasks.
     *
     * @returns Promise resolved when done.
     */
    async seeAllTasks(): Promise<void> {
        await CoreNavigator.navigateToSitePath(MAIN_MENU_TASKS_PAGE_NAME);
    }

    /**
     * Go to the notifications page.
     *
     * @returns Promise resolved when done.
     */
    async seeAllNotifications(): Promise<void> {
        await CoreNavigator.navigateToSitePath(ADDONS_NOTIFICATIONS_MAIN_PAGE_NAME);
    }

}
