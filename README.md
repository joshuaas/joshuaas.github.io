# Zhiyong Yang · 杨智勇

[个人主页](https://joshuaas.github.io/) 使用静态 HTML、CSS 和 JavaScript，入口为 `index.html`。

## 本地预览

在仓库根目录运行以下命令，在浏览器中打开 <http://127.0.0.1:8765/>。按 Ctrl+C 停止预览。

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

## 发布

在仓库的 **Settings → Pages** 选择 **Deploy from a branch**，分支为 `master`，目录为 `/ (root)`。保留根目录的 `.nojekyll`。推送到 `master` 后由 GitHub Pages 直接发布静态文件。

## 内容维护

各目录的 `index.html` 包含首次加载时显示的内容。站内跳转和语言切换会用 JavaScript 重新渲染页面。修改内容时，注意同步静态 HTML 和对应的数据或模板。

每次修改共享脚本后，将所有页面引用该脚本的 `?v=` 更新为文件 SHA-256 的前 12 位小写十六进制字符，避免浏览器沿用旧数据。发布前从首页点击论文新闻，确认筛选结果与新闻一致，并检查重置后最新年份仍在列表顶部。

- 学生资料在 `data.js`，学生分组标题在 `pages.js` 的 `students()` 中。
- 课件、板书和补充材料在 `assets/teaching/章节编号/` 下，分别使用 `slides/`、`board_notes/` 和 `additional_materials/`。新增、移动或删除 PDF 时，同步更新 `course-data.js` 和 `teaching/index.html` 的下载链接。
- 报告的原始文件保留在 `assets/img/talks/`，新版展示的海报在 `assets/talks/`。报告链接在 `data.js` 和 `talk/index.html` 中。
