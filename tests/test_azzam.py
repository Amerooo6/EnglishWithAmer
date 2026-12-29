"""Exercise the student-facing tutor on Hugo's built site before deployment."""
import functools
import os
import re
import shutil
import tempfile
import threading
import unittest
from contextlib import ExitStack
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


class SiteFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class AzzamTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        stack = ExitStack()
        cls.addClassCleanup(stack.close)
        public = Path(__file__).resolve().parents[1] / "public"
        if not (public / "index.html").is_file():
            raise RuntimeError("Build the Hugo site before running these tests.")
        base = os.environ.get("PAGES_BASE_URL", "https://amerooo6.github.io/EnglishWithAmer/")
        path = urlsplit(base).path.strip("/")
        root = public
        if path:
            root = Path(stack.enter_context(tempfile.TemporaryDirectory()))
            mount = root / path
            mount.parent.mkdir(parents=True, exist_ok=True)
            mount.symlink_to(public, target_is_directory=True)

        handler = functools.partial(SiteFiles, directory=str(root))
        server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        stack.callback(server.server_close)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        stack.callback(server.shutdown)
        cls.origin = f"http://127.0.0.1:{server.server_port}"
        cls.site = cls.origin + "/" + (path + "/" if path else "")

        playwright = stack.enter_context(sync_playwright())
        chrome = os.environ.get("CHROME_BIN") or shutil.which("google-chrome")
        cls.browser = playwright.chromium.launch(executable_path=chrome)
        stack.callback(cls.browser.close)

    def setUp(self):
        context = self.browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True)
        self.addCleanup(context.close)
        # External fonts and book previews are not required to test the local curriculum.
        context.route("**/*", lambda route: route.continue_()
                      if route.request.url.startswith(self.origin + "/") else route.abort())
        self.page = context.new_page()
        self.page.set_default_timeout(8000)
        self.messages = self.page.locator("#msgs .m.b")
        self.choices = self.page.locator("#qs")
        self.input = self.page.locator("#q")

    def ask(self, question):
        self.input.fill(question)
        self.page.get_by_role("button", name="إرسال", exact=True).click()

    def choose(self, name):
        self.choices.get_by_role("button", name=name, exact=True).click()

    def see(self, text):
        expect(self.messages.filter(has_text=text).last).to_be_visible()

    def book_link(self, grade, page):
        link = self.page.locator("#msgs").get_by_role("link", name=re.compile(rf"Top Goal {grade-3}.*ص {page}$")).last
        expect(link).to_be_visible()
        source = self.page.locator(f"#book-{grade}").get_attribute("href")
        self.assertTrue(source and "books/?level=" in source)
        expect(link).to_have_attribute("href", re.compile(re.escape(source) + rf"&page={page}$"))
        return link

    def test_word_audio_on_request(self):
        p = self.page
        p.route("**/notices/eatizaz.json*", lambda route: route.abort())
        p.clock.set_fixed_time("2026-12-29T05:00:00Z")
        paths = []
        p.on("request", lambda req: paths.append(req.url) if "/word-audio/" in req.url else None)
        p.goto(self.site)
        p.locator("#key-grades [data-level='4']").click()
        self.assertFalse(paths)
        with p.expect_response(re.compile(r"/word-audio/g4-u1-1[.].*mp3")) as response:
            p.click("#key-hear")
        self.assertTrue(response.value.ok)
        p.locator("#key-grades [data-level='6']").click()
        expect(p.locator("#key-hear")).not_to_have_class("playing")
        expect(p.locator("#key-sound-status")).to_be_empty()

    def test_repeat_is_optional_and_scoped(self):
        p = self.page
        p.goto(self.site + "challenge.html?unit=g4-u1")
        p.locator("button.go").first.click()
        p.evaluate("""() => {
           navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('', 'NotAllowedError'));
        }""")
        p.click("#recordWord")
        expect(p.locator("#micNote")).to_contain_text("المتابعة")
        p.evaluate("""() => {
           navigator.mediaDevices.getUserMedia = () => new Promise(resolve => {
             window.grantLate = () => resolve({getTracks:()=>[{stop:()=>window.wasStopped=true}]});
           });
        }""")
        p.click("#recordWord")
        p.click(".card-nav .go")
        p.evaluate("grantLate()")
        p.wait_for_function("window.wasStopped")
        expect(p.locator("#myVoice")).to_be_hidden()
        expect(p.locator("#recordWord")).to_contain_text("سجّل صوتك")

    def test_essay_reader(self):
        p = self.page
        p.route("**/notices/eatizaz.json*", lambda route: route.abort())
        p.goto(self.site + "?s=essay#catalog")
        p.click("[data-reader=teacher]")
        expect(p.locator("#grid")).to_contain_text("همسة تربوية")
        expect(p.locator("#grid")).not_to_contain_text("الثقة التي يجب")
        p.click("[data-reader=parent]")
        p.click('#grid a[href*="/trust/"]')
        expect(p.locator(".essay-try")).to_contain_text("جرّب اليوم")
        self.assertTrue(p.evaluate("""() => new URL(document.querySelector('.essay-tools a').href)
            .searchParams.get('text').endsWith(document.querySelector('link[rel=canonical]').href)"""))

    def test_essay_recordings(self):
        p = self.page
        for slug in ("hamsa-tarbawiya", "trust"):
            with self.subTest(slug=slug):
                p.goto(self.site + "resources/" + slug + "/")
                audio = p.locator("#essay-voice")
                expect(audio).to_be_visible()
                self.assertIn("/reading/" + slug + ".", audio.get_attribute("src"))
                self.assertTrue(audio.evaluate("(a) => a.controls && a.paused && !a.autoplay"))
                self.assertLessEqual(audio.bounding_box()["width"], p.viewport_size["width"])
                audio.evaluate("(a) => a.play()")
                p.wait_for_function('document.querySelector("#essay-voice").currentTime > 0')
                self.assertGreater(audio.evaluate("(a) => a.duration"), 70)
                audio.evaluate("(a) => a.pause()")
                self.assertTrue(audio.evaluate("(a) => a.paused"))

    def test_grade_treasure(self):
        p = self.page
        p.route("**/notices/eatizaz.json*", lambda route: route.abort())
        p.clock.set_fixed_time("2026-12-29T05:00:00Z")
        for grade, word, answer, island in [
                (4, "parents", "الوالدان", "جزيرة العائلة"),
                (5, "interesting", "مثير للاهتمام", "جزيرة الاهتمامات"),
                (6, "butterfly", "فراشة", "جزيرة الحشرات")]:
            p.goto(self.site)
            expect(p.locator("#key-round")).to_be_hidden()
            choice = p.locator(f"#key-grades [data-level='{grade}']")
            choice.click()
            expect(p.locator("#treasure-word")).to_have_text(word)
            expect(p.locator("#treasure-more")).to_be_hidden()
            opts = p.locator(".treasure-options button")
            self.assertEqual(len(set(opts.all_text_contents())), 3)
            opts.filter(has_not_text=answer).first.click()
            expect(p.locator("#treasure-feedback")).to_contain_text("جرّب")
            expect(p.locator("#treasure-more")).to_be_hidden()
            opts.filter(has_text=answer).click()
            expect(p.locator("#treasure-feedback")).to_contain_text("أحسنت")
            more = p.locator("#treasure-more")
            expect(more).to_have_attribute("href", re.compile(f"challenge.html[?]unit=g{grade}-u1&"))
            more.click()
            expect(p.locator("#app")).to_contain_text(island)

    def test_treasure_riyadh_midnight(self):
        p = self.page
        p.clock.set_fixed_time("2026-12-31T20:59:59Z")
        p.goto(self.site)
        p.locator("#key-grades button").first.click()
        expect(p.locator("#treasure-word")).to_have_text("climb")
        p.locator(".treasure-options").get_by_text("أتسلّق", exact=True).click()
        expect(p.locator("#treasure-more")).to_be_visible()
        p.locator("#key-grades button").last.click()
        expect(p.locator("#treasure-more")).to_be_hidden()
        expect(p.locator("#treasure-word")).to_have_text("violin")
        p.clock.set_fixed_time("2026-12-31T21:00:00Z")
        p.evaluate("window.dispatchEvent(new Event('pageshow'))")
        expect(p.locator("#treasure-word")).to_have_text("rocket")
        expect(p.locator("#enter-first")).to_be_visible()
        p.locator(".treasure-options").get_by_text("صاروخ", exact=True).click()
        expect(p.locator("#treasure-more")).to_have_attribute("href", re.compile("g6-u4&"))
        p.reload()
        expect(p.locator("#treasure-word")).to_be_hidden()
        p.locator("#show-game .show-go").click()
        expect(p.locator("#key-grades")).to_be_in_viewport()
        p.locator("#key-grades button").last.click()
        expect(p.locator("#treasure-word")).to_have_text("rocket")

    def test_home_showcase(self):
        p = self.page
        p.route("**/notices/eatizaz.json*", lambda route: route.abort())
        p.clock.set_fixed_time("2026-12-30T20:59:59Z")
        p.goto(self.site)
        expect(p.locator("#show-video")).to_be_visible()
        expect(p.locator("#show-peek")).to_be_hidden()
        expect(p.locator("#show-game")).to_be_visible()
        expect(p.locator(".guide svg")).to_have_count(2)
        expect(p.locator("#choose-grade")).to_be_visible()
        expect(p.locator("#treasure-more")).to_be_hidden()
        expect(p.locator("#daily")).to_have_count(0)
        video = "K-yAhH9Y4Wo"
        expect(p.locator("#show-play")).to_have_attribute(
            "href", "https://www.youtube.com/watch?v=" + video)
        expect(p.locator("#show-play")).to_have_attribute("target", "_blank")
        p.locator("#show-video .show-go").click()
        expect(p).to_have_url(self.site + "resources/top-goal-2-page-22/")
        expect(p.locator("iframe").first).to_have_attribute("src", re.compile(video))
        p.clock.set_fixed_time("2026-12-30T21:00:00Z")
        p.goto(self.site)
        p.locator(".term-teaser").click()
        expect(p.locator("#show-peek")).to_be_visible()
        expect(p.locator("#show-peek a")).to_have_count(0)
        for word in ["mountain", "waterfall", "lake", "mountain"]:
            expect(p.locator("#show-line b")).to_have_text(word)
            expect(p.locator("#show-line p[lang=en]")).to_contain_text(word)
            p.locator("#show-next").click()
        p.clock.set_fixed_time("2026-12-31T21:00:00Z")
        p.reload()
        expect(p.locator("#showcase")).to_be_visible()
        expect(p.locator("#choose-grade")).to_be_hidden()
        expect(p.locator(".door-second a")).to_have_count(0)
        self.assertTrue(p.evaluate("""() => {
          const pos = s => document.querySelector(s).getBoundingClientRect()
          return pos('#treasure-intro').bottom <= pos('.doors').top &&
                 pos('#enter-first').top === pos('.door-second').top &&
                 pos('.doors').bottom <= pos('#showcase').top
        }"""))
        p.locator("#home-notices a").click()
        expect(p.locator("#exam-plan")).to_be_in_viewport()
        p.locator("#enter-first").click()
        expect(p.locator("#showcase")).to_be_hidden()
        expect(p.locator("#treasure-intro")).to_be_hidden()
        p.goto(self.site + "?grade=4#catalog")
        expect(p.locator("#showcase")).to_be_hidden()
        p.clock.set_fixed_time("2027-01-06T21:00:00Z")
        p.goto(self.site)
        expect(p.locator("#home-notices a")).to_be_hidden()
        expect(p.locator("#showcase")).to_be_visible()

    def test_term_doors_riyadh_and_existing_shortcuts(self):
        p = self.page
        p.clock.set_fixed_time('2026-12-30T20:59:59Z')
        p.goto(self.site)
        expect(p.locator('.term-teaser')).to_be_hidden()
        expect(p.locator('#grades')).to_be_visible()
        p.clock.set_fixed_time('2026-12-30T21:00:00Z')
        p.reload()
        expect(p.locator('.term-teaser')).to_be_visible()
        expect(p.locator('#term-gate')).to_be_hidden()
        p.clock.set_fixed_time('2026-12-31T20:59:59Z')
        p.reload()
        expect(p.locator('.term-teaser')).to_be_visible()
        p.clock.set_fixed_time('2026-12-31T21:00:00Z')
        p.reload()
        expect(p.locator('#term-gate')).to_be_visible()
        expect(p.locator('#gate-reminder #exam-plan')).to_be_visible()
        expect(p.locator('#first-library')).to_be_hidden()
        expect(p.locator('.term-teaser')).to_be_hidden()
        expect(p.locator('.door-second')).to_have_attribute('aria-disabled','true')
        expect(p.locator('.doors a')).to_have_count(1)
        self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth'))
        p.locator('#enter-first').click()
        expect(p.locator('#grades')).to_be_visible()
        expect(p.locator('#term-gate')).to_be_hidden()
        expect(p.locator('.term-path')).to_contain_text('الفصل الدراسي الأول')
        p.locator('#find').fill('Weather Quick Review')
        expect(p.locator('#grid a')).to_have_count(0)
        p.locator('#find').fill('١٠٥')
        expect(p.locator('#grid a')).to_have_count(0)
        p.locator('#find').fill('')
        p.reload()
        expect(p.locator('#first-library')).to_be_visible()
        p.locator('.term-path a').click()
        expect(p.locator('#term-gate')).to_be_visible()
        for query in ['?term=2','?term=2&grade=4#catalog','?term=2&kind=quiz']:
            p.goto(self.site + query)
            expect(p.locator('#term-gate')).to_be_visible()
            expect(p.locator('#first-library')).to_be_hidden()
        for slug in ['get-ready-for-a-trip','travel-card-detective','weather-quick-review','wildlife-word-detectives']:
            p.goto(self.site + 'resources/' + slug + '/')
            expect(p).to_have_url(self.site)
            expect(p.locator('#term-gate')).to_be_visible()
        p.goto(self.site + '?grade=5&ask=1&p=96')
        self.see('هذه الصفحة من الفصل الدراسي الثاني')
        self.ask('صفحة 26')
        self.book_link(5,26)

    def test_production_has_no_second_term_preview(self):
        public = Path(__file__).resolve().parents[1] / 'public'
        self.assertFalse((public / 'term-2').exists())
        for path in ('sitemap.xml', 'sitemap-pages.txt', 'index.html'):
            self.assertNotIn('/term-2/', (public/path).read_text())

    def test_review_navigation_and_legacy_unit_links(self):
        page = self.page
        page.clock.set_fixed_time("2027-01-06T20:59:59Z")
        page.goto(self.site)
        expect(page.locator("#exam-plan")).to_be_visible()
        page.clock.set_fixed_time("2027-01-06T21:00:01Z")
        page.reload()
        expect(page.locator("#exam-plan")).to_be_hidden()
        page.locator("#enter-first").click()
        expect(page.locator("#home-intro .review-entry")).to_be_visible()
        expect(page.locator('a[href*="-quiz/"],[data-kind="quiz"]')).to_have_count(0)
        for level in (1, 2, 3):
            grade = level + 3
            review = self.site + f"camp/?grade={grade}"
            page.goto(self.site + f"?grade={level}#catalog")
            page.locator("#grade-review").click()
            expect(page).to_have_url(review)
            expect(page.locator("#app .tile")).to_have_count(4)
            expect(page.locator("#app .cta")).to_have_attribute(
                "href", f"../resources/top-goal-{level}-practice-test-1/")
            page.goto(self.site + f"?grade={level}&kind=quiz#catalog")
            expect(page).to_have_url(review)
            for unit in range(1, 5):
                page.goto(self.site + f"resources/top-goal-{level}-unit-{unit}-quiz/")
                expect(page).to_have_url(review)

    def test_unit_questions_still_reach_tutor(self):
        self.page.goto(self.site)
        path = self.page.locator("[data-practice-url]").get_attribute("data-practice-url")
        bank = self.page.request.get(self.origin + path).json()
        for grade in (4, 5, 6):
            for start in (10, 22, 34, 46):
                items = [q for q in bank["units"]
                         if q["grade"] == grade and start <= q["page"] < start + 12]
                self.assertGreaterEqual(len(items), 3)
                self.assertTrue(all(q["prompt"] and q["answer"] and q["why"] for q in items))

    def test_follow_two_report_links_in_same_tab(self):
        start = self.site + "?ask=1&grade=4#ticket-"
        self.page.goto(start + "4227a8e0")
        self.book_link(4, 31)
        self.page.goto(start + "cbdca398")
        self.book_link(4, 49)
        self.choose("اختبرني في المهارة")
        expect(self.page.locator("fieldset").first).to_contain_text("Did you ___ your bag?")

    def test_report_plans(self):
        """Follow both paths from each report and grade the student's visible choices."""
        from hashlib import sha256
        from test_skill_keys import SOLUTIONS

        references = {
            4: {"4227a8e0": 31, "8f96c7ca": 46, "2ea85471": 36, "cbdca398": 49,
                "2dd2de08": 31, "hobbies": 54},
            5: {"96f44d3a": 46, "1bf003aa": 34, "14a9d645": 41, "94ea8753": 36,
                "cd434698": 42, "cc4843f5": 41},
            6: {"c51670a5": 40, "12c5cf8f": 22, "93b3cb2d": 23, "a87480e9": 36,
                "0ddac93c": 25, "5cac67ef": 49, "2a8a604c": 25, "c38be018": 48},
        }
        answers = dict(line.split(" ", 1) for line in SOLUTIONS.strip().splitlines())
        self.assertEqual(set(answers), {key for group in references.values() for key in group})
        bank = Path(__file__).resolve().parents[1] / "public/skills/index.html"
        version = sha256(bank.read_bytes()).hexdigest()[:12]
        page = self.page
        page.route("**/notices/eatizaz.json*", lambda route: route.abort())
        for grade, skills in references.items():
            for key, printed in skills.items():
                source = self.site + ("resources/top-goal-1-page-54/" if key == "hobbies"
                                      else f"?ask=1&grade={grade}#ticket-{key}")
                page.goto(source)
                for direct in (False, True):
                    with self.subTest(grade=grade, key=key, direct=direct):
                        if key == "hobbies":
                            page.locator('a[href*="skills/"]').nth(int(direct)).click()
                        else:
                            self.book_link(grade, printed)
                            self.choose("اختبرني في المهارة" if direct else "٤ أمثلة مشروحة")
                        query = f"?v={version}" + ("&quiz=1" if direct else "")
                        expect(page).to_have_url(self.site + f"skills/{query}#{key}")
                        if not direct:
                            expect(page.locator("#samples article:visible")).to_have_count(4)
                            page.locator("#start").click()
                        groups = page.locator("fieldset")
                        expect(groups).to_have_count(5)
                        for i, choice in enumerate(answers[key].split("|")):
                            groups.nth(i).locator("label").get_by_text(choice, exact=True).click()
                        page.locator("form button").click()
                        expect(page.locator("#result h2")).to_have_text("درجتك 5 من 5")
                        expect(page.locator("fieldset .good")).to_have_count(5)
                        if key == "cbdca398":
                            expect(groups.first).to_contain_text("Did you take your bag?")
                            expect(groups.nth(2)).to_contain_text("Did they play yesterday?")
                        if direct:
                            page.locator("#start").click()
                            for i, choice in enumerate(answers[key].split("|")):
                                wrong = groups.nth(i).locator("label").filter(
                                    has_not_text=re.compile("^" + re.escape(choice) + "$"))
                                wrong.click()
                            page.locator("form button").click()
                            expect(page.locator("#result h2")).to_have_text("درجتك 0 من 5")
                            expect(page.locator("fieldset .bad bdi")).to_have_text(answers[key].split("|"))
                        page.locator("#back").click()
                        expect(page).to_have_url(source)

    def test_full_practice_paper_and_retry(self):
        for level in (1, 2, 3):
            with self.subTest(level=level):
                page = self.page
                page.goto(self.site + f"resources/top-goal-{level}-practice-test-1/")
                cards = page.locator(".practice-question")
                total = (51, 61, 54)[level - 1]
                expect(cards).to_have_count(total)
                finish = page.get_by_role("button", name="إنهاء الاختبار وتصحيحه")
                expect(finish).to_be_disabled()
                first = cards.first.locator("button")
                first.first.click()
                expect(first.first).to_have_attribute("aria-pressed", "true")
                first.nth(1).click()
                page.reload()
                expect(cards.first.locator("button").nth(1)).to_have_attribute("aria-pressed", "true")
                for index in range(total - 1, 0, -1):
                    cards.nth(index).locator("button").first.click()
                expect(finish).to_be_enabled()
                expect(cards.locator(".feedback")).to_have_count(0)
                expect(page.get_by_text("يمكنك إعادة الاختبار كاملًا")).to_have_count(0)
                finish.click()
                expect(cards.locator(".feedback a")).to_have_count(total)
                expect(page.get_by_text("يمكنك إعادة الاختبار كاملًا")).to_be_visible()
                expect(page.locator("#practice-exam button:enabled")).to_have_count(0)

    def test_fourth_grade_verb_list(self):
        self.page.goto(self.site + "?term=1")
        self.page.locator("#fab").click()
        for grade in ["الرابع", "الخامس", "السادس"]:
            expect(self.choices.get_by_role("button", name=grade, exact=True)).to_be_visible()
        self.choose("الرابع")
        self.ask("أستاذنا ذكر الأفعال المنتظمة وغير المنتظمة، ما الفرق بينهما؟")
        self.see("went")
        self.choose("قائمة أفعال دروسي مع الصفحات")
        self.see("play → played")
        self.see("see → saw")
        self.book_link(4, 48)
        self.book_link(4, 50)

    def test_fifth_grade_practice_and_sources(self):
        self.page.goto(self.site + "?grade=5&ask=1")
        self.ask("ما الفرق بين stir وpour؟")
        examples = self.page.locator("#msgs .m.b[lang=en]")
        initial_example = examples.last.inner_text()
        self.choose("أمثلة أكثر")
        expect(examples.last).to_contain_text(re.compile(r"\b(stir|pour)\b", re.I))
        self.assertNotEqual(examples.last.inner_text(), initial_example)
        self.choose("من كتابي مع الصفحات")
        self.see("measure")
        self.book_link(5, 52).click()
        expect(self.page.locator("#reader-page")).to_contain_text("ص 52")
        self.page.locator("#reader-close").click()
        video = self.page.locator("#msgs").get_by_role("link", name="شاهد درس الصفحة").last
        video.click()
        self.assertEqual(self.page.url, self.site + "resources/top-goal-2-page-52/")
        expect(self.page.locator("h1").first).to_contain_text("52")

    def test_more_questions_stay_on_selected_page(self):
        self.page.goto(self.site + "resources/top-goal-3-page-54/")
        self.page.get_by_role("link", name=re.compile("اختبرني يا عزّام")).click()
        self.see("اقرأ هذا المقتطف من كتابك.")
        self.see("Top Goal 3 · Student's Book · p. 54")
        self.see("One day, I was eating breakfast when a video message")
        expect(self.messages.filter(has_text="اقرأ هذا المثال التدريبي.")).to_have_count(0)
        self.choose("A video message.")
        self.choose("السؤال التالي")
        self.choose("Her cousin.")
        self.choose("أريد المزيد")
        self.see("السؤال 3 · ص 54")
        self.see("What made Rana think the message was unusual?")
        self.choose("Her name was spelled wrong.")
        self.choose("الانتقال إلى ص 55")
        self.see("السؤال 1 · ص 55")
        self.choose("Password.")
        self.choose("إغلاق عزّام")
        expect(self.page.locator("#bot")).to_be_hidden()

    def test_mobile_textbooks_fetch_one_page(self):
        requests = []
        self.page.on("request", lambda request: requests.append(request.url))
        for level in (1, 2, 3):
            requests.clear()
            self.page.goto(self.site + f"books/?level={level}&page=53")
            paper = self.page.locator("#paper")
            expect(paper).to_have_attribute("src", f"{level}/57.webp")
            self.page.wait_for_function("document.getElementById('paper').naturalWidth > 1000")
            self.assertEqual(len([url for url in requests if url.endswith(".webp")]), 1)
            self.assertFalse(any(".pdf" in url or "drive.google" in url for url in requests))
            self.page.get_by_role("button", name="التالي").click()
            expect(paper).to_have_attribute("src", f"{level}/58.webp")
            self.page.get_by_label("رقم الصفحة في الكتاب").fill("٤٤")
            self.page.get_by_role("button", name="انتقل").click()
            expect(paper).to_have_attribute("src", f"{level}/48.webp")
            expect(self.page.locator("#pdf")).to_have_attribute("href", f"{level}/student.pdf#page=48")

    def test_sixth_grade_clarification_and_quiz(self):
        self.page.goto(self.site + "?grade=6&ask=1")
        self.ask("متى أستخدم if؟")
        expect(self.choices.get_by_role("button")).to_have_count(2)
        expect(self.choices.get_by_text("الشرط الصفري", exact=True)).to_be_visible()
        self.choose("الشرط الأول")
        self.book_link(6, 24)
        self.choose("جرّبني")
        self.choose("will call")
        self.see("أحسنت")
        self.choose("أعد الشرح")
        self.see(re.compile(r"\bif\b.+\bwill\b", re.I))

    def test_unknown_question_and_reading_page(self):
        self.page.goto(self.site + "?grade=4&ask=1")
        self.ask("كلامغامض")
        self.see("رقم الصفحة")
        expect(self.choices.get_by_role("button")).to_have_count(1)
        self.ask("صفحة ٤٤")
        self.see("اقرأ السؤال")
        self.book_link(4, 44)


if __name__ == "__main__":
    unittest.main(verbosity=2)
