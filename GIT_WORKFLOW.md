# Git 分支與版控工作流

依《Git 驅動開發工作流 — 技術工程與架構指南 v1.0》調整，適用於本專案（行銷ERP_v3：純前端靜態頁面，暫無後端／CI）。

## 分支結構

| 分支 | 角色 | 規則 |
|---|---|---|
| `main` | 生產環境（Production） | 不可直接 commit / push，一律經 PR 或本機合併檢查後才進入 |
| `develop` | 測試 / 開發主幹（Staging） | 所有 feature、fix 分支先合併到這裡，穩定後才進 `main` |

## 分支命名

| 類型 | 格式 | 範例 |
|---|---|---|
| 新功能 | `feat/<簡短描述>` | `feat/admin-analyze` |
| 問題修復 | `fix/<簡短描述>` | `fix/theme-toggle-bug` |

## Commit 規範（Conventional Commits）

`feat:` 新功能　`fix:` 修復　`refactor:` 重構　`test:` 測試　`docs:` 文件

範本已放在 `.gitmessage`，執行過 `git config commit.template .gitmessage`（見下方）後，`git commit` 會自動帶出提示格式。

## 開發流程

1. 從最新的 `develop` 切出 `feat/...` 或 `fix/...` 分支。
2. 開發並自我測試（本機執行 `python serve.py` 手動驗證）。
3. 合併前自我檢查：改動檔案是否精簡（建議 ≤ 4 個檔案）、有沒有夾帶不相關的變更。
4. 合併回 `develop`，本機測過沒問題後，再合併進 `main`（＝視為可上線版本）。

```
git checkout develop
git pull                      # 有 remote 之後才需要
git checkout -b feat/xxx
# ...開發...
git add <相關檔案>
git commit                    # 套用 commit template
git checkout develop
git merge feat/xxx
# 測試沒問題
git checkout main
git merge develop
```

## 相較原手冊，目前先簡化掉的部分

專案目前是純前端靜態頁、本機執行、還沒有 GitHub remote，所以以下項目先不做：

- CI 自動化測試（GitHub Actions）— 需先接上 GitHub remote 才能設定
- AI 二輪 Lint 自動修復 commit
- DB migration、零停機部署（Expand-Contract、Graceful Shutdown）— 本專案沒有後端／資料庫

## 之後要接上完整流程，需要

1. 建立 GitHub repo 並設定 remote（`git remote add origin <repo網址>`）
2. 在 GitHub 對 `main` 開啟 Branch Protection Rules（禁止直接 push，需經 PR）
3. 加上 GitHub Actions workflow，做自動化測試 / 部署（例如部署到 GitHub Pages）
4. 之後每個 PR 走三道關卡：① CI 綠勾　② AI 二輪 Lint　③ Peer Review

## 目前的部署方式

還沒有正式 production 主機，`main` 分支即代表「可上線」版本。之後若要架 GitHub Pages，可另外設定 Actions，在合併進 `main` 後自動部署。
