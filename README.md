# CT 14.2 Website Source

完整 React + Vite 教学网站源码。

## 运行

安装 Node.js 后，在这个文件夹打开 Terminal：

```bash
npm install
npm run dev
```

打开 Terminal 显示的本地网址即可。

## 构建

```bash
npm run build
```

构建结果在 dist 文件夹。

## 内容

杯子 variable/value 动画、String/Integer、巧克力选择和小票打印、逐步赋值与 expression 动画、JavaScript 命名参考表。包含原始商品图片。

所有页面文字、动效和教学顺序都在 src 文件夹。

Windows 和 macOS 均默认开启动画，不再根据系统“减少动态效果”设置自动跳过教学演示。顶部 Animations 可手动选择 On / Off，并记住本机选择；倒水、小票和赋值演示支持 Replay animation 重播。

课程最后增加三页 Exit ticket，一道题一页，检查变量与值、String / Integer、变量命名与表达式赋值。学生先在本子上独立作答，再点击 Flip to answer 核对答案。三页共用一个 5 分钟计时器（手动开始、暂停和重置）；建议每题 1 分钟，最后 2 分钟核对并提交三题答案。Teacher notes 提供各题教学提示。计时结束不会自动翻答案或跳页。

```bash
npm test
```

此压缩包不包含自动部署配置或账户凭证。
