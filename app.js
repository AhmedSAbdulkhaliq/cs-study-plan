(function () {
    'use strict';

    var app = document.getElementById('app');
    var crumb = document.getElementById('crumb');

    function esc(s) {
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    var LANG_KEY = 'cs-lang';
    function currentLang() {
        var v = null;
        try { v = localStorage.getItem(LANG_KEY); } catch (e) {}
        return (v === 'ar' || v === 'en' || v === 'both') ? v : 'both';
    }
    function applyLang(v) {
        document.body.className = document.body.className.replace(/\blang-\w+\b/g, '').trim() + ' lang-' + v;
        try { localStorage.setItem(LANG_KEY, v); } catch (e) {}
        var btns = document.querySelectorAll('.langbtn');
        for (var i = 0; i < btns.length; i++) {
            btns[i].className = 'langbtn' + (btns[i].getAttribute('data-lang') === v ? ' on' : '');
        }
    }
    function isBilingual(l) {
        var ok = !!(l.blocks && l.blocks.length);
        if (ok && l.intro) ok = !!l.introEn;
        if (ok) ok = l.blocks.every(function (b) { return b.t === 'code' || b.en || (b.enItems && b.enItems.length) || (b.t === 'table' && b.enHead && b.enRows); });
        if (ok && l.questions && l.questions.length) ok = l.questions.every(function (q) { return !!q.qe; });
        if (ok && l.practical && l.practical.length) ok = l.practical.every(function (b) { return b.t === 'code' || b.en || (b.enItems && b.enItems.length) || (b.t === 'table' && b.enHead && b.enRows); });
        return ok;
    }
    function enBlock(b) {
        switch (b.t) {
            case 'h': return b.en ? '<h2>' + inline(b.en) + '</h2>' : '';
            case 'p': return b.en ? '<p>' + inline(b.en) + '</p>' : '';
            case 'ul': return (b.enItems && b.enItems.length) ? '<ul>' + b.enItems.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ul>' : '';
            case 'ol': return (b.enItems && b.enItems.length) ? '<ol>' + b.enItems.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ol>' : '';
            case 'key': return b.en ? '<div class="key">' + inline(b.en) + '</div>' : '';
            case 'note': return b.en ? '<div class="note ' + (b.tone || '') + '">' +
                (b.enTitle ? '<div class="note-title">' + esc(b.enTitle) + '</div>' : '') +
                '<div>' + inline(b.en) + '</div></div>' : '';
            case 'table': return (b.enHead && b.enRows) ? '<table><thead><tr>' + b.enHead.map(function (h) { return '<th>' + inline(h) + '</th>'; }).join('') +
                '</tr></thead><tbody>' + b.enRows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' : '';
            default: return '';
        }
    }
    function inline(s) {
        return esc(s)
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/`([^`]+)`/g, '<code>$1</code>');
    }

    function subjectById(id) {
        return SITE.subjects.filter(function (s) { return s.id === id; })[0];
    }

    function chapterById(subject, id) {
        return subject.chapters.filter(function (c) { return c.id === id; })[0];
    }

    function renderHome() {
        crumb.textContent = '';
        var total = 0, ready = 0;
        SITE.subjects.forEach(function (s) {
            s.chapters.forEach(function (c) {
                c.lessons.forEach(function (l) {
                    total++;
                    if (l.ready) ready++;
                });
            });
        });
        var html = '<h1>مواد تالتة حاسبات</h1>' +
            '<p class="lede">اختار المادة، بعدها الشابتر، وهتلاقي الشرح والعملي والأسئلة في نفس الصفحة. الحاجات اللي لسه بتتكتب مكتوب عليها «لسه».</p>' +
            '<p class="meta">' + ready + ' دروس جاهزة من ' + total + '</p>' +
            '<div class="grid">';
        SITE.subjects.forEach(function (s) {
            var rc = s.chapters.reduce(function (n, c) {
                return n + c.lessons.filter(function (l) { return l.ready; }).length;
            }, 0);
            var tc = s.chapters.reduce(function (n, c) { return n + c.lessons.length; }, 0);
            html += '<a class="card" href="#/s/' + s.id + '">' +
                '<div class="card-title">' + esc(s.name) + '</div>' +
                '<div class="card-sub">' + esc(s.note || '') + '</div>' +
                '<div class="card-sub" style="margin-top:6px">' + rc + ' من ' + tc + ' درس<span class="pill">' + esc(s.en) + '</span></div>' +
                '</a>';
        });
        html += '</div>';
        app.innerHTML = html;
        window.scrollTo(0, 0);
    }

    function renderSubject(sid) {
        var s = subjectById(sid);
        if (!s) { renderHome(); return; }
        crumb.textContent = s.name;
        var html = '<p class="meta"><a href="#/">كل المواد</a></p>' +
            '<h1>' + esc(s.name) + '</h1>' +
            '<p class="lede">' + esc(s.note || '') + '</p><div class="list">';
        s.chapters.forEach(function (c) {
            var rc = c.lessons.filter(function (l) { return l.ready; }).length;
            html += '<a class="row" href="#/c/' + s.id + '/' + c.id + '">' +
                '<span><span class="row-title">' + esc(c.name) + '</span><br><span class="row-note">' + rc + ' من ' + c.lessons.length + ' درس</span></span>' +
                (rc ? '<span class="pill">ابدأ</span>' : '<span class="pill soon">لسه</span>') +
                '</a>';
        });
        html += '</div>';
        app.innerHTML = html;
        window.scrollTo(0, 0);
    }

    function renderChapter(sid, cid) {
        var s = subjectById(sid);
        var c = s && chapterById(s, cid);
        if (!c) { renderHome(); return; }
        crumb.textContent = s.name + ' · ' + c.name;
        var html = '<p class="meta"><a href="#/s/' + s.id + '">' + esc(s.name) + '</a></p>' +
            '<h1>' + esc(c.name) + '</h1>' +
            (c.note ? '<p class="lede">' + esc(c.note) + '</p>' : '') +
            '<div class="list">';
        c.lessons.forEach(function (l) {
            if (l.ready) {
                html += '<a class="row" href="#/l/' + l.id + '">' +
                    '<span><span class="row-title">' + esc(l.title) + '</span><br><span class="row-note">' + esc(l.sub || '') + '</span></span>' +
                    '<span class="pill">اقرأ</span></a>';
            } else {
                html += '<div class="row disabled">' +
                    '<span><span class="row-title">' + esc(l.title) + '</span><br><span class="row-note">' + esc(l.sub || '') + '</span></span>' +
                    '<span class="pill soon">لسه</span></div>';
            }
        });
        html += '</div>';
        app.innerHTML = html;
        window.scrollTo(0, 0);
    }

    function block(b) {
        switch (b.t) {
            case 'h':
                return '<h2>' + inline(b.x) + '</h2>';
            case 'p':
                return '<p>' + inline(b.x) + '</p>';
            case 'ul':
                return '<ul>' + b.items.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ul>';
            case 'ol':
                return '<ol>' + b.items.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ol>';
            case 'code':
                return '<pre><code>' + esc(b.x) + '</code></pre>';
            case 'key':
                return '<div class="key">' + inline(b.x) + '</div>';
            case 'note':
                return '<div class="note ' + (b.tone || '') + '">' +
                    (b.title ? '<div class="note-title">' + esc(b.title) + '</div>' : '') +
                    '<div>' + inline(b.x) + '</div></div>';
            case 'table':
                return '<table><thead><tr>' + b.head.map(function (h) { return '<th>' + inline(h) + '</th>'; }).join('') +
                    '</tr></thead><tbody>' + b.rows.map(function (r) {
                        return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
                    }).join('') + '</tbody></table>';
            default:
                return '';
        }
    }

    function renderLesson(lid) {
        var l = LESSONS[lid];
        if (!l) { renderHome(); return; }
        var s = subjectById(l.subject);
        crumb.textContent = s ? s.name : '';
        var html = '<p class="meta">' + (s ? '<a href="#/s/' + s.id + '">' + esc(s.name) + '</a> · ' : '') +
            '<a href="#/c/' + l.subject + '/' + l.chapter + '">' + esc(l.chapterName) + '</a></p>' +
            '<h1>' + esc(l.title) + '</h1>' +
            '<p class="meta">' + esc(l.sub || '') + '</p>' +
            (l.intro ? '<div class="blk"><div class="ar"><p class="lede">' + inline(l.intro) + '</p></div>' +
                (l.introEn ? '<div class="en" dir="ltr"><p class="lede">' + inline(l.introEn) + '</p></div>' : '') + '</div>' : '') +
            (l.terms && l.terms.length ? '<h2>المصطلحات · Key terms</h2>' +
                '<table class="terms"><thead><tr><th>Term</th><th>English definition</th><th>المعنى بالعربي</th></tr></thead><tbody>' +
                l.terms.map(function (t) {
                    return '<tr><td dir="ltr"><strong>' + esc(t.t) + '</strong></td>' +
                        '<td dir="ltr">' + inline(t.d) + '</td>' +
                        '<td dir="rtl" class="ar-term">' + inline(t.ar) + '</td></tr>';
                }).join('') + '</tbody></table>' : '') +
            (isBilingual(l)
                ? '<div class="langbar"><span class="langlabel">الشرح:</span>' +
                  '<button class="langbtn" data-lang="ar" onclick="window.__setLang(\'ar\')">عربي</button>' +
                  '<button class="langbtn" data-lang="en" onclick="window.__setLang(\'en\')">English</button>' +
                  '<button class="langbtn" data-lang="both" onclick="window.__setLang(\'both\')">الاتنين</button></div>'
                : '<p class="meta"><span class="pill soon">الشرح عربي بس لحد دلوقتي</span></p>') +
            (function () {
                var bi = isBilingual(l);
                return l.blocks.map(function (b) {
                    if (b.t === 'code' || !bi) return block(b);
                    var en = enBlock(b);
                    return '<div class="blk"><div class="ar">' + block(b) + '</div>' +
                        (en ? '<div class="en" dir="ltr">' + en + '</div>' : '') + '</div>';
                }).join('');
            })();

        if (l.questions && l.questions.length) {
            html += '<h2>أسئلة على الدرس</h2>';
            l.questions.forEach(function (q, i) {
                html += '<div class="q arq">' + (i + 1) + '. ' + inline(q.q) + '</div>' +
                    (q.qe ? '<div class="q en" dir="ltr" style="opacity:.85">' + (i + 1) + '. ' + inline(q.qe) + '</div>' : '') +
                    '<details><summary>شوف الإجابة</summary><div class="answer">' +
                    (q.code ? '<pre><code>' + esc(q.code) + '</code></pre>' : '') +
                    '<div class="ar">' + inline(q.a) + '</div>' +
                    (q.ae ? '<div class="en" dir="ltr" style="opacity:.85">' + inline(q.ae) + '</div>' : '') +
                    '</div></details>';
            });
        }

        var ex = (typeof EXAM_QUESTIONS !== 'undefined') ? EXAM_QUESTIONS[lid] : null;
        if (ex && ex.length) {
            html += '<h2>أسئلة امتحانات حقيقية</h2>' +
                '<p class="meta">أسئلة من أوراق امتحانات فعلية، ومصدر كل سؤال مكتوب معاه.</p>';
            ex.forEach(function (q, i) {
                var stem = String(q.q).split('\n').map(function (line) {
                    var opts = line.split(/(?=\b[a-d]\.\s)/).filter(function (t) { return t.trim(); });
                    return opts.map(function (t) { return inline(t.trim()); }).join('<br>');
                }).join('<br>');
                var ans = String(q.a).split('\n').map(function (line) {
                    return '<div dir="auto">' + inline(line) + '</div>';
                }).join('');
                var hasAr = /[\u0600-\u06FF]/.test(String(q.q));
                var dTag = q.d === 'oracle' ? 'أوراكل' : q.d === 'mysql' ? 'MySQL' : q.d === 'both' ? 'أوراكل · SQL عادي' : '';
                html += '<div class="q exam-stem" dir="' + (hasAr ? 'auto' : 'ltr') + '" style="text-align:left">' +
                    '<span class="exam-num" dir="ltr">' + (i + 1) + '.</span> ' + stem + '</div>' +
                    '<p class="meta" dir="rtl" style="text-align:right">المصدر: ' + esc(q.src) +
                    (dTag ? ' · <span class="pill">' + dTag + '</span>' : '') +
                    (q.mine ? ' · الإجابة بإعدادنا (مفيش مفتاح رسمي للورقة)' : ' · إجابة رسمية') + '</p>' +
                    '<details><summary>شوف الإجابة</summary><div class="answer" dir="rtl">' + ans + '</div></details>';
            });
        }

        if (l.practical) {
            html += '<h2>العملي</h2>' + l.practical.map(block).join('');
        }

        html += '<div class="nav-next">' +
            (l.prev ? '<a href="#/l/' + l.prev + '">→ الدرس السابق</a>' : '<a href="#/c/' + l.subject + '/' + l.chapter + '">→ كل دروس الشابتر</a>') +
            (l.next ? '<a href="#/l/' + l.next + '">الدرس الجاي ←</a>' : '<a href="#/">الرئيسية ←</a>') +
            '</div>';

        if (l.sources) {
            html += '<footer>' + inline(l.sources) + '</footer>';
        }
        app.innerHTML = html;
        window.scrollTo(0, 0);
    }

    function route() {
        var h = location.hash.replace(/^#\/?/, '');
        var parts = h.split('/').filter(Boolean);
        if (!parts.length) { renderHome(); return; }
        if (parts[0] === 's' && parts[1]) { renderSubject(parts[1]); return; }
        if (parts[0] === 'c' && parts[1] && parts[2]) { renderChapter(parts[1], parts[2]); return; }
        if (parts[0] === 'l' && parts[1]) { renderLesson(parts[1]); return; }
        renderHome();
    }

    window.__setLang = function (v) { applyLang(v); };
    applyLang(currentLang());
    window.addEventListener('hashchange', route);
    route();
})();
