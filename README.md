# 参考工程分析 · 文件夹展开

以 React、SVG 和 Remotion 重建的桌面文件展开动画。[MotionFace 片段](https://motionface.cc/?recording=d41bdf15-75ac-4e18-a15c-a55f1d08faf0)

1920 × 1080，60 fps，共 589 帧（9.817 秒），无音轨。工程不需要参考 MP4、网站账号或环境变量。

## 本地运行

使用 Node.js 24 和 npm，在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

在 Remotion Studio 中选择 FolderReveal。另开终端执行渲染。

```sh
npm run render
```

输出文件为 `out/folder.mp4`。首次运行可能需要下载浏览器。Windows 上也可指定已安装的 Chrome。

```powershell
npm run render -- --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe"
```

## 调整动画

- `src/Root.tsx` 注册画幅、帧率和时长。
- `src/Composition.tsx` 中每个文件的关键帧依次为帧号、中心横坐标、中心纵坐标、图标宽度。图标和文件名可分别修改。
- 约第 12–69 帧鼠标移入并按下。第 77、138、199 帧开始依次飞出 Markdown、JSON 和 Python 文件。第 238–320 帧平移并缩小桌面，随后保持到结尾。
- `public/silk.svg` 使用渐变和模糊路径绘制背景。文字优先使用宋体和 Times New Roman。不同平台的字形、抗锯齿和模糊效果可能有差异。
