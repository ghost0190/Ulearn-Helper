// ==UserScript==
// @name         Ulearn-Helper
// @name:zh-CN   Ulearn-Helper · OmniCourse (OMC)
// @name:en      Ulearn-Helper · OmniCourse (OMC)
// @namespace    http://tampermonkey.net/
// @version      5.0.5
// @description  OmniCourse (OMC)：支持优学院、智慧职教、超星学习通、知道智慧树、中国大学MOOC 的自动暂停原视频、协议直提/播放控制、AI 智能答题与现代工作台。
// @homepageURL  https://github.com/ghost0190/Ulearn-Helper
// @supportURL   https://github.com/ghost0190/Ulearn-Helper/issues
// @updateURL    https://raw.githubusercontent.com/ghost0190/Ulearn-Helper/main/Ulearn-Helper.meta.js
// @downloadURL  https://raw.githubusercontent.com/ghost0190/Ulearn-Helper/main/Ulearn-Helper.user.js
// @author       https://github.com/ghost0190
// @match        https://utest.ulearning.cn/*
// @match        https://*.ulearning.cn/*/homework.do*
// @match        https://homework.ulearning.cn/*
// @match        https://ua.ulearning.cn/*
// @match        https://*.ulearning.cn/learnCourse/*
// @match        https://*.ulearning.cn/*/learnCourse/*
// @match        https://*.ulearning.cn/*
// @match        https://ai.icve.com.cn/*
// @match        https://mooc.icve.com.cn/*
// @match        https://icve-mooc.icve.com.cn/*
// @match        https://zjy2.icve.com.cn/*
// @match        https://zyk.icve.com.cn/*
// @match        https://*.chaoxing.com/*
// @match        http://*.chaoxing.com/*
// @match        https://*.zhihuishu.com/*
// @match        https://www.icourse163.org/*
// @match        https://*.icourse163.org/*
// @require      https://code.jquery.com/jquery-1.12.4.min.js
// @run-at       document-start
// @all-frames   true
// @grant        unsafeWindow
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_listValues
// @grant        GM_getValue
// @connect      api.deepseek.com
// @connect      *
// ==/UserScript==
