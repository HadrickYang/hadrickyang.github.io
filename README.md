# Yang Jiahe 个人学术作品集网站

## 简介

这是一个简洁、优雅的个人学术作品集网站。它通过 GitHub Pages 发布，不需要复杂的技术或后端系统。

---

## 网站文件说明

### 📄 index.html
这是网站的主要页面。它包含：
- 导航栏
- 四个主要部分：介绍、教育、实习、爱好
- 所有内容和文本

**你不需要修改这个文件，除非要改变网站的结构。**

### 🎨 style.css
这个文件控制网站的外观：
- 颜色、字体、间距
- 桌面和手机布局
- 所有视觉设计

**保持现有的设计。不要添加颜色或复杂的样式。**

### ⚙️ script.js
这个文件让网站可以交互：
- 点击导航栏时平滑滚动
- 处理丢失的图片（显示占位符而不是错误）
- 图片悬停效果

**这个文件不需要修改。**

### 📁 assets/
这是存放所有图片和标志的文件夹：
- `assets/profile/` — 个人照片
- `assets/education/` — 大学标志
- `assets/internship/` — 公司标志
- `assets/hobbies/` — 爱好照片

---

## 如何修改内容

### 1️⃣ 修改文字内容

用文本编辑器打开 `index.html`，找到你想修改的文字，直接改就可以。

**例子：**
- 修改名字：找到 `<h1 class="name">YANG JIAHE</h1>`
- 修改描述：找到 `<p class="description">I am interested...</p>`
- 修改课程：找到 `<ul class="coursework-list">` 部分

### 2️⃣ 修改个人照片

1. 用你的新照片替换 `assets/profile/profile.jpg`
2. 新照片应该是正方形（比如 400×400 像素或更大）
3. 网站会自动使用新照片

### 3️⃣ 修改大学标志

替换这些文件：
- `assets/education/csust-logo.png` — 长沙理工大学
- `assets/education/nus-logo.png` — 新加坡国立大学
- `assets/education/oslomet-logo.png` — 奥斯陆都市大学

每个标志文件应该是正方形（比如 200×200 像素）

### 4️⃣ 修改公司标志

替换这些文件：
- `assets/internship/volkswagen-logo.png` — 大众
- `assets/internship/audi-logo.png` — 奥迪

### 5️⃣ 修改爱好照片

替换这些文件（每个都应该是正方形）：
- `assets/hobbies/dance.jpg` — 舞蹈
- `assets/hobbies/hiking.jpg` — 登山
- `assets/hobbies/photography.jpg` — 摄影
- `assets/hobbies/music.jpg` — 音乐

---

## 文件修改步骤

### 在电脑上预览网站

1. 找到你的 `hadrickyang.github.io` 文件夹
2. 双击 `index.html`
3. 网站会在浏览器中打开
4. 修改文件后，刷新浏览器（按 F5）看到新的内容

### 修改文件

**最简单的方法：**
1. 用记事本或 VS Code 打开 `index.html`
2. 找到要改的文字
3. 改好后保存（Ctrl+S 或 Cmd+S）
4. 刷新浏览器看效果

**例子：修改名字**
```html
<!-- 改这一行 -->
<h1 class="name">YANG JIAHE</h1>
```

**例子：修改描述**
```html
<!-- 改这段话 -->
<p class="description">
    I am interested in transportation modelling...
</p>
```

---

## 如何发布到 GitHub

### 准备工作

确保你有：
- GitHub 账户（免费）
- Git 软件（或 GitHub Desktop）
- 这个文件夹已经是一个 Git 仓库

### 发布步骤

**如果你有 GitHub Desktop（最简单）：**

1. 打开 GitHub Desktop
2. 选择你的 `hadrickyang.github.io` 仓库
3. 你会看到修改的文件列表
4. 在下面的 "Summary" 输入框写一句话，比如 "Update profile"
5. 点击 "Commit to main"
6. 点击 "Push origin"
7. 完成！你的网站会自动更新

**如果你用命令行（需要一些技术知识）：**

```bash
# 进入你的文件夹
cd hadrickyang.github.io

# 查看改动
git status

# 添加所有改动
git add .

# 提交
git commit -m "更新个人信息"

# 推送到 GitHub
git push origin main
```

### 网站自动发布

推送后，GitHub 会自动：
1. 检测代码变化
2. 发布网站
3. 网站在 `https://hadrickyang.github.io` 可以看到

一般需要等 1-2 分钟网站才会更新。

---

## 常见问题

### Q: 我想加一个新的实习经历，怎么做？

A: 在 `index.html` 中找到 `<div class="internship-entries">` 部分，复制一个实习条目，改成你的新内容。

**例子：**
```html
<div class="internship-entry">
    <div class="internship-entry-content">
        <div class="internship-logo">
            <img src="assets/internship/new-company-logo.png" alt="Company">
        </div>
        <div class="internship-details">
            <div class="internship-period">时间</div>
            <h3 class="internship-company">公司名称</h3>
            <p class="internship-role">职位</p>
            <p class="internship-description">描述...</p>
        </div>
    </div>
</div>
```

### Q: 我想修改网站的颜色，可以吗？

A: 可以，但不推荐。这个网站的设计是最小化和学术性的。修改 `style.css` 中的颜色变量，但保持简洁。

### Q: 图片显示不出来，怎么办？

A: 检查：
1. 文件是否放在对的文件夹里
2. 文件名是否拼写正确（注意大小写）
3. 图片格式是否支持（jpg, png, gif）

### Q: 我的改动推送后没有显示，怎么办？

A: 
1. 等待 1-2 分钟
2. 硬刷浏览器（Ctrl+Shift+R 或 Cmd+Shift+R）
3. 检查 GitHub 仓库的 "Actions" 标签，看发布是否成功
4. 检查你的提交是否真的推送到了 GitHub

### Q: 我想完全改变设计，可以吗？

A: 可以！但建议先读 `DESIGN.md` 文件，了解当前的设计原则。如果要大改，可能需要学习 HTML 和 CSS。

### Q: 我的网站在手机上看怎么样？

A: 这个网站在手机上已经优化了。用手机浏览器打开 `https://hadrickyang.github.io` 看看。

---

## 设计原则（重要）

这个网站遵循极简主义设计：
- 纯白背景
- 黑色文字
- 简洁的排版
- 没有花哨的效果
- 学术性和专业性

不要添加：
- 颜色
- 渐变
- 圆角
- 阴影
- 动画

详见 `DESIGN.md` 文件。

---

## 技术栈

这个网站只用：
- HTML（结构）
- CSS（样式）
- 简单的 JavaScript（交互）

**没有：**
- React, Vue, Angular 等框架
- npm 或其他包管理器
- Node.js
- 数据库
- 后端服务器

---

## 需要帮助？

如果遇到问题：

1. 检查 `DESIGN.md` 了解设计规则
2. 检查 `index.html` 中的注释
3. 在文本编辑器中搜索关键词找到相关代码
4. 确保文件名和路径正确

---

**网站链接**: https://hadrickyang.github.io  
**上次更新**: 2026年8月  
**作者**: Yang Jiahe