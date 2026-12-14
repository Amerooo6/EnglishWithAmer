"""Run with python tests/test_skill_keys.py. No network or third-party dependencies."""
import json
from pathlib import Path
import unittest

# Independently solved from the prompts. Never generate this from the site's answer field.
SOLUTIONS = """
4227a8e0 Verb|Noun|Verb|Noun|Noun
8f96c7ca take|play|ride|go|chess
2ea85471 went|cleaned|saw|watched|took
cbdca398 take|see|play|went|open
2dd2de08 نلحق بالقطار|أمسك الكرة|أصبت بالزكام|اسم|فعل
hobbies play|am drawing|played|is riding|drew
96f44d3a flour|milk|stir|carrot|bowl
1bf003aa pilot|kitchen|dentist|school|farmer
14a9d645 isn’t she?|aren’t they?|is he?|doesn’t she?|don’t you?
94ea8753 might|is|are|work|am
cd434698 احتمال|ربما لن تعمل هنا|are|become|I am going to train as a chef.
cc4843f5 isn’t he?|is she?|aren’t they?|aren’t you?|are we?
c51670a5 read|do|take|play|comics
12c5cf8f wrist|knee|elbow|ankle|finger
93b3cb2d a bandage|cut|hurt|bruise|on my arm
a87480e9 since|for|for|since|since
0ddac93c Condition|Result|Condition|Result|Condition
5cac67ef was|went|eating|fell|singing
2a8a604c arrives|get|is|will|trains
c38be018 was|were|writing|saw|The phone rang.
"""


class SkillKeys(unittest.TestCase):
    def test_all_report_skills(self):
        path = Path(__file__).resolve().parents[1] / 'static/skills/index.html'
        source = path.read_text(encoding='utf-8')
        bank, _ = json.JSONDecoder().raw_decode(source.split('const bank=', 1)[1].lstrip())
        expected = dict(line.split(' ', 1) for line in SOLUTIONS.strip().splitlines())
        self.assertEqual(set(bank), set(expected))
        for skill, record in bank.items():
            examples, questions = record[-2:]
            with self.subTest(skill=skill):
                self.assertGreaterEqual(len(examples), 4)
                self.assertEqual(len(questions), 5)
                answers = expected[skill].split('|')
                self.assertEqual(len(answers), len(questions))
                for question, solution in zip(questions, answers):
                    with self.subTest(prompt=question['prompt']):
                        self.assertEqual(question['answer'], solution)
                        self.assertEqual(len(question['choices']), 2)
                        self.assertEqual(question['choices'].count(solution), 1)
                        self.assertTrue(question['why'].strip())


if __name__ == '__main__':
    unittest.main()
