// ============================================================
// Schedule Maker — Google Apps Script 同步後端 (v2 - CORS fixed)
// ============================================================
// 設定步驟：
// 1. 打開 https://script.google.com
// 2. 把這整份程式碼貼上 Code.gs（取代原有內容）
// 3. 點上方「部署」→「管理部署」→ 點鉛筆圖示編輯
//    （如果是新專案：「部署」→「新增部署」）
// 4. 類型：「網路應用程式」
// 5. 執行身分：「我」
// 6. 誰可以存取：「所有人」
// 7. 點「部署」→ 複製 Web App URL
// 8. 把 URL 貼到排班工具的 History 面板
// ============================================================

const FILE_NAME = 'schedule_history.json';
const FOLDER_NAME = 'Schedule Maker';

function getOrCreateFolder() {
  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(FOLDER_NAME);
}

function getOrCreateFile() {
  const folder = getOrCreateFolder();
  const files = folder.getFilesByName(FILE_NAME);
  if (files.hasNext()) return files.next();
  return folder.createFile(
    FILE_NAME,
    JSON.stringify({ history: [], staffColors: {}, staff: [] }),
    'application/json'
  );
}

function corsResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = (e.parameter && e.parameter.action) || 'load';

  try {
    if (action === 'load') {
      const file = getOrCreateFile();
      const content = file.getBlob().getDataAsString();
      return corsResponse(JSON.parse(content));
    }

    if (action === 'save') {
      const raw = e.parameter.data;
      if (!raw) return corsResponse({ error: 'No data provided' });
      const parsed = JSON.parse(decodeURIComponent(raw));
      const file = getOrCreateFile();
      file.setContent(JSON.stringify(parsed));
      return corsResponse({ ok: true, savedAt: new Date().toISOString() });
    }

    return corsResponse({ error: 'Unknown action: ' + action });

  } catch (err) {
    return corsResponse({ error: err.toString() });
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const file = getOrCreateFile();
    file.setContent(JSON.stringify(payload));
    return corsResponse({ ok: true });
  } catch (err) {
    return corsResponse({ error: err.toString() });
  }
}
