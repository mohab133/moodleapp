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

import { Component, OnDestroy, OnInit } from '@angular/core';

import { CoreSharedModule } from '@/core/shared.module';
import { CoreNavigator } from '@services/navigator';
import { CoreSites } from '@services/sites';
import { CoreEventObserver, CoreEvents } from '@static/events';
import {
    ADDONS_NOTIFICATIONS_MAIN_PAGE_NAME,
    ADDONS_NOTIFICATIONS_READ_CHANGED_EVENT,
    ADDONS_NOTIFICATIONS_READ_CRON_EVENT,
} from '@addons/notifications/constants';
import { AddonNotifications } from '@addons/notifications/services/notifications';

/**
 * Button that opens the notifications page, with a badge showing the number of unread notifications.
 *
 * It's used in the header of the main pages so notifications don't need their own tab in the bottom bar.
 */
@Component({
    selector: 'core-main-menu-notifications-button',
    templateUrl: 'notifications-button.html',
    styleUrl: 'notifications-button.scss',
    imports: [
        CoreSharedModule,
    ],
})
export class CoreMainMenuNotificationsButtonComponent implements OnInit, OnDestroy {

    unread = 0;

    protected readObserver?: CoreEventObserver;
    protected cronObserver?: CoreEventObserver;

    /**
     * @inheritdoc
     */
    ngOnInit(): void {
        this.updateUnreadCount();

        this.readObserver = CoreEvents.on(ADDONS_NOTIFICATIONS_READ_CHANGED_EVENT, () => {
            this.updateUnreadCount();
        });

        this.cronObserver = CoreEvents.on(ADDONS_NOTIFICATIONS_READ_CRON_EVENT, () => {
            this.updateUnreadCount();
        });
    }

    /**
     * Open the notifications page.
     *
     * @returns Promise resolved when done.
     */
    async open(): Promise<void> {
        await CoreNavigator.navigateToSitePath(ADDONS_NOTIFICATIONS_MAIN_PAGE_NAME);
    }

    /**
     * Update the number of unread notifications.
     *
     * @returns Promise resolved when done.
     */
    protected async updateUnreadCount(): Promise<void> {
        if (!CoreSites.getCurrentSiteId()) {
            this.unread = 0;

            return;
        }

        try {
            const result = await AddonNotifications.getUnreadNotificationsCount();

            this.unread = result.count;
        } catch {
            // Ignore errors, the badge is not critical.
        }
    }

    /**
     * @inheritdoc
     */
    ngOnDestroy(): void {
        this.readObserver?.off();
        this.cronObserver?.off();
    }

}
