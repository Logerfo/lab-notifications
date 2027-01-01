# Changelog

## Unreleased
New configuration: `lab-notifications.popupNotifications`. When enabled, a pop-up notification is shown whenever new notifications arrive (fixes #18).
Fixed the build with TypeScript 7.

## 1.0.0 - 2023-08-26
Changed the extension name to Lab Notifications.  
Changed the extension icon.  
These changes were requested by GitLab for intellectual property reasons. See #34 for more information.  
The name change implies in breaking changes in URLs and settings. Just remove the "git" prefix and you're good to go. GitHub will keep old references. The token environment variable still works for both old and new names, prioritizing the new one.

## 0.0.8 - 2019-11-18
Added support for token as environment variable (fixes #23).

## 0.0.7 - 2019-05-13
Removed the command from the palette.

## 0.0.6 - 2019-05-02
Fixed wrong status bar icon.

## 0.0.5 - 2019-03-13
New extension icon (based on the new status bar icon).  
Performance improvements.

## 0.0.4 - 2019-02-07
New status bar icon.

## 0.0.3 - 2018-11-29
New configuration: `lab-notifications.color`.  
The `lab-notifications.aligment` configuration is now an enum.  
Added installation steps to the "readme".  

## 0.0.2 - 2018-11-27
Added extension icon.  
Fixed crash when opening in browser.

## 0.0.1 - 2018-11-27
Initial release.
