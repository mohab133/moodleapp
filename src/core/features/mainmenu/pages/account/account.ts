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

import { Component, OnDestroy, OnInit, viewChildren } from '@angular/core';
import { Subscription } from 'rxjs';

import { CoreConstants } from '@/core/constants';
import { CoreSharedModule } from '@/core/shared.module';
import { CoreDynamicComponent } from '@components/dynamic-component/dynamic-component';
import { ReloadableComponent } from '@coretypes/reloadable-component';
import { CoreFilter } from '@features/filter/services/filter';
import { CoreLoginHelper } from '@features/login/services/login-helper';
import { CORE_SETTINGS_PREFERENCES_PAGE_NAME } from '@features/settings/constants';
import { CoreUserAuthenticatedSupportConfig } from '@features/user/classes/support/authenticated-support-config';
import { CoreUserSupport } from '@features/user/services/support';
import { CoreUser, CoreUserProfile } from '@features/user/services/user';
import {
    CoreUserDelegate,
    CoreUserDelegateContext,
    CoreUserProfileHandlerType,
    CoreUserProfileListActionHandlerData,
    CoreUserProfileListHandlerData,
} from '@features/user/services/user-delegate';
import { CoreModals } from '@services/overlays/modals';
import { CoreAlerts } from '@services/overlays/alerts';
import { CoreNavigator } from '@services/navigator';
import { CoreSites } from '@services/sites';
import { Translate } from '@singletons';
import { CorePromiseUtils } from '@static/promise-utils';
import { CoreMainMenuNotificationsButtonComponent } from '../../components/notifications-button/notifications-button';
import { MAIN_MENU_MORE_PAGE_NAME } from '../../constants';

/**
 * Page that displays the account of the user: profile, account actions, preferences, switching accounts and logout.
 */
@Component({
    selector: 'page-core-mainmenu-account',
    templateUrl: 'account.html',
    styleUrl: 'account.scss',
    imports: [
        CoreSharedModule,
        CoreMainMenuNotificationsButtonComponent,
    ],
})
export default class CoreMainMenuAccountPage implements OnInit, OnDestroy {

    readonly dynamicComponents = viewChildren<CoreDynamicComponent<ReloadableComponent>>(CoreDynamicComponent);

    user?: CoreUserProfile;
    siteName = '';
    siteUrl = '';
    handlers: HandlerData[] = [];
    accountHandlers: HandlerData[] = [];
    handlersLoaded = false;
    displaySwitchAccount = true;
    displayContactSupport = false;
    removeAccountOnLogout = false;

    protected siteId?: string;
    protected subscription?: Subscription;

    /**
     * @inheritdoc
     */
    async ngOnInit(): Promise<void> {
        const currentSite = CoreSites.getRequiredCurrentSite();

        this.siteId = currentSite.getId();
        this.siteName = await currentSite.getSiteName();
        this.siteUrl = currentSite.getURL();
        this.displaySwitchAccount = !currentSite.isFeatureDisabled('NoDelegate_SwitchAccount');
        this.displayContactSupport = new CoreUserAuthenticatedSupportConfig(currentSite).canContactSupport();
        this.removeAccountOnLogout = !!CoreConstants.CONFIG.removeaccountonlogout;

        await this.loadData();
    }

    /**
     * Load the user profile and the account handlers.
     *
     * @returns Promise resolved when done.
     */
    async loadData(): Promise<void> {
        const siteInfo = CoreSites.getCurrentSite()?.getInfo();

        if (!siteInfo) {
            this.handlersLoaded = true;

            return;
        }

        try {
            this.user = await CoreUser.getProfile(siteInfo.userid);
        } catch {
            this.user = {
                id: siteInfo.userid,
                fullname: siteInfo.fullname,
                profileimageurl: siteInfo.userpictureurl,
            };
        }

        const defaultComponentData = {
            user: this.user,
            context: CoreUserDelegateContext.USER_MENU,
        };

        this.subscription?.unsubscribe();
        this.subscription = CoreUserDelegate.getProfileHandlersFor(this.user, CoreUserDelegateContext.USER_MENU)
            .subscribe((handlers) => {
                this.handlers = handlers
                    .filter((handler) => handler.type === CoreUserProfileHandlerType.LIST_ITEM)
                    .map((handler) => ({
                        name: handler.name,
                        ...handler.data,
                        componentData: 'componentData' in handler.data ? {
                            ...defaultComponentData,
                            ...(handler.data.componentData ?? {}),
                        } : undefined,
                    }));

                this.accountHandlers = handlers
                    .filter((handler) => handler.type === CoreUserProfileHandlerType.LIST_ACCOUNT_ITEM)
                    .map((handler) => ({
                        name: handler.name,
                        ...handler.data,
                        componentData: 'componentData' in handler.data ? {
                            ...defaultComponentData,
                            ...(handler.data.componentData ?? {}),
                        } : undefined,
                    }));

                const userId = this.user?.id ?? siteInfo.userid;

                this.handlersLoaded = CoreUserDelegate.areHandlersLoaded(userId, CoreUserDelegateContext.USER_MENU);
            });
    }

    /**
     * Refresh the data.
     *
     * @param event Refresher event.
     * @returns Promise resolved when done.
     */
    async refresh(event?: CustomEvent): Promise<void> {
        await CorePromiseUtils.ignoreErrors(Promise.all([
            this.user ? CoreUser.invalidateUserCache(this.user.id) : Promise.resolve(),
            ...(this.dynamicComponents()?.map((component) =>
                Promise.resolve(component.callComponentMethod('invalidateContent'))) ?? []),
        ]));

        await this.loadData();

        await CorePromiseUtils.allPromisesIgnoringErrors(
            this.dynamicComponents()?.map((component) => Promise.resolve(component.callComponentMethod('reloadContent'))),
        );

        (event?.target as HTMLIonRefresherElement | undefined)?.complete();
    }

    /**
     * Open the user profile.
     *
     * @returns Promise resolved when done.
     */
    async openUserProfile(): Promise<void> {
        const siteInfo = CoreSites.getCurrentSite()?.getInfo();

        if (!siteInfo) {
            return;
        }

        await CoreNavigator.navigateToSitePath('user/about', {
            params: {
                userId: siteInfo.userid,
            },
        });
    }

    /**
     * Open the app preferences.
     *
     * @returns Promise resolved when done.
     */
    async openPreferences(): Promise<void> {
        await CoreNavigator.navigateToSitePath(CORE_SETTINGS_PREFERENCES_PAGE_NAME);
    }

    /**
     * Open the More page, that contains every tool that is not in the bottom bar.
     *
     * @returns Promise resolved when done.
     */
    async openMoreOptions(): Promise<void> {
        await CoreNavigator.navigateToSitePath(MAIN_MENU_MORE_PAGE_NAME);
    }

    /**
     * An account handler was clicked.
     *
     * @param event Click event.
     * @param handler Handler that was clicked.
     * @returns Promise resolved when done.
     */
    async handlerClicked(event: Event, handler: CoreUserProfileListActionHandlerData): Promise<void> {
        if (!this.user) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        await handler.action(event, this.user, CoreUserDelegateContext.USER_MENU);
    }

    /**
     * Contact the site support.
     *
     * @returns Promise resolved when done.
     */
    async contactSupport(): Promise<void> {
        await CoreUserSupport.contact();
    }

    /**
     * Log out the user.
     *
     * @returns Promise resolved when done.
     */
    async logout(): Promise<void> {
        if (this.removeAccountOnLogout) {
            const siteName = this.siteName ?
                await CoreFilter.formatText(this.siteName, { clean: true, singleLine: true, filter: false }, [], this.siteId) :
                '';

            try {
                await CoreAlerts.confirmDelete(Translate.instant('core.login.confirmdeletesite', { sitename: siteName }));
            } catch {
                // User cancelled, stop.
                return;
            }
        }

        await CoreSites.logout({
            forceLogout: true,
            removeAccount: this.removeAccountOnLogout,
        });
    }

    /**
     * Show the account selector.
     *
     * @param event Click event.
     * @returns Promise resolved when done.
     */
    async switchAccounts(event: Event): Promise<void> {
        event.preventDefault();
        event.stopPropagation();

        const { CoreLoginSitesModalComponent } = await import('@features/login/components/sites-modal/sites-modal');

        await CoreModals.openSideModal<boolean>({
            component: CoreLoginSitesModalComponent,
            cssClass: 'core-modal-lateral core-modal-lateral-sm',
        });
    }

    /**
     * Add a new account.
     *
     * @returns Promise resolved when done.
     */
    async addAccount(): Promise<void> {
        await CoreLoginHelper.goToAddSite(true, true);
    }

    /**
     * Helper function to cast to the proper type in the template.
     *
     * @param handler Handler to cast.
     * @returns The same handler.
     */
    castHandlerType(handler: HandlerData): HandlerData {
        return handler;
    }

    /**
     * @inheritdoc
     */
    ngOnDestroy(): void {
        this.subscription?.unsubscribe();
    }

}

type HandlerData = CoreUserProfileListHandlerData & { name: string };
