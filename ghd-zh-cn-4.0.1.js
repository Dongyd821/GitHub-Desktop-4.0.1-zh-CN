/* GitHub Desktop 4.0.1 community zh-CN UI patch. MIT. No network access. */
(() => {
  'use strict';
  if (window.__ghdZhCN401) return;
  window.__ghdZhCN401 = true;
  const dictionary = Object.freeze({
  "File": "文件",
  "Edit": "编辑",
  "View": "视图",
  "Repository": "仓库",
  "Branch": "分支",
  "Help": "帮助",
  "New repository…": "新建仓库…",
  "Add local repository…": "添加本地仓库…",
  "Clone repository…": "克隆仓库…",
  "Options…": "选项…",
  "Exit": "退出",
  "Undo": "撤销",
  "Redo": "重做",
  "Cut": "剪切",
  "Copy": "复制",
  "Paste": "粘贴",
  "Select all": "全选",
  "Find": "查找",
  "Changes": "更改",
  "History": "历史记录",
  "Show sidebar": "显示侧边栏",
  "Show repository list": "显示仓库列表",
  "Show branches list": "显示分支列表",
  "Zoom in": "放大",
  "Zoom out": "缩小",
  "Reset zoom": "重置缩放",
  "Toggle full screen": "切换全屏",
  "Toggle developer tools": "切换开发者工具",
  "Pull": "拉取",
  "Push": "推送",
  "Fetch": "获取",
  "Fetch origin": "获取 origin",
  "Pull origin": "拉取 origin",
  "Push origin": "推送 origin",
  "Fetching origin": "正在获取 origin",
  "Publish repository": "发布仓库",
  "Publish branch": "发布分支",
  "Open in GitHub": "在 GitHub 中打开",
  "View on GitHub": "在 GitHub 上查看",
  "Show in Explorer": "在文件资源管理器中显示",
  "Open in Explorer": "在文件资源管理器中打开",
  "Open in Command Prompt": "在命令提示符中打开",
  "Open in PowerShell": "在 PowerShell 中打开",
  "Open in Visual Studio Code": "在 Visual Studio Code 中打开",
  "Repository settings…": "仓库设置…",
  "Repository settings": "仓库设置",
  "Remove…": "移除…",
  "New branch…": "新建分支…",
  "Rename…": "重命名…",
  "Delete…": "删除…",
  "Merge into current branch…": "合并到当前分支…",
  "Rebase current branch…": "变基当前分支…",
  "Compare to branch…": "与分支比较…",
  "Update from default branch": "从默认分支更新",
  "About GitHub Desktop": "关于 GitHub Desktop",
  "Check for updates…": "检查更新…",
  "Release notes": "发行说明",
  "GitHub Desktop help": "GitHub Desktop 帮助",
  "Report issue…": "报告问题…",
  "Show logs in Explorer": "在文件资源管理器中显示日志",
  "Options": "选项",
  "Preferences": "偏好设置",
  "Accounts": "账户",
  "Integrations": "集成",
  "Appearance": "外观",
  "Notifications": "通知",
  "Prompts": "确认提示",
  "Advanced": "高级",
  "Accessibility": "无障碍",
  "Save": "保存",
  "Cancel": "取消",
  "Close": "关闭",
  "OK": "确定",
  "Continue": "继续",
  "Back": "返回",
  "Next": "下一步",
  "Done": "完成",
  "Retry": "重试",
  "Try again": "重试",
  "Choose…": "选择…",
  "Browse…": "浏览…",
  "Learn more": "了解更多",
  "Learn more…": "了解更多…",
  "Sign in": "登录",
  "Sign out": "退出登录",
  "Sign in to GitHub.com": "登录 GitHub.com",
  "Sign in to GitHub Enterprise": "登录 GitHub Enterprise",
  "Continue with browser": "使用浏览器继续",
  "Add account": "添加账户",
  "Remove account": "移除账户",
  "Sign in to GitHub.com or GitHub Enterprise to access your repositories.": "登录 GitHub.com 或 GitHub Enterprise 以访问你的仓库。",
  "Theme": "主题",
  "Light": "浅色",
  "Dark": "深色",
  "System": "跟随系统",
  "Loading system theme": "正在加载系统主题",
  "Formatting": "格式",
  "Date format": "日期格式",
  "Time format": "时间格式",
  "Number format": "数字格式",
  "Prefer absolute dates over relative": "优先显示绝对日期",
  "Miscellaneous": "其他",
  "Diff tab size": "差异视图制表符宽度",
  "Always show worktree list": "始终显示工作树列表",
  "4 (default)": "4（默认）",
  "External editor": "外部编辑器",
  "External Editor": "外部编辑器",
  "Shell": "终端",
  "Configure custom editor…": "配置自定义编辑器…",
  "Configure custom shell…": "配置自定义终端…",
  "App location": "应用程序位置",
  "Path": "路径",
  "Arguments": "参数",
  "Learn more about GitHub Copilot": "了解 GitHub Copilot",
  "Experience agent-driven development built natively on GitHub.": "体验 GitHub 原生集成的智能体辅助开发。",
  "Name": "名称",
  "Email": "电子邮件",
  "Email address": "电子邮件地址",
  "Default branch": "默认分支",
  "Default branch name": "默认分支名称",
  "Edit global Git config": "编辑全局 Git 配置",
  "Edit global Git config…": "编辑全局 Git 配置…",
  "Git configuration": "Git 配置",
  "Use GitHub account name and email": "使用 GitHub 账户名称和邮箱",
  "Background updates": "后台更新",
  "Show status icons in the repository list": "在仓库列表中显示状态图标",
  "Usage": "使用情况",
  "Help GitHub Desktop improve by submitting": "通过提交使用情况统计帮助改进 GitHub Desktop",
  "usage stats": "使用情况统计",
  "Network and credentials": "网络与凭据",
  "Use system OpenSSH (recommended)": "使用系统 OpenSSH（推荐）",
  "Use Git Credential Manager": "使用 Git Credential Manager",
  "These icons indicate which repositories have local or remote changes, and require the periodic fetching of repositories that are not currently selected.": "这些图标表示哪些仓库存在本地或远程更改，需要定期获取当前未选中仓库的远程信息。",
  "Turning this off will not stop the periodic fetching of your currently selected repository, but may improve overall app performance for users with many repositories.": "关闭此选项后，仍会定期获取当前仓库的远程信息；如果仓库较多，关闭它可能改善应用性能。",
  "Enable notifications": "启用通知",
  "Show notifications": "显示通知",
  "Show desktop notifications": "显示桌面通知",
  "Underline links": "为链接添加下划线",
  "Show check marks in the diff": "在差异视图中显示勾选标记",
  "Confirmations": "操作确认",
  "Confirm before removing a repository": "移除仓库前确认",
  "Confirm before discarding changes": "放弃更改前确认",
  "Confirm before force pushing": "强制推送前确认",
  "Uncommitted changes": "未提交的更改",
  "Let's get started!": "开始使用！",
  "Add a repository to GitHub Desktop to start collaborating": "将仓库添加到 GitHub Desktop，开始协作",
  "Your repositories": "你的仓库",
  "Filter your repositories": "筛选你的仓库",
  "Refresh the list of repositories": "刷新仓库列表",
  "Create a tutorial repository…": "创建教程仓库…",
  "Clone a repository from the Internet…": "从互联网克隆仓库…",
  "Create a New Repository on your local drive…": "在本地磁盘上创建新仓库…",
  "Add an Existing Repository from your local drive…": "从本地磁盘添加已有仓库…",
  "ProTip!": "小提示！",
  "You can drag & drop an existing repository folder here to add it to Desktop": "将已有仓库文件夹拖到这里，即可添加到 GitHub Desktop",
  "Current repository": "当前仓库",
  "Current branch": "当前分支",
  "Filter": "筛选",
  "Filter repositories": "筛选仓库",
  "Filter branches": "筛选分支",
  "Recent": "最近使用",
  "All repositories": "所有仓库",
  "Local repositories": "本地仓库",
  "Other": "其他",
  "No repositories found": "未找到仓库",
  "No branches found": "未找到分支",
  "Summary (required)": "摘要（必填）",
  "Summary": "摘要",
  "Description": "说明",
  "Description (optional)": "说明（可选）",
  "Commit": "提交",
  "Commit to": "提交到",
  "Commit changes": "提交更改",
  "Commit all changes": "提交所有更改",
  "Amend last commit": "修改上一次提交",
  "Undo commit": "撤销提交",
  "Revert this commit": "还原此次提交",
  "Copy SHA": "复制 SHA",
  "Copy commit ID": "复制提交 ID",
  "View commit on GitHub": "在 GitHub 上查看提交",
  "No local changes": "没有本地更改",
  "No changes": "没有更改",
  "No changes to commit": "没有可提交的更改",
  "No file selected": "未选择文件",
  "No files selected": "未选择文件",
  "Select a file to view changes": "选择文件以查看更改",
  "Open repository": "打开仓库",
  "Create repository": "创建仓库",
  "Clone": "克隆",
  "Clone a repository": "克隆仓库",
  "Create a new repository": "创建新仓库",
  "Add local repository": "添加本地仓库",
  "Local path": "本地路径",
  "Repository name": "仓库名称",
  "Repository URL": "仓库 URL",
  "URL": "URL",
  "Git ignore": "Git 忽略规则",
  "License": "许可证",
  "Initialize this repository with a README": "使用 README 初始化此仓库",
  "Keep this code private": "将此代码设为私有",
  "Organization": "组织",
  "New branch": "新建分支",
  "Create branch": "创建分支",
  "Choose a branch": "选择分支",
  "Choose a repository": "选择仓库",
  "Switch branch": "切换分支",
  "Rename branch": "重命名分支",
  "Delete branch": "删除分支",
  "Merge": "合并",
  "Rebase": "变基",
  "Compare": "比较",
  "Default": "默认",
  "Recent branches": "最近使用的分支",
  "Other branches": "其他分支",
  "Pull requests": "拉取请求",
  "Create pull request": "创建拉取请求",
  "Preview pull request": "预览拉取请求",
  "Open pull request": "打开拉取请求",
  "No pull requests": "没有拉取请求",
  "Stash changes": "暂存更改",
  "Stashed changes": "暂存的更改",
  "Restore": "恢复",
  "Restore changes": "恢复更改",
  "Discard": "放弃",
  "Discard changes…": "放弃更改…",
  "Discard all changes…": "放弃所有更改…",
  "Discard changes": "放弃更改",
  "Discard all changes": "放弃所有更改",
  "Discard stash": "丢弃暂存",
  "Leave my changes on": "将更改留在",
  "Bring my changes to": "将更改带到",
  "Conflicts": "冲突",
  "Resolve conflicts": "解决冲突",
  "Continue merge": "继续合并",
  "Abort merge": "中止合并",
  "Continue rebase": "继续变基",
  "Abort rebase": "中止变基",
  "Mark as resolved": "标记为已解决",
  "Open in external editor": "在外部编辑器中打开",
  "Open with default program": "使用默认程序打开",
  "Show in folder": "在文件夹中显示",
  "Ignore file": "忽略文件",
  "Ignore all files with this extension": "忽略所有此扩展名的文件",
  "Split diff": "并排差异视图",
  "Unified diff": "统一差异视图",
  "Hide whitespace changes": "隐藏空白字符更改",
  "Show whitespace changes": "显示空白字符更改",
  "Diff options": "差异视图选项",
  "Added": "已添加",
  "Modified": "已修改",
  "Deleted": "已删除",
  "Renamed": "已重命名",
  "Binary file": "二进制文件",
  "Open file": "打开文件",
  "Copy file path": "复制文件路径",
  "Copy relative file path": "复制相对文件路径",
  "Loading…": "正在加载…",
  "Loading": "正在加载",
  "Cloning…": "正在克隆…",
  "Fetching…": "正在获取…",
  "Pulling…": "正在拉取…",
  "Pushing…": "正在推送…",
  "Publishing…": "正在发布…",
  "Committing…": "正在提交…",
  "Checking for updates…": "正在检查更新…",
  "Install update": "安装更新",
  "Restart GitHub Desktop": "重启 GitHub Desktop",
  "Update available": "有可用更新",
  "No updates available": "没有可用更新",
  "You're up to date!": "已是最新版本！",
  "An error occurred": "发生错误",
  "Authentication failed": "身份验证失败",
  "Remote": "远程",
  "Ignored files": "忽略的文件",
  "Git config": "Git 配置",
  "Repository alias": "仓库别名",
  "Danger zone": "危险操作",
  "Remove repository": "移除仓库",
  "Move to Recycle Bin": "移到回收站",
  "Also move this repository to Recycle Bin": "同时将此仓库移到回收站",
  "Worktrees": "工作树",
  "Worktree": "工作树",
  "Add worktree…": "添加工作树…",
  "Create worktree": "创建工作树",
  "Remove worktree…": "移除工作树…",
  "Open worktree": "打开工作树",
  "Detach HEAD": "分离 HEAD",
  "Detached HEAD": "分离的 HEAD",
  "Generate commit message": "生成提交信息",
  "Generate with Copilot": "使用 Copilot 生成",
  "Resolve with Copilot": "使用 Copilot 解决",
  "Model": "模型",
  "Models": "模型",
  "Custom instructions": "自定义指令",
  "Reset to default": "恢复默认",
  "Apply": "应用",
  "Enabled": "已启用",
  "Disabled": "已禁用",
  "Minimize": "最小化",
  "Maximize": "最大化",
  "Restore Down": "向下还原"
});
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const translate = value => {
    const key = normalize(value);
    const result = Object.hasOwn(dictionary, key) ? dictionary[key] : undefined;
    return result === undefined ? value : value.replace(/\S[\s\S]*\S|\S/, result);
  };

  // Only known UI surfaces are eligible; never scan the document indiscriminately.
  const surfaces = '#app-menu-bar,.menu-pane,.menu-item,.toolbar-button,.toolbar-dropdown,.blank-slate,#no-repositories > section > header,#no-repositories .drag-drop-info,.preferences,[id="preferences"],.dialog-header,.dialog-footer,.dialog-content label,.dialog-content button,.dialog-content h1,.dialog-content h2,.dialog-content h3,.dialog-content .form-component-description,.dialog-content .settings-description,button,[role="tab"],label,h1,h2,h3,.tab-bar,.theme-value-label,.changes-header,.commit-message-header';
  const excluded = 'script,style,textarea,pre,code,[contenteditable]:not([contenteditable="false"]),.CodeMirror,.cm-editor,.diff,.diff-view,.file-diff,.commit-summary,.commit-description,.commit-message,.commit-body,.commit-list,.history-list,.repository-list,.branch-list,.worktree-list,.file-list,.file-name,.path,.repository-name,.branch-name,.account-name,.account-login,.list-item,.ref-component,.clone-selected-repository strong,.account-info .user-info,.branch-toolbar-button .title,.branch-button .title,.repository-toolbar-button .title,.repository-button .title';
  const attributes = ['aria-label','placeholder','title'];
  const style = document.createElement('style');
  style.textContent = '.ghd-zh-access > [aria-hidden="true"]{display:none!important}.ghd-zh-access::after{content:attr(data-ghd-zh-label)}';
  document.head.appendChild(style);

  function allowed(element) {
    return element && !element.closest(excluded) && Boolean(element.closest(surfaces));
  }
  function localizeAccessText(root) {
    const nodes = [];
    if (root.nodeType === 1 && root.matches('.sr-only')) nodes.push(root);
    if (root.querySelectorAll) nodes.push(...root.querySelectorAll('.sr-only'));
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!allowed(node) || !parent || !parent.querySelector('.access-key')) continue;
      const original = normalize(node.textContent);
      const target = Object.hasOwn(dictionary, original) ? dictionary[original] : undefined;
      if (target) {
        parent.setAttribute('data-ghd-zh-label', target);
        parent.classList.add('ghd-zh-access');
        // Preserve the original React-owned text node and all keyboard access keys.
        for (const child of node.childNodes) if (child.nodeType === 3) child.nodeValue = translate(child.nodeValue);
      }
    }
  }
  function text(node) {
    const parent = node.parentElement;
    if (!allowed(parent) || parent.closest('.access-key,[aria-hidden="true"]')) return;
    const result = translate(node.nodeValue);
    if (result !== node.nodeValue) node.nodeValue = result;
  }
  function attrs(element) {
    if (!allowed(element)) return;
    for (const name of attributes) {
      const value = element.getAttribute(name);
      if (value) {
        const result = translate(value);
        if (result !== value) element.setAttribute(name, result);
      }
    }
  }
  function scan(root) {
    if (root.nodeType === 3) {
      if (root.parentElement) localizeAccessText(root.parentElement);
      text(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1 && root.closest(excluded)) return;
    localizeAccessText(root);
    if (root.nodeType === 1) attrs(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) text(node);
      else attrs(node);
    }
  }
  const observer = new MutationObserver(records => {
    observer.disconnect();
    try {
      for (const record of records) {
        if (record.type === 'childList') for (const node of record.addedNodes) scan(node);
        else if (record.type === 'attributes') attrs(record.target);
        else scan(record.target);
      }
    } finally { observe(); }
  });
  function observe() {
    if (typeof document === 'undefined' || !document.body) return;
    observer.observe(document.body, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
  }
  window.addEventListener('pagehide', () => observer.disconnect(), {once:true});
  function start() {
    document.documentElement.lang = 'zh-CN';
    scan(document.body);
    observe();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
