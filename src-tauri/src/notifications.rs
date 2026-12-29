use serde::Serialize;
use tauri::{plugin::PermissionState, AppHandle};
use tauri_plugin_notification::NotificationExt;

#[derive(Serialize)]
#[serde(rename_all = "snake_case")]
pub(crate) enum NotificationResult {
    Sent,
    PermissionDenied,
}

#[tauri::command]
pub(crate) async fn send_demo_notification(app: AppHandle) -> Result<NotificationResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let notification = app.notification();
        let permission = notification
            .permission_state()
            .map_err(|error| error.to_string())?;
        if permission != PermissionState::Granted {
            let permission = notification
                .request_permission()
                .map_err(|error| error.to_string())?;
            if permission != PermissionState::Granted {
                return Ok(NotificationResult::PermissionDenied);
            }
        }

        notification
            .builder()
            .title("Tauronic")
            .body("This is a local notification from Tauronic.")
            .show()
            .map_err(|error| error.to_string())?;
        Ok(NotificationResult::Sent)
    })
    .await
    .map_err(|error| error.to_string())?
}
