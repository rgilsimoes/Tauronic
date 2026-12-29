use serde::Serialize;
use std::{fs::File, io::Read};
use tauri_plugin_dialog::DialogExt;

const MAX_PREVIEW_BYTES: u64 = 64 * 1024;
const READ_ERROR: &str = "Could not read the selected file.";

#[derive(Serialize)]
pub(crate) struct TextFilePreview {
    name: String,
    text: String,
}

#[tauri::command]
pub(crate) async fn pick_text_file(
    window: tauri::Window,
) -> Result<Option<TextFilePreview>, &'static str> {
    tauri::async_runtime::spawn_blocking(move || {
        let selection = window
            .dialog()
            .file()
            .set_parent(&window)
            .set_title("Choose a text file")
            .add_filter("Text files", &["txt"])
            .blocking_pick_file();
        let Some(selection) = selection else {
            return Ok(None);
        };

        let path = selection.into_path().map_err(|_| READ_ERROR)?;
        let name = path
            .file_name()
            .ok_or(READ_ERROR)?
            .to_string_lossy()
            .into_owned();
        let file = File::open(path).map_err(|_| READ_ERROR)?;
        if !file.metadata().map_err(|_| READ_ERROR)?.is_file() {
            return Err("Choose a regular text file.");
        }

        let mut bytes = Vec::new();
        file.take(MAX_PREVIEW_BYTES + 1)
            .read_to_end(&mut bytes)
            .map_err(|_| READ_ERROR)?;
        if bytes.len() as u64 > MAX_PREVIEW_BYTES {
            return Err("The file is larger than 64 KiB. Choose a smaller text file.");
        }
        let text = String::from_utf8(bytes).map_err(|_| "Choose a UTF-8 text file.")?;
        Ok(Some(TextFilePreview { name, text }))
    })
    .await
    .map_err(|_| READ_ERROR)?
}
