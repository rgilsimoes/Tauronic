#[cfg(target_os = "android")]
mod notifications;
#[cfg(target_os = "android")]
use notifications::send_demo_notification;
#[cfg(target_os = "macos")]
mod open_file;
#[cfg(target_os = "macos")]
use open_file::pick_text_file;

// Learn more about Tauri commands at https://tauri.app/v1/guides/features/command
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();
    #[cfg(target_os = "android")]
    let builder = builder
        .plugin(tauri_plugin_barcode_scanner::init())
        .plugin(tauri_plugin_notification::init())
        .invoke_handler(tauri::generate_handler![greet, send_demo_notification]);
    #[cfg(target_os = "macos")]
    let builder = builder
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![greet, pick_text_file]);
    #[cfg(not(any(target_os = "android", target_os = "macos")))]
    let builder = builder.invoke_handler(tauri::generate_handler![greet]);

    builder
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
