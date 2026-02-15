# 繁简转换器

简体中文与繁体中文双向转换的网页应用，支持打包为 Android APK。

## 功能

- 简体 → 繁体
- 繁体 → 简体
- 实时转换
- 一键复制结果

## 网页使用

直接双击 `index.html` 或 `www/index.html` 用浏览器打开即可。

## 构建 APK

### 环境要求

- [Node.js](https://nodejs.org/) (建议 v18+)
- [Android Studio](https://developer.android.com/studio)（用于构建 APK）

### 步骤

1. **安装依赖并添加 Android 平台**

   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap add android
   ```

2. **同步网页到 Android 项目**

   ```bash
   npx cap sync android
   ```

3. **打开 Android Studio 并构建**

   ```bash
   npx cap open android
   ```

   在 Android Studio 中：
   - 菜单 **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - 构建完成后，APK 位于 `android/app/build/outputs/apk/debug/app-debug.apk`

4. **打包发布版（可选）**

   - 菜单 **Build** → **Generate Signed Bundle / APK**
   - 选择 APK，创建或选择密钥库，完成签名

## 发布到 GitHub Releases

1. 在 GitHub 仓库页面点击 **Releases** → **Create a new release**
2. 填写版本号（如 `v1.0.0`）和说明
3. 点击 **Attach binaries**，上传 `app-debug.apk` 或签名后的 APK
4. 发布后，其他人可在 Releases 页面下载 APK

## 技术栈

- [opencc-js](https://github.com/nk2028/opencc-js) - 繁简转换
- [Capacitor](https://capacitorjs.com/) - 打包为原生应用

## 许可

MIT
