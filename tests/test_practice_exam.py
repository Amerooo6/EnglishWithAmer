"""Browser regressions for the practice renderer, independent of a Hugo build.

The short passages here are synthetic test fixtures, not textbook content.
Run: CHROME_BIN=/usr/bin/chromium python3 -m unittest discover -s tests -p 'test_practice_exam.py'
"""

import copy
import functools
import json
import os
import re
import shutil
import tempfile
import threading
import time
import unittest
from contextlib import ExitStack
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


KEY = "englishwithamer.practice.v1.4"
FIXTURE = [
    {
        "help": "fixture-1",
        "prompt": "Where is Tom?",
        "choices": ["In the library.", "In the park."],
        "answer": 0,
        "explanation": "Feedback shown only after submission.",
        "source": "Fixture source · p. 1",
        "reading": {
            "title": "A short text",
            "text": "Tom reads a book.\n\nHe is in the library.",
            "source": "Fixture source · p. 1",
        },
    },
    {
        "help": "fixture-2",
        "prompt": "Choose the correct word: She ___ a book.",
        "choices": ["read", "reads"],
        "answer": 1,
        "explanation": "A second explanation shown only after submission.",
        "source": "Fixture source · p. 2",
    },
]


class QuietFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class PracticeExamTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        stack = ExitStack()
        cls.addClassCleanup(stack.close)
        repo = Path(__file__).resolve().parents[1]
        fixture = Path(stack.enter_context(tempfile.TemporaryDirectory()))
        shutil.copy2(repo / "static/practice/exam.js", fixture / "exam.js")
        shortcode = (repo / "layouts/shortcodes/practice-exam.html").read_text()
        style = re.search(r"<style>.*?</style>", shortcode, re.S).group()
        (fixture / "index.html").write_text(
            '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<style>body{font:18px/1.6 sans-serif;margin:16px}</style>' + style +
            '<section id="practice-exam" data-grade="4" data-home="/" '
            'data-bank="/test-bank.json"><div data-stage>Loading</div></section>'
            '<script src="/exam.js"></script></html>', encoding="utf-8")
        handler = functools.partial(QuietFiles, directory=str(fixture))
        server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        stack.callback(server.server_close)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        stack.callback(server.shutdown)
        cls.origin = f"http://127.0.0.1:{server.server_port}"
        playwright = stack.enter_context(sync_playwright())
        chrome = (os.environ.get("CHROME_BIN") or shutil.which("google-chrome")
                  or shutil.which("chromium"))
        cls.browser = playwright.chromium.launch(executable_path=chrome)
        stack.callback(cls.browser.close)

    def setUp(self):
        self.bank = copy.deepcopy(FIXTURE)
        self.context = self.browser.new_context(
            viewport={"width": 390, "height": 844}, is_mobile=True)
        self.addCleanup(self.context.close)
        self.context.route("**/test-bank.json", lambda route: route.fulfill(json=self.bank))
        self.page = self.context.new_page()
        self.page.set_default_timeout(5000)
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        self.cards = self.page.locator(".practice-question")
        self.finish = self.page.get_by_role("button", name="إنهاء الاختبار وتصحيحه")

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def open(self, state=None, pending=None):
        seed = ""
        if state is not None:
            seed += f"localStorage.setItem({json.dumps(KEY)}, {json.dumps(json.dumps(state))});"
        if pending is not None:
            seed += (f"sessionStorage.setItem({json.dumps(KEY + '.pending')}, "
                     f"{json.dumps(json.dumps(pending))});")
        if seed:
            self.page.add_init_script(
                "if (!sessionStorage.getItem('fixture-seeded')) {" + seed +
                "sessionStorage.setItem('fixture-seeded', 'true');}")
        self.page.goto(self.origin)
        expect(self.cards.first).to_be_visible()

    def saved(self):
        return self.page.evaluate("key => JSON.parse(localStorage.getItem(key))", KEY)

    def draft(self, questions, answers=None):
        return {
            "current": {
                "id": "existing-attempt", "fullPaper": True,
                "questions": questions,
                "answers": answers if answers is not None else [None] * len(questions),
            },
            "last": None,
            "ends": [],
        }

    def test_passage_and_sources_precede_choices_without_early_feedback(self):
        self.open()
        expect(self.cards).to_have_count(2)
        passage = self.cards.first.locator(".reading-passage")
        expect(passage).to_be_visible()
        expect(passage).to_have_attribute("dir", "ltr")
        expect(passage).to_have_attribute("lang", "en")
        expect(passage.locator(".reading-text")).to_have_text(FIXTURE[0]["reading"]["text"])
        expect(self.cards.first.locator(".practice-source")).to_have_count(1)
        for card in self.cards.all():
            expect(card.locator(".choices button")).to_have_count(2)
            expect(card.locator(".practice-source")).to_be_visible()
            self.assertLess(card.locator(".practice-source").bounding_box()["y"],
                            card.locator(".choices").bounding_box()["y"])
        self.assertLess(passage.bounding_box()["y"],
                        self.cards.first.locator("h2").bounding_box()["y"])
        self.assertTrue(self.page.evaluate(
            "document.documentElement.scrollWidth <= window.innerWidth"))
        expect(self.finish).to_be_disabled()
        self.cards.first.locator("button").first.click()
        self.page.reload()
        expect(self.cards.first.locator("button").first).to_have_attribute("aria-pressed", "true")
        expect(self.cards.locator(".feedback, .correct, .wrong")).to_have_count(0)
        expect(self.page.get_by_text(FIXTURE[0]["explanation"], exact=True)).to_have_count(0)
        self.cards.nth(1).locator("button").nth(1).click()
        expect(self.finish).to_be_enabled()
        self.finish.click()
        expect(self.cards.locator(".feedback")).to_have_count(2)
        expect(self.page.locator(".score")).to_have_text("2 / 2")
        expect(self.cards.locator(".choices button:enabled")).to_have_count(0)
        expect(self.page.get_by_text("يمكنك إعادة الاختبار كاملًا", exact=False)).to_be_visible()
        expect(passage).to_be_visible()
        expect(self.cards.first.locator(".practice-source")).to_have_count(1)

    def test_migration_resets_changed_items_and_preserves_unchanged_answers(self):
        old = []
        for i in range(9):
            item = copy.deepcopy(FIXTURE[0])
            item["help"] = f"fixture-{i}"
            item["prompt"] += f" ({i})"
            old.append(item)
        # Each of these changes invalidates a previously saved choice, even with the same help ID.
        updated = copy.deepcopy(old)
        del old[1]["reading"]
        updated[2]["reading"]["text"] = "Tom is in a park now."
        updated[3]["prompt"] = "Where does Tom go?"
        updated[4]["choices"].reverse()
        updated[5]["answer"] = 1
        updated[6]["help"] = "replacement-question"
        # Source and explanation corrections do not change what was assessed.
        updated[7]["source"] = "Corrected reference"
        updated[7]["explanation"] = "Corrected feedback"
        updated[7]["reading"]["source"] = "Corrected passage reference"
        self.bank = list(reversed(updated))
        state = self.draft(old, [0, 0, 0, 0, 0, 0, 0, 1, 9])
        state["ends"] = [1710000000000]
        self.open(state)
        expect(self.cards).to_have_count(9)
        saved = self.saved()
        self.assertEqual(saved["current"]["questions"], self.bank)
        self.assertEqual(saved["current"]["answers"], [None, 1, None, None, None, None, None, None, 0])
        self.assertEqual(saved["current"]["id"], "existing-attempt")
        self.assertEqual(saved["ends"], state["ends"])
        expect(self.finish).to_be_disabled()
        expect(self.page.get_by_text("Corrected reference", exact=True)).to_be_visible()
        self.page.reload()
        self.assertEqual(self.saved()["current"]["answers"], saved["current"]["answers"])

    def test_legacy_pending_choice_restores_only_matching_content_after_reorder(self):
        old = copy.deepcopy(FIXTURE)
        self.bank.reverse()
        self.bank[0]["source"] = "Updated reference only"
        state = self.draft(old)
        pending = {"id": "existing-attempt", "index": 1, "choice": 1, "help": old[1]["help"]}
        self.open(state, pending)
        expect(self.cards.first.locator("button").nth(1)).to_have_attribute("aria-pressed", "true")
        self.assertEqual(self.saved()["current"]["answers"], [1, None])
        self.assertIsNone(self.page.evaluate("key => sessionStorage.getItem(key)", KEY + ".pending"))

    def test_legacy_pending_choice_cannot_answer_a_new_passage(self):
        old = copy.deepcopy(FIXTURE)
        del old[0]["reading"]
        pending = {"id": "existing-attempt", "index": 0, "choice": 1, "help": old[0]["help"]}
        self.open(self.draft(old), pending)
        expect(self.cards.first.locator(".reading-passage")).to_be_visible()
        expect(self.cards.locator('[aria-pressed="true"]')).to_have_count(0)
        self.assertEqual(self.saved()["current"]["answers"], [None, None])

    def test_pending_signature_survives_a_reload_but_not_a_revised_passage(self):
        self.open()
        # Hold the save lock so the click remains in sessionStorage during the reload.
        self.page.evaluate("""key => {
            navigator.locks.request(key, () => {
                window.fixtureLocked = true;
                return new Promise(resolve => { window.fixtureRelease = resolve; });
            });
        }""", KEY)
        self.page.wait_for_function("window.fixtureLocked")
        self.cards.first.locator("button").first.click()
        pending = self.page.evaluate("key => JSON.parse(sessionStorage.getItem(key))", KEY + ".pending")
        self.assertIsInstance(pending["signature"], str)
        self.assertEqual(self.saved()["current"]["answers"], [None, None])
        self.bank[0]["reading"]["text"] = "Tom is at home."
        # Simulate another tab already having migrated the shared attempt.
        self.page.evaluate("([key, bank]) => {const s=JSON.parse(localStorage.getItem(key));"
                           "s.current.questions=bank;localStorage.setItem(key,JSON.stringify(s));}",
                           [KEY, self.bank])
        self.page.reload()
        expect(self.cards.first.locator(".reading-text")).to_have_text("Tom is at home.")
        self.assertEqual(self.saved()["current"]["answers"], [None, None])
        expect(self.cards.locator('[aria-pressed="true"]')).to_have_count(0)

    def test_historical_score_is_preserved_and_retry_uses_the_current_bank(self):
        old = copy.deepcopy(FIXTURE)
        del old[0]["reading"]
        review = self.draft(old, [1, 1])["current"]
        review["score"] = 1
        last = {"score": 1, "total": 2, "review": review}
        state = {"current": None, "last": last, "ends": [int(time.time() * 1000)]}
        self.open(state)
        expect(self.page.locator(".score")).to_have_text("1 / 2")
        expect(self.page.get_by_text("هذه مراجعة لمحاولتك السابقة.", exact=False)).to_be_visible()
        self.assertEqual(self.saved()["last"], last)
        expect(self.cards.locator(".reading-passage")).to_have_count(0)
        expect(self.page.get_by_role("button", name="أعد الاختبار كاملًا")).to_have_count(0)
        self.page.evaluate("key => {const s=JSON.parse(localStorage.getItem(key));"
                           "s.ends=[Date.now()-600001];localStorage.setItem(key,JSON.stringify(s));}", KEY)
        self.page.reload()
        self.page.get_by_role("button", name="أعد الاختبار كاملًا").click()
        expect(self.cards.first.locator(".reading-passage")).to_be_visible()
        expect(self.cards.locator(".feedback")).to_have_count(0)
        self.assertEqual(self.saved()["current"]["answers"], [None, None])
        self.assertIsNone(self.saved()["last"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
