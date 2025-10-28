# GitHub Pages 정적 블로그

Sean-Jou2020의 개발 블로그입니다.

## 🚀 기술 스택

- **HTML/CSS/JavaScript**: 순수 웹 기술로 구축
- **Marked.js**: 마크다운 파싱
- **Prism.js**: 코드 하이라이팅
- **Giscus**: GitHub Discussions 기반 댓글 시스템
- **GitHub Actions**: 자동 배포 및 posts.json 생성

## 📝 사용법

### 새 게시글 작성

1. `pages/` 폴더에 `.md` 파일 생성
2. Front Matter 형식으로 메타데이터 작성:

```yaml
---
title: "게시글 제목"
date: 2025-01-26
tags: ["JavaScript", "Web"]
category: "Development"
description: "게시글 설명"
---
# 내용...
```

3. Git에 커밋 & 푸시

```bash
git add pages/
git commit -m "feat: 새 게시글 추가"
git push origin main
```

4. GitHub Actions가 자동으로 `posts.json`을 생성하고 페이지에 반영

## 🎨 기능

- ✅ 다크/라이트 모드 자동 전환
- ✅ 실시간 검색
- ✅ 태그/카테고리 필터
- ✅ 코드 하이라이팅
- ✅ 마크다운 지원
- ✅ 댓글 시스템 (Giscus)
- ✅ 반응형 디자인
- ✅ 모던 UI

## 🔧 GitHub Pages 배포

1. GitHub 저장소 Settings > Pages
2. Source: `Deploy from a branch` 선택
3. Branch: `main` 선택
4. Folder: `/` 선택
5. Save 클릭

배포 URL: https://sean-jou2020.github.io/git-test/

## 📄 라이선스

MIT License
# git-test
# git-test
