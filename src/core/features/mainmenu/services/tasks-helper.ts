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

import { AddonCalendar, AddonCalendarGetEventsEvent } from '@addons/calendar/services/calendar';
import { CoreCourses } from '@features/courses/services/courses';
import { CoreTime } from '@static/time';
import { makeSingleton } from '@singletons';
import { MAIN_MENU_TASKS_DAYS_AHEAD } from '../constants';

/**
 * An upcoming task (assignment or quiz) shown in the student UI.
 */
export type CoreMainMenuTaskItem = {
    id: string; // Unique identifier for the list.
    name: string; // Activity name.
    courseId?: number; // Course ID.
    courseName?: string; // Course full name.
    modName?: string; // Module name (assign, quiz...).
    instance?: number; // Activity instance ID.
    time: number; // Timestamp used to sort the task.
    formattedTime: string; // Formatted date.
};

/**
 * Upcoming tasks split by type.
 */
export type CoreMainMenuUpcomingTasks = {
    assignments: CoreMainMenuTaskItem[]; // Upcoming assignments.
    quizzes: CoreMainMenuTaskItem[]; // Upcoming quizzes and exams.
};

/**
 * Helper to calculate the upcoming tasks of a student.
 *
 * Tasks are calculated from the site calendar: Moodle creates a calendar event for every assignment due date and every
 * quiz close date, so no new web service is needed.
 */
@Injectable({ providedIn: 'root' })
export class CoreMainMenuTasksHelperProvider {

    protected readonly assignmentModules = ['assign'];
    protected readonly quizModules = ['quiz'];

    /**
     * Get the upcoming assignments and quizzes of the current site.
     *
     * @param daysAhead Number of days to look ahead.
     * @returns Upcoming tasks.
     */
    async getUpcomingTasks(daysAhead: number = MAIN_MENU_TASKS_DAYS_AHEAD): Promise<CoreMainMenuUpcomingTasks> {
        const [events, courses] = await Promise.all([
            AddonCalendar.getEventsListInterval({ daysToStart: 0, daysInterval: daysAhead }),
            CoreCourses.getUserCourses(),
        ]);

        const courseNames = new Map<number, string>(courses.map((course) => [course.id, course.fullname]));

        const assignments: CoreMainMenuTaskItem[] = [];
        const quizzes: CoreMainMenuTaskItem[] = [];

        events.forEach((event) => {
            const modName = event.modulename ?? '';
            const isAssignment = this.assignmentModules.includes(modName);
            const isQuiz = this.quizModules.includes(modName);

            if ((!isAssignment && !isQuiz) || !event.instance) {
                return;
            }

            const item = this.toTaskItem(event, courseNames);

            if (isAssignment) {
                assignments.push(item);
            } else {
                quizzes.push(item);
            }
        });

        const sortByTime = (a: CoreMainMenuTaskItem, b: CoreMainMenuTaskItem): number => a.time - b.time;

        assignments.sort(sortByTime);
        quizzes.sort(sortByTime);

        return { assignments, quizzes };
    }

    /**
     * Convert a calendar event into a task item.
     *
     * @param event Calendar event.
     * @param courseNames Course names indexed by course ID.
     * @returns Task item.
     */
    protected toTaskItem(event: AddonCalendarGetEventsEvent, courseNames: Map<number, string>): CoreMainMenuTaskItem {
        return {
            id: `${event.modulename}-${event.instance}-${event.id}`,
            name: event.name,
            courseId: event.courseid,
            courseName: courseNames.get(event.courseid),
            modName: event.modulename,
            instance: event.instance,
            time: event.timestart,
            formattedTime: CoreTime.userDate(event.timestart * 1000),
        };
    }

}

export const CoreMainMenuTasksHelper = makeSingleton(CoreMainMenuTasksHelperProvider);
