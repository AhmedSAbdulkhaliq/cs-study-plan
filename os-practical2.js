/* Second OS practical lesson: Unix/Linux Command Reference (linux commandpdf.pdf). */
(function () {
    var osSub = SITE.subjects.filter(function (s) { return s.id === 'os'; })[0];
    if (!osSub) return;
    var ch = osSub.chapters.filter(function (c) { return c.id === 'linux'; })[0];
    if (!ch) return;

    var exists = ch.lessons.filter(function (l) { return l.id === 'os-lab-l2'; }).length > 0;
    if (!exists) {
        ch.lessons.push({ id: 'os-lab-l2', title: 'الدرس ١١: مرجع أوامر لينكس كامل', sub: 'ورقة مرجعية: ملفات وعمليات وصلاحيات وشبكة', ready: true });
    }

    LESSONS['os-lab-l2'] = {
        subject: 'os', chapter: 'linux', chapterName: 'عملي Linux',
        title: 'الدرس ١١: مرجع أوامر لينكس كامل',
        sub: 'OS · عملي (ورقة Unix/Linux Command Reference)',
        intro: 'ده ملحق للدرس اللي فات، مبني على ملف linux commandpdf.pdf اللي في نفس فولدر «اوامر العملي». الورقة دي بتغطي الحاجات اللي ملف 1-2.pdf مبيتكلمش عنها: إدارة العمليات، الصلاحيات بالـ octal، أوامر الشبكة، والـ shortcuts. كل أمر مكتوب جنبه معناه ومثال.',
        blocks: [
            { t: 'key', x: 'الورقة فيها ٨ أقسام و٧٣ أمر: أوامر الملفات (٢١)، إدارة العمليات (٨)، الصلاحيات (قاعدة الـ octal)، البحث (٦)، معلومات النظام (١٥)، الضغط (٨)، الشبكة (٦)، والـ shortcuts (٨).' },

            { t: 'h', x: '١. أوامر الملفات (File Commands)' },
            { t: 'ul', items: [
                '`ls` — سرد محتويات المجلد. مثال: `ls`',
                '`ls -al` — سرد بتفاصيل + الملفات المخفية. مثال: `ls -al`',
                '`ls -lt` — سرد بتفاصيل مرتب بالأحدث تعديلاً. مثال: `ls -lt`',
                '`cd dir` — تدخل مجلد. مثال: `cd /etc`',
                '`cd` — ترجع للـ home. مثال: `cd`',
                '`pwd` — المسار الحالي. مثال: `pwd`',
                '`mkdir dir` — تعمل مجلد. مثال: `mkdir notes`',
                '`cat > file` — تكتب من الكيبورد جوه الملف لحد Ctrl+D. مثال: `cat > f1`',
                '`more file` — تعرض الملف صفحة صفحة. مثال: `more /etc/passwd`',
                '`head file` — أول ١٠ سطور. مثال: `head /etc/passwd`',
                '`tail file` — آخر ١٠ سطور. مثال: `tail /var/log/syslog`',
                '`tail -f file` — آخر ١٠ سطور ويفضل يتابع الإضافات الجديدة (لوج). مثال: `tail -f /var/log/syslog`',
                '`touch file` — ينشئ ملف أو يحدّث وقته. مثال: `touch f1`',
                '`rm file` — يحذف ملف. مثال: `rm f1`',
                '`rm -r dir` — يحذف مجلد بكل اللي جواه. مثال: `rm -r notes`',
                '`rm -f file` — حذف بالإجبار من غير سؤال. مثال: `rm -f f1`',
                '`rm -rf dir` — حذف مجلد بالإجبار. مثال: `rm -rf build`',
                '`cp file1 file2` — نسخ ملف. مثال: `cp f1 f2`',
                '`cp -r dir1 dir2` — نسخ مجلد كامل (ويعمل dir2 لو مش موجود). مثال: `cp -r src backup`',
                '`mv file1 file2` — تغيير اسم أو نقل (ولو file2 مجلد موجود ينقله جواه). مثال: `mv f1 old.txt`',
                '`ln -s file link` — تعمل symbolic link (اختصار للملف). مثال: `ln -s /etc/hosts hosts_link`'
            ] },

            { t: 'h', x: '٢. إدارة العمليات (Process Management)' },
            { t: 'ul', items: [
                '`ps` — العمليات الشغالة حالياً. مثال: `ps aux`',
                '`top` — شاشة متابعة مباشرة للعمليات واستهلاك المعالج والذاكرة. مثال: `top`',
                '`kill pid` — تنهي عملية بالـ PID بتاعها. مثال: `kill 1234`',
                '`killall proc` — تنهي كل العمليات بالاسم ده. مثال: `killall firefox`',
                '`pkill pattern` — تنهي كل العمليات اللي اسمها يطابق النمط. مثال: `pkill -f python`',
                '`bg` — تكمل عملية موقوفة في الخلفية. مثال: `bg`',
                '`fg` — ترجّع آخر عملية للمقدمة. مثال: `fg`',
                '`fg n` — ترجّع العملية رقم n للمقدمة. مثال: `fg 2`'
            ] },

            { t: 'h', x: '٣. صلاحيات الملفات (File Permission)' },
            { t: 'p', x: 'الصلاحية بتتحسب جمع: **4 = read** و **2 = write** و **1 = execute**، وبتتكتب تلات خانات بالترتيب: owner بعدها group بعدها others. فـ `chmod 755 file` معناها 7 (4+2+1 = rwx) للـ owner، و5 (4+1 = r-x) للـ group، و5 للـ others.' },
            { t: 'code', x: "chmod 755 script.sh    # rwxr-xr-x\nchmod 644 file.txt     # rw-r--r--\nchmod +x script.sh     # ضيف تنفيذ للكل\nls -l script.sh        # اتأكد" },
            { t: 'ul', items: [
                '`chmod octal file` — تغيير الصلاحيات بالأرقام. مثال: `chmod 644 f1`',
                '`4` = read (r)، `2` = write (w)، `1` = execute (x) — بتتجمع لكل خانة. مثال: `chmod 750 f1` = rwxr-x---'
            ] },

            { t: 'h', x: '٤. البحث (Searching)' },
            { t: 'ul', items: [
                '`grep pattern file` — تدور على نص جوه ملف. مثال: `grep root /etc/passwd`',
                '`grep -r pattern dir` — بحث متكرر جوه مجلد وكل اللي تحته. مثال: `grep -r error /var/log`',
                '`command | grep pattern` — تفلتر مخرجات أمر. مثال: `ps aux | grep python`',
                '`locate file` — تلاقي كل الأماكن اللي فيها الملف ده. مثال: `locate passwd`',
                '`find . -name filename` — تدور في المجلد الحالي وتحته بالاسم. مثال: `find . -name "*.pdf"`',
                '`pgrep pattern` — ترجّع الـ PID للعمليات اللي اسمها يطابق النمط. مثال: `pgrep sshd`'
            ] },

            { t: 'h', x: '٥. معلومات النظام (System Info)' },
            { t: 'ul', items: [
                '`date` — التاريخ والوقت. مثال: `date`',
                '`cal` — تقويم الشهر. مثال: `cal`',
                '`uptime` — الجهاز شغال من امتى ومتوسط التحميل. مثال: `uptime`',
                '`w` — مين داخل على الجهاز دلوقتي. مثال: `w`',
                '`whoami` — انت داخل بانهي مستخدم. مثال: `whoami`',
                '`finger user` — معلومات عن مستخدم. مثال: `finger ahmed`',
                '`uname -a` — معلومات الـ kernel كاملة. مثال: `uname -a`',
                '`cat /proc/cpuinfo` — تفاصيل المعالج. مثال: `cat /proc/cpuinfo`',
                '`cat /proc/meminfo` — تفاصيل الذاكرة. مثال: `cat /proc/meminfo`',
                '`man command` — دليل الأمر. مثال: `man ls`',
                '`df` — مساحة الأقراص (بـ `-h` تبقى مقروءة). مثال: `df -h`',
                '`du` — حجم استخدام مجلد. مثال: `du -sh /var/log`',
                '`free` — الذاكرة والـ swap. مثال: `free -h`',
                '`whereis app` — أماكن البرنامج والـ man بتاعه. مثال: `whereis ls`',
                '`which app` — الأمر هيتنفذ من أنهي مسار. مثال: `which python3`'
            ] },

            { t: 'h', x: '٦. الضغط (Compression)' },
            { t: 'ul', items: [
                '`tar cf file.tar file` — تعمل أرشيف tar. مثال: `tar cf a1.tar f1`',
                '`tar xf file.tar` — تفك الأرشيف. مثال: `tar xf a1.tar`',
                '`tar czf file.tar.gz files` — أرشيف مضغوط بـ gzip. مثال: `tar czf a1.tar.gz dir1`',
                '`tar xzf file.tar.gz` — تفك أرشيف gzip. مثال: `tar xzf a1.tar.gz`',
                '`tar cjf file.tar.bz2` — أرشيف مضغوط بـ bzip2. مثال: `tar cjf a1.tar.bz2 dir1`',
                '`tar xjf file.tar.bz2` — تفك أرشيف bzip2. مثال: `tar xjf a1.tar.bz2`',
                '`gzip file` — تضغط ملف لـ `file.gz`. مثال: `gzip f1`',
                '`gzip -d file.gz` — تفك ضغط gzip. مثال: `gzip -d f1.gz`'
            ] },

            { t: 'h', x: '٧. الشبكة (Network)' },
            { t: 'ul', items: [
                '`ping host` — تتأكد إن الجهاز رد على الشبكة. مثال: `ping google.com`',
                '`whois domain` — بيانات تسجيل الدومين. مثال: `whois example.com`',
                '`dig domain` — استعلام DNS للدومين. مثال: `dig google.com`',
                '`dig -x host` — استعلام عكسي (IP → اسم). مثال: `dig -x 8.8.8.8`',
                '`wget file` — تنزيل ملف من لينك. مثال: `wget https://example.com/f.zip`',
                '`wget -c file` — تكمّل تنزيل وقف في النص. مثال: `wget -c https://example.com/f.zip`'
            ] },

            { t: 'h', x: '٨. اختصارات الكيبورد (Shortcuts)' },
            { t: 'ul', items: [
                '`ctrl+c` — توقف الأمر اللي شغال. ',
                '`ctrl+z` — توقف الأمر مؤقتاً، وترجعه بـ `fg` أو تكمله في الخلفية بـ `bg`.',
                '`ctrl+d` — تخرج من الجلسة (زي `exit`).',
                '`ctrl+w` — تمسح كلمة واحدة من السطر.',
                '`ctrl+u` — تمسح السطر كله.',
                '`ctrl+r` — بحث في الأوامر القديمة وانت بتكتب.',
                '`!!` — تعيد تنفيذ آخر أمر. مثال: `sudo !!`',
                '`exit` — تخرج من الجلسة.'
            ] },
            { t: 'note', tone: 'tip', title: 'فرق بيتسأل', x: '`ps` بتشوف العمليات لحظة، و`top` بتتابعها مباشرة. و`kill` بالـ PID، لكن `killall` و`pkill` بالاسم أو النمط. وفي الصلاحيات: 7 = rwx، 6 = rw-، 5 = r-x، 4 = r--.' }
        ],
        practical: [
            { t: 'h', x: 'تمارين على الورقة دي' },
            { t: 'ol', items: [
                'شوف كل العمليات الشغالة بـ `ps aux`، وبعدين ابحث فيها على كلمة معينة بـ `ps aux | grep bash`.',
                'افتح `top` وسيبه ثانيتين وبعدين اخرج بـ `q`.',
                'اعمل ملف `t.txt` واكتب فيه ٢٠ سطر، وشوف أول ١٠ بـ `head` وآخر ١٠ بـ `tail`.',
                'جرّب `chmod 644 t.txt` بعدين `chmod 755 t.txt`، واقرأ الصلاحيات بـ `ls -l` بعد كل مرة.',
                'اعمل مجلد `d1` فيه ملفين، واعمله أرشيف مضغوط `tar czf d1.tar.gz d1`، وبعدين افكه في مكان تاني.',
                'اعمل symbolic link للملف `t.txt` واسمه `t_link` بـ `ln -s`، وشوفه بـ `ls -l`.',
                'اعرف مساحة الأقراص بـ `df -h` والذاكرة بـ `free -h`، وقارن بالأرقام اللي في `cat /proc/meminfo`.',
                'جرّب `ping -c 3 google.com` وبعدها `dig google.com` وشوف الفرق في نوع المعلومة.'
            ] },
            { t: 'note', tone: '', title: 'المصدر', x: 'الأوامر من ملف `linux commandpdf.pdf` (ورقة Unix/Linux Command Reference) في فولدر «اوامر العملي»، ومعاها أمثلة عملية.' }
        ],
        sources: 'المصادر: linux commandpdf.pdf — أقسام File Commands و Process Management و File Permission و Searching و System Info و Compression و Network و Shortcuts.',
        prev: 'os-lab-l1'
    };

    if (LESSONS['os-lab-l1']) { LESSONS['os-lab-l1'].next = 'os-lab-l2'; }
})();
