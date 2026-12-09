+++
title = '响应式布局的三条心得'
date = 2026-12-04T10:15:00+08:00
tags = ['css', 'hugo']
gallery = ['cover-responsive.svg', 'cover-responsive-2.svg', 'cover-responsive-3.svg']
+++
1. 移动端先做单栏，再补双栏，别反过来。
2. 高度用 `dvh`，避免手机地址栏收起时跳动。
3. 底栏留安全区：`env(safe-area-inset-bottom)` 一行就够。
