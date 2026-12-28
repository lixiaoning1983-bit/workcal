# 档期管家 · 部署包

[打开正式应用](https://qujing86.github.io/dangan-pwa/) · [全功能图文说明](./使用说明.html) · [更新日志](./UPDATE.MD)

纯前端 PWA，无后端、无数据库。数据保存在使用者自己的浏览器里，可选通过 GitHub 私人 Gist 在多设备间同步。
本版 **v1.23.1** 的功能变化、统计口径和升级步骤见 [UPDATE.MD](./UPDATE.MD)。前端内置的模拟项目仅在本机预览地址 `127.0.0.1:18276` 自动填入。部署到其他新站点时，尚未导入或同步数据的浏览器首次打开为空。

## 一、部署（任选一种，约 1 分钟）

### 方法一：Netlify Drop（最简单，推荐）
1. 打开 https://app.netlify.com/drop
2. 把解压后的整个 `dangan-pwa` 文件夹拖进虚线框
3. 几秒后生成 `https://xxxx.netlify.app`，点开即可使用

### 方法二：GitHub Pages（免费长期）
1. 新建一个 GitHub 仓库（如 `dangan-pwa`）
2. 上传本文件夹内所有文件（网页拖拽即可，无需 git）
3. 仓库 Settings → Pages → Source 选 `main` / `root`，保存
4. 等 1~2 分钟，访问 `https://你的用户名.github.io/dangan-pwa/`

Vercel / Cloudflare Pages 同理，拖文件夹即上线。

## 二、手机添加到桌面
用手机浏览器打开网址 → 菜单 →「添加到主屏幕」，即可像 App 一样全屏使用。

## 三、开启多设备云同步（可选，推荐）
1. GitHub → 头像 → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token (classic)，只勾选 `gist` 权限，复制生成的 token。
2. 打开档期管家 → 设置 → 云同步（GitHub Gist）：
   - 首次使用：粘贴 token → 点「新建 Gist 并启用同步」
   - 多设备共用同一份数据：另一台设备填同一个 token 和 Gist ID，点「连接并拉取」
3. 同步时浏览器会使用令牌访问 GitHub。请妥善保管令牌和 Gist 链接，知道隐藏 Gist 链接的人也可能查看内容。

## 四、备份与迁移
- 设置 →「导出备份 (.json)」可导出全部档期
- 换设备或换网址后，设置 →「导入备份」选该 json 即可恢复
- 另支持导入和导出 .ics 日历文件，导入前可预览并跳过重复项

## 五、其他说明
- 零服务器成本，无环境变量或密钥需要配置
- 发布新版后，重新打开或刷新页面会检查更新。也可在设置中手动检查，长期开着的页面目前不会定时检查。
- 文件清单：index.html（主程序）、sw.js（离线缓存）、manifest.json / manifest.webmanifest（PWA 配置）、icon-192.png / icon-512.png、fix_patch.json、README.md、UPDATE.MD、使用说明.html


