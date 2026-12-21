# GitHub Desktop 4.0.1 简体中文补丁（实验版）

本补丁针对本机 Windows GitHub Desktop 4.0.1 构建制作。它是独立编写的社区界面补丁，不是 GitHub 官方语言包，不依赖旧版第三方汉化工具。

## 安装

1. 将 ZIP 解压到一个文件夹，保留其中全部文件。
2. 完全退出 GitHub Desktop。
3. 双击 `install.cmd`。需要 Node.js 18 或更新版本。
4. 出现 `Chinese UI patch installed` 后，重新打开 GitHub Desktop。

默认安装位置：`%LOCALAPPDATA%\GitHubDesktop\app-4.0.1\resources\app`。安装器检查版本和原始资源指纹，不匹配时会拒绝修改。自定义位置可以运行：

```powershell
node .\patch.cjs install --app-dir 'D:\实际安装目录\resources\app'
```

## 还原

完全退出 GitHub Desktop，然后双击 `restore.cmd`。原始入口文件备份保留在安装目录的 `.ghd-zh-cn-4.0.1-backup` 文件夹中。重复安装不会覆盖首次备份；入口文件如果被其他工具修改，还原器会停止，避免覆盖其他更改。

## 覆盖与限制

- 首版覆盖常用菜单、设置页、欢迎页、按钮、表单标签及部分操作提示。动态拼接文本、系统原生对话框、服务端错误等可能仍显示英文，不保证全界面汉化。
- 只调整已知界面区域中的字典匹配文字与提示属性，不翻译代码、差异视图、提交记录、仓库列表等内容区域，不修改输入框值。
- 英文菜单快捷键仍由原程序处理；汉化后部分菜单不再显示英文访问键下划线。
- 安装器只修改 `index.html` 并添加一个本地脚本，不替换 `main.js`、`renderer.js` 或 Git 程序，不读取或上传账户凭据，不加入自动更新服务。
- 应用升级后补丁可能消失；不要将此包用于其他版本。保留 `manifest.json` 及原始备份。
- 此包经过资源匹配和隔离环境测试；尚未完成实际 GitHub Desktop 的完整界面验证，也尚未验证全部真实窗口和工作流。

词典位于 `translations.json`，实际运行脚本是 `ghd-zh-cn-4.0.1.js`；修改词典不会自动重建运行脚本。

## 许可

本补丁源代码采用 MIT 许可证。GitHub Desktop 和 GitHub 商标属于其各自权利人。

