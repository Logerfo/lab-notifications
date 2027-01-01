import pify = require('pify');
import request = require('request');
import * as vscode from 'vscode';
import Config from './config';
import Utils from './utils';

class Statusbar {
    bell: vscode.StatusBarItem;
    config: { color?: string; hideIfNone?: boolean; popupNotifications?: boolean; privateToken?: string; refreshInterval?: number; url?: string; };
    all = 0;
    token?: string;

    async init() {
        this.initBell();
        this.update();
        vscode.workspace.onDidChangeConfiguration(this.update.bind(this));
        setInterval(this.update.bind(this), 30000);
    }

    initBell() {
        const config = Config.get();
        const alignment = config.alignment === 'left' ? vscode.StatusBarAlignment.Left : vscode.StatusBarAlignment.Right;
        this.bell = vscode.window.createStatusBarItem(alignment, -Infinity);
        this.bell.text = `$(tasklist)`;
        this.bell.command = 'lab-notifications.openInBrowser';
    }

    async update(force?: boolean) {
        this.config = Config.get();
        this.token = this.config.privateToken || process.env.LAB_NOTIFICATIONS_TOKEN || process.env.GITLAB_NOTIFICATIONS_TOKEN;
        if (!this.token) {
            return vscode.window.showErrorMessage('You need to provide a private token via the "lab-notifications.privateToken" setting or the "LAB_NOTIFICATIONS_TOKEN" environment variable');
        }
        await this.updateState(force);
        this.updateText();
        this.updateColor();
        this.updateTooltip();
        this.updateVisibility();
    }

    async updateState(force?: boolean) {
        if (force || (Date.now() - Utils.state.get('date', 0)) >= (this.config.refreshInterval * 1000)) { // Refresh
            const previous = Utils.state.get('all') as number | undefined;
            await Utils.state.update('date', Date.now());
            try {
                const headers = {
                    "PRIVATE-TOKEN": this.token
                };
                const result = await Promise.all([
                    pify(request)({ url: `${(this.config.url as string).replace(/\/$/, "")}/api/v4/todos`, headers })
                ]);
                await Utils.state.update('all', JSON.parse(result[0].body).length);
            } catch (e) { }
            const current = Utils.state.get('all', 0);
            if (this.config.popupNotifications && previous !== undefined && current > previous) {
                this.showPopup(current - previous, current);
            }
        }
        this.all = Utils.state.get('all', 0);
    }

    showPopup(newNotifications: number, total: number) {
        const open = 'Open';
        const plural = newNotifications > 1 ? 's' : '';
        vscode.window.showInformationMessage(`Lab Notifications: ${newNotifications} new notification${plural} (${total} total)`, open)
            .then(selection => {
                if (selection === open) {
                    vscode.commands.executeCommand('lab-notifications.openInBrowser');
                }
            });
    }

    updateText() {
        this.bell.text = this.all ? `$(tasklist) ${this.all}` : `$(tasklist)`;
    }

    updateColor() {
        const { color } = this.config;
        this.bell.color = this.all ? color : '';
    }

    updateTooltip() {
        this.bell.tooltip = `${this.all} Notifications`;
    }

    updateVisibility() {
        const { hideIfNone } = this.config;
        const isVisible = this.all || !hideIfNone;
        this.bell[isVisible ? 'show' : 'hide']();
    }
}

const statusbar = new Statusbar();

export default statusbar;
